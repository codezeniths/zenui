"use client";

import type * as React from "react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

// Degrees of turn per px of drag.
const DEG_PER_PX = 0.6;
// Spring that lands the card on a face, in degrees and seconds.
const STIFFNESS = 170;
const DAMPING = 20;
// How far ahead (in seconds of release velocity) the landing face is picked.
const PROJECTION = 0.22;
// A release faster than this (deg/s) always turns at least one face.
const FLICK_SPEED = 450;
// Never spin more than this many half turns from one flick.
const MAX_HALF_TURNS = 6;
// Movement below this (px) is a click, not a drag.
const DRAG_SLOP = 4;
// How far the card lifts toward the viewer at 90 degrees, in px.
const LIFT = 36;
// Hover pre-tilt toward the pointer, in degrees.
const TILT = 6;
// Card thickness: stacked slices between the two faces.
const THICKNESS = 6;
const SLICES = 7;
const SLICE_DEPTHS = Array.from(
  { length: SLICES },
  (_, i) => -THICKNESS / 2 + (THICKNESS * (i + 0.5)) / SLICES,
);
const SUBSTEP = 1 / 240;
// Release velocity is read from the last this-many ms of the drag.
const VELOCITY_WINDOW = 80;

const INTERACTIVE = "button, a, input, select, textarea, [data-no-flip]";

type Axis = "x" | "y";

export interface CardFlipProps {
  /** Front face content. */
  front?: React.ReactNode;
  /** Back face content. */
  back?: React.ReactNode;
  /** Controlled side: true shows the back. */
  flipped?: boolean | undefined;
  /** Starting side when uncontrolled. @defaultValue false */
  defaultFlipped?: boolean | undefined;
  /** Called when a drag, click or key turns the card to the other side. */
  onFlippedChange?: ((flipped: boolean) => void) | undefined;
  /** "y" spins left and right, "x" tumbles top over bottom. @defaultValue "y" */
  axis?: Axis | undefined;
  /** Accessible name of the card. */
  label?: string | undefined;
  className?: string | undefined;
  /** Classes for both faces, such as background, border and radius. */
  faceClassName?: string | undefined;
  ref?: React.Ref<HTMLDivElement> | undefined;
}

const mod2 = (n: number) => ((n % 2) + 2) % 2;
const sideOf = (angle: number) => mod2(Math.round(angle / 180)) === 1;
const nearestFace = (angle: number) => Math.round(angle / 180) * 180;

interface Sim {
  angle: number;
  velocity: number;
  target: number;
  raf: number;
  last: number;
  reduceMotion: boolean;
  pointerId: number | null;
  startX: number;
  startY: number;
  startAngle: number;
  dragging: boolean;
  samples: { t: number; a: number }[];
}

function cardTransform(axis: Axis, angle: number, lift: number) {
  const rotate = axis === "y" ? "rotateY" : "rotateX";
  return `translateZ(${lift.toFixed(2)}px) ${rotate}(${angle.toFixed(2)}deg)`;
}

function paintLight(
  axis: Axis,
  sin: number,
  bands: (HTMLDivElement | null)[],
  shades: (HTMLDivElement | null)[],
) {
  const turn = Math.abs(sin);
  const shift = `${(sin * 140).toFixed(1)}%`;
  const transform =
    axis === "y"
      ? `translateX(${shift}) rotate(18deg)`
      : `translateY(${shift}) rotate(72deg)`;
  for (const band of bands) {
    if (band) {
      band.style.opacity = (turn * 0.12).toFixed(3);
      band.style.transform = transform;
    }
  }
  for (const shade of shades) {
    if (shade) {
      shade.style.opacity = (turn * 0.14).toFixed(3);
    }
  }
}

function releaseVelocity(samples: Sim["samples"], now: number) {
  const last = samples.at(-1);
  if (!last || now - last.t > VELOCITY_WINDOW) {
    return 0;
  }
  const first = samples.find((p) => last.t - p.t <= VELOCITY_WINDOW);
  if (!first || last.t <= first.t) {
    return 0;
  }
  return ((last.a - first.a) / (last.t - first.t)) * 1000;
}

/**
 * CardFlip — 3D physics flip card with drag/flick inertia, stacked edge slices,
 * gyroscopic light sweeps, and keyboard Enter/Space toggling.
 */
export function CardFlip({
  front,
  back,
  flipped,
  defaultFlipped = false,
  onFlippedChange,
  axis = "y",
  label = "Interactive flip card",
  className,
  faceClassName,
  ref,
}: CardFlipProps) {
  const isControlled = flipped !== undefined;
  const [internalFlipped, setInternalFlipped] = useState(defaultFlipped);
  const isFlipped = isControlled ? flipped : internalFlipped;
  const [backVisible, setBackVisible] = useState(isFlipped);
  const [request, setRequest] = useState(0);
  const hintId = useId();

  const rootRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const frontBandRef = useRef<HTMLDivElement>(null);
  const backBandRef = useRef<HTMLDivElement>(null);
  const frontShadeRef = useRef<HTMLDivElement>(null);
  const backShadeRef = useRef<HTMLDivElement>(null);

  const [initial] = useState(() => {
    const angle = isFlipped ? 180 : 0;
    return {
      angle,
      card: {
        transform: cardTransform(axis, angle, 0),
        transformStyle: "preserve-3d" as const,
      },
      front: {
        transform: `translateZ(${THICKNESS / 2}px)`,
        backfaceVisibility: "hidden" as const,
        WebkitBackfaceVisibility: "hidden" as const,
      },
    };
  });

  const sim = useRef<Sim>({
    angle: initial.angle,
    velocity: 0,
    target: initial.angle,
    raf: 0,
    last: 0,
    reduceMotion: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startAngle: 0,
    dragging: false,
    samples: [],
  });

  const latest = useRef({ axis, isFlipped, isControlled, onFlippedChange });
  const backVisibleRef = useRef(backVisible);

  useEffect(() => {
    latest.current = { axis, isFlipped, isControlled, onFlippedChange };
  }, [axis, isFlipped, isControlled, onFlippedChange]);

  const render = useCallback(() => {
    const s = sim.current;
    const ax = latest.current.axis;
    const rad = (s.angle * Math.PI) / 180;
    const sin = Math.sin(rad);
    const turn = Math.abs(sin);
    const facing = Math.abs(Math.cos(rad));

    if (cardRef.current) {
      cardRef.current.style.transform = cardTransform(ax, s.angle, turn * LIFT);
    }
    if (shadowRef.current) {
      const narrow = (0.16 + 0.84 * facing).toFixed(3);
      const soft = (1 - turn * 0.12).toFixed(3);
      shadowRef.current.style.transform =
        ax === "y" ? `scale(${narrow}, ${soft})` : `scale(${soft}, ${narrow})`;
      shadowRef.current.style.opacity = (1 - turn * 0.45).toFixed(3);
    }
    paintLight(
      ax,
      sin,
      [frontBandRef.current, backBandRef.current],
      [frontShadeRef.current, backShadeRef.current],
    );

    const showsBack = sideOf(s.angle);
    if (showsBack !== backVisibleRef.current) {
      backVisibleRef.current = showsBack;
      setBackVisible(showsBack);
    }
  }, []);

  const settle = useCallback(() => {
    const s = sim.current;
    if (s.reduceMotion) {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
      s.target = sideOf(s.target) ? 180 : 0;
      s.angle = s.target;
      s.velocity = 0;
      render();
      return;
    }
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - s.last) / 1000);
      s.last = now;
      const n = Math.max(1, Math.ceil(dt / SUBSTEP));
      const h = dt / n;
      for (let i = 0; i < n; i++) {
        const force = -STIFFNESS * (s.angle - s.target) - DAMPING * s.velocity;
        s.velocity += force * h;
        s.angle += s.velocity * h;
      }
      if (Math.abs(s.angle - s.target) < 0.05 && Math.abs(s.velocity) < 0.5) {
        s.target = sideOf(s.target) ? 180 : 0;
        s.angle = s.target;
        s.velocity = 0;
        s.raf = 0;
        render();
        return;
      }
      render();
      s.raf = requestAnimationFrame(tick);
    };
    if (!s.raf) {
      s.last = performance.now();
      s.raf = requestAnimationFrame(tick);
    }
  }, [render]);

  const aim = useCallback(
    (target: number) => {
      sim.current.target = target;
      const next = sideOf(target);
      const p = latest.current;
      if (next !== p.isFlipped) {
        if (p.isControlled) {
          setRequest((n) => n + 1);
        } else {
          setInternalFlipped(next);
        }
        p.onFlippedChange?.(next);
      }
      settle();
    },
    [settle],
  );

  const flipBy = useCallback(
    (direction: number) => {
      aim(nearestFace(sim.current.target) + 180 * direction);
    },
    [aim],
  );

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }
    const s = sim.current;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    s.reduceMotion = query.matches;
    const onChange = () => {
      s.reduceMotion = query.matches;
    };
    query.addEventListener("change", onChange);
    return () => {
      query.removeEventListener("change", onChange);
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, []);

  useEffect(() => {
    if (flipped === undefined || request < 0) {
      return;
    }
    const s = sim.current;
    if (s.dragging || sideOf(s.target) === flipped) {
      return;
    }
    const face = nearestFace(s.angle);
    if (sideOf(face) === flipped) {
      s.target = face;
    } else {
      s.target = face + (s.angle < face ? -180 : 180);
    }
    settle();
  }, [flipped, request, settle]);

  useEffect(() => {
    latest.current.axis = axis;
    render();
  }, [axis, render]);

  const mergedRef = useCallback(
    (node: HTMLDivElement | null) => {
      rootRef.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref],
  );

  const setTilt = (x: number, y: number) => {
    if (tiltRef.current) {
      tiltRef.current.style.transform = `rotateX(${(-y * TILT).toFixed(2)}deg) rotateY(${(x * TILT).toFixed(2)}deg)`;
    }
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const s = sim.current;
    if (
      s.pointerId !== null ||
      event.button !== 0 ||
      (event.target as Element).closest(INTERACTIVE)
    ) {
      return;
    }
    s.pointerId = event.pointerId;
    s.startX = event.clientX;
    s.startY = event.clientY;
    s.startAngle = s.angle;
    s.dragging = false;
    s.samples = [{ t: event.timeStamp, a: s.angle }];
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const hoverTilt = (event: React.PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== "mouse" ||
      sim.current.reduceMotion ||
      !rootRef.current
    ) {
      return;
    }
    const r = rootRef.current.getBoundingClientRect();
    setTilt(
      ((event.clientX - r.left) / r.width) * 2 - 1,
      ((event.clientY - r.top) / r.height) * 2 - 1,
    );
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const s = sim.current;
    if (s.pointerId !== event.pointerId) {
      hoverTilt(event);
      return;
    }
    const dx = event.clientX - s.startX;
    const dy = event.clientY - s.startY;
    if (!s.dragging) {
      if (Math.hypot(dx, dy) < DRAG_SLOP) {
        return;
      }
      s.dragging = true;
      cancelAnimationFrame(s.raf);
      s.raf = 0;
      s.velocity = 0;
      setTilt(0, 0);
    }
    s.angle = s.startAngle + (axis === "y" ? dx : -dy) * DEG_PER_PX;
    s.samples.push({ t: event.timeStamp, a: s.angle });
    if (s.samples.length > 8) {
      s.samples.shift();
    }
    render();
  };

  const release = (
    event: React.PointerEvent<HTMLDivElement>,
    cancelled: boolean,
  ) => {
    const s = sim.current;
    if (s.pointerId !== event.pointerId) {
      return;
    }
    s.pointerId = null;
    if (!s.dragging) {
      if (!cancelled) {
        const r = event.currentTarget.getBoundingClientRect();
        const pushed =
          axis === "y"
            ? event.clientX > r.left + r.width / 2
            : event.clientY < r.top + r.height / 2;
        flipBy(pushed ? 1 : -1);
      }
      return;
    }
    s.dragging = false;

    const velocity = cancelled
      ? 0
      : releaseVelocity(s.samples, event.timeStamp);
    const from = nearestFace(s.startAngle);
    let target = nearestFace(s.angle + velocity * PROJECTION);
    if (Math.abs(velocity) > FLICK_SPEED && target === from) {
      target = from + 180 * Math.sign(velocity);
    }
    const limit = MAX_HALF_TURNS * 180;
    target = Math.max(from - limit, Math.min(from + limit, target));
    s.velocity = velocity;
    aim(target);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) {
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      flipBy(1);
    }
  };

  const faceClasses = cn(
    "absolute inset-0 overflow-hidden rounded-2xl border border-line bg-card text-card-foreground",
    faceClassName,
  );

  return (
    <div
      data-slot="card-flip"
      data-flipped={isFlipped ? "true" : "false"}
      aria-describedby={hintId}
      aria-label={label}
      aria-roledescription="flip card"
      aria-pressed={isFlipped}
      className={cn(
        "group/flick relative h-96 w-72 rounded-2xl outline-none select-none",
        "focus-visible:outline-halo focus-visible:outline-2 focus-visible:outline-offset-2",
        axis === "y" ? "touch-pan-y" : "touch-pan-x",
        className,
      )}
      style={{ perspective: "1000px" }}
      onKeyDown={onKeyDown}
      onLostPointerCapture={(event) => release(event, true)}
      onPointerCancel={(event) => release(event, true)}
      onPointerDown={onPointerDown}
      onPointerLeave={() => {
        if (sim.current.pointerId === null) {
          setTilt(0, 0);
        }
      }}
      onPointerMove={onPointerMove}
      onPointerUp={(event) => release(event, false)}
      ref={mergedRef}
      role="button"
      tabIndex={0}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-7 h-6 opacity-15"
        style={{ left: "8%", right: "8%" }}
      >
        <div
          className="bg-foreground-emphasis size-full rounded-full blur-md"
          ref={shadowRef}
        />
      </div>

      <div
        className="relative size-full transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transformStyle: "preserve-3d" }}
        ref={tiltRef}
      >
        <div
          className="relative size-full cursor-grab rounded-2xl group-active/flick:cursor-grabbing"
          ref={cardRef}
          style={initial.card}
        >
          {SLICE_DEPTHS.map((z) => (
            <div
              aria-hidden="true"
              className="bg-control absolute inset-0 rounded-2xl opacity-60"
              key={z}
              style={{ transform: `translateZ(${z.toFixed(3)}px)` }}
            />
          ))}

          <div
            data-slot="card-flip-front"
            aria-hidden={backVisible || undefined}
            className={faceClasses}
            style={initial.front}
          >
            {front}
            <LightBand bandRef={frontBandRef} shadeRef={frontShadeRef} />
          </div>

          <div
            data-slot="card-flip-back"
            aria-hidden={!backVisible || undefined}
            className={faceClasses}
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: `${axis === "y" ? "rotateY" : "rotateX"}(180deg) translateZ(${THICKNESS / 2}px)`,
            }}
          >
            {back}
            <LightBand bandRef={backBandRef} shadeRef={backShadeRef} />
          </div>
        </div>
      </div>

      <Typography as="span" variant="unstyled" className="sr-only" id={hintId}>
        Showing the {isFlipped ? "back" : "front"}. Press Enter or Space, or
        drag, to turn it over.
      </Typography>
    </div>
  );
}

function LightBand({
  bandRef,
  shadeRef,
}: {
  bandRef: React.Ref<HTMLDivElement>;
  shadeRef: React.Ref<HTMLDivElement>;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      style={{ borderRadius: "inherit" }}
    >
      <div
        className="bg-foreground-emphasis absolute inset-0 opacity-0"
        ref={shadeRef}
      />
      <div
        className="bg-card-inset w-1/3 shrink-0 opacity-0"
        style={{ height: "220%" }}
        ref={bandRef}
      />
    </div>
  );
}

export const FlickCard = CardFlip;
