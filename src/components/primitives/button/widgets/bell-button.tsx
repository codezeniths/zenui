"use client";

import {
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { Button } from "../button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

const STEP = 1 / 240;
const BELL_STIFFNESS = 380;
const BELL_DAMPING = 5;
const CLAPPER_STIFFNESS = 150;
const CLAPPER_DAMPING = 4;
const LIP = 13;
const RESTITUTION = 0.45;
const RECOIL = 0.18;
const STRIKE_SPEED = 260;
const RING_KICK = 600;
const NUDGE_KICK = 160;
const MUTE_KICK = 300;
const REST = 0.05;
const PIVOT = { x: 12, y: 2.5 };
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
const DIGITS = "0123456789".split("");

function haptic(ms: number) {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(ms);
  }
}

function RollingNumber({ value }: { value: number }) {
  const text = value.toLocaleString("en-US");
  return (
    <div aria-hidden="true" className="inline-flex tabular-nums">
      {text.split("").map((char, i) => {
        const key = text.length - i;
        if (char < "0" || char > "9") {
          return <div key={key}>{char}</div>;
        }
        const digit = Number(char);
        return (
          <div className="relative inline-block h-4 overflow-hidden" key={key}>
            <div
              className="flex flex-col transition-transform duration-300 motion-reduce:transition-none"
              style={{
                transform: `translateY(${-digit * 10}%)`,
                transitionTimingFunction: EASE_OUT,
              }}
            >
              {DIGITS.map((d) => (
                <Typography
                  as="span"
                  color="inherit"
                  className="h-4 text-xs leading-4 font-semibold"
                  key={d}
                >
                  {d}
                </Typography>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export interface BellButtonProps {
  /**
   * Display mode: `"default"` (icon + label + count), `"compact"` (icon + label), or `"icon"` (bell only).
   * @defaultValue "default"
   */
  displayVariant?: "default" | "compact" | "icon" | undefined;
  /** Controlled subscription state. */
  subscribed?: boolean | undefined;
  defaultSubscribed?: boolean | undefined;
  onSubscribedChange?: ((subscribed: boolean) => void) | undefined;
  /** Initial subscriber count. */
  count?: number | undefined;
  label?: string | undefined;
  subscribedLabel?: string | undefined;
  className?: string | undefined;
}

/**
 * Notification toggle widget featuring a damped double-pendulum bell physics
 * simulation and rolling odometer subscriber counter.
 */
export function BellButton({
  displayVariant = "default",
  subscribed: subscribedProp,
  defaultSubscribed = false,
  onSubscribedChange,
  count = 1284,
  label = "Notify me",
  subscribedLabel = "Subscribed",
  className,
}: BellButtonProps) {
  const [internal, setInternal] = useState(defaultSubscribed);
  const subscribed = subscribedProp ?? internal;
  const prevSubscribedRef = useRef(subscribed);

  const bellRef = useRef<SVGGElement>(null);
  const clapperRef = useRef<SVGPathElement>(null);
  const leftWaveRef = useRef<SVGPathElement>(null);
  const rightWaveRef = useRef<SVGPathElement>(null);

  const sim = useRef({
    bell: 0,
    bellSpeed: 0,
    clapper: 0,
    clapperSpeed: 0,
    muffled: !defaultSubscribed,
    raf: 0,
    last: 0,
    carry: 0,
    lastNudge: 0,
    reduceMotion: false,
  });

  const draw = useCallback(() => {
    const s = sim.current;
    bellRef.current?.setAttribute(
      "transform",
      `rotate(${s.bell.toFixed(2)} ${PIVOT.x} ${PIVOT.y})`,
    );
    clapperRef.current?.setAttribute(
      "transform",
      `rotate(${s.clapper.toFixed(2)} ${PIVOT.x} ${PIVOT.y})`,
    );
  }, []);

  const flare = useCallback((side: 1 | -1, strength: number) => {
    const wave = side > 0 ? rightWaveRef.current : leftWaveRef.current;
    if (!wave?.animate) return;
    const peak = Math.min(1, 0.45 + strength * 0.55);
    wave.animate(
      [
        { opacity: peak, transform: "translateX(0px)" },
        { opacity: 0, transform: `translateX(${side * 3}px)` },
      ],
      { duration: 420, easing: EASE_OUT },
    );
  }, []);

  const step = useCallback(() => {
    const s = sim.current;
    s.bellSpeed +=
      (-s.bell * BELL_STIFFNESS - s.bellSpeed * BELL_DAMPING) * STEP;
    s.bell += s.bellSpeed * STEP;
    if (s.muffled) {
      s.clapper = s.bell;
      s.clapperSpeed = s.bellSpeed;
      return;
    }
    s.clapperSpeed +=
      (-s.clapper * CLAPPER_STIFFNESS - s.clapperSpeed * CLAPPER_DAMPING) *
      STEP;
    s.clapper += s.clapperSpeed * STEP;
    const relative = s.clapper - s.bell;
    if (Math.abs(relative) <= LIP) {
      return;
    }
    const side = relative > 0 ? 1 : -1;
    const impact = (s.clapperSpeed - s.bellSpeed) * side;
    s.clapper = s.bell + side * LIP;
    if (impact <= 0) {
      return;
    }
    s.clapperSpeed -= side * impact * (1 + RESTITUTION);
    s.bellSpeed += side * impact * RECOIL;
    if (impact > STRIKE_SPEED) {
      flare(side, impact / 1600);
      haptic(6);
    }
  }, [flare]);

  const kick = useCallback(
    (speed: number) => {
      const s = sim.current;
      if (s.reduceMotion) return;
      s.bellSpeed += speed;
      if (s.raf) return;
      const tick = (now: number) => {
        const current = sim.current;
        current.raf = 0;
        const elapsed = current.last
          ? Math.min((now - current.last) / 1000, 0.05)
          : STEP;
        current.last = now;
        current.carry += elapsed;
        while (current.carry >= STEP) {
          step();
          current.carry -= STEP;
        }
        draw();
        const energy =
          Math.abs(current.bell) +
          Math.abs(current.bellSpeed) * 0.02 +
          Math.abs(current.clapper) +
          Math.abs(current.clapperSpeed) * 0.02;
        if (energy < REST) {
          current.bell = 0;
          current.bellSpeed = 0;
          current.clapper = 0;
          current.clapperSpeed = 0;
          current.last = 0;
          draw();
          return;
        }
        current.raf = requestAnimationFrame(tick);
      };
      s.raf = requestAnimationFrame(tick);
    },
    [draw, step],
  );

  useEffect(() => {
    const s = sim.current;
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return () => {
        if (s.raf) {
          cancelAnimationFrame(s.raf);
          s.raf = 0;
        }
      };
    }

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    s.reduceMotion = query.matches;
    const onChange = () => {
      s.reduceMotion = query.matches;
    };
    query.addEventListener("change", onChange);
    return () => {
      query.removeEventListener("change", onChange);
      if (s.raf) {
        cancelAnimationFrame(s.raf);
        s.raf = 0;
      }
    };
  }, []);

  useEffect(() => {
    const s = sim.current;
    const prev = prevSubscribedRef.current;
    if (prev === subscribed) {
      s.muffled = !subscribed;
      return;
    }
    prevSubscribedRef.current = subscribed;
    if (subscribed) {
      s.muffled = false;
      kick(s.bellSpeed >= 0 ? RING_KICK : -RING_KICK);
      if (!s.reduceMotion) {
        haptic(10);
      }
    } else {
      s.muffled = true;
      kick(-MUTE_KICK);
    }
  }, [subscribed, kick]);

  const handleClick = () => {
    const next = !subscribed;
    if (subscribedProp === undefined) {
      setInternal(next);
    }
    onSubscribedChange?.(next);
  };

  const handlePointerEnter = (event: PointerEvent) => {
    const s = sim.current;
    if (event.pointerType !== "mouse" || s.muffled) return;
    if (event.timeStamp - s.lastNudge < 700) return;
    s.lastNudge = event.timeStamp;
    kick(s.bellSpeed >= 0 ? NUDGE_KICK : -NUDGE_KICK);
  };

  const totalCount = count + (subscribed ? 1 : 0);

  return (
    <Button
      type="button"
      variant="unstyled"
      size="unstyled"
      data-slot="bell-button"
      aria-label={displayVariant === "icon" ? label : undefined}
      aria-pressed={subscribed}
      className={cn(
        "focus-visible:ring-halo inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border font-sans text-xs font-medium transition-colors duration-200 ease-out outline-none select-none focus-visible:ring-2",
        displayVariant === "default" && "pr-1.5 pl-3.5",
        displayVariant === "compact" && "px-4",
        displayVariant === "icon" && "size-10 justify-center p-0",
        subscribed
          ? "border-primary bg-primary text-primary-foreground hover:bg-primary-emphasis active:bg-primary-emphasis"
          : "border-line bg-card text-card-foreground hover:bg-highlight active:bg-highlight",
        className,
      )}
      onClick={handleClick}
      onPointerEnter={handlePointerEnter}
    >
      <svg
        aria-hidden="true"
        className="size-4.5 shrink-0 overflow-visible"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          className="stroke-current opacity-0"
          d="M21.5 4.5c1.2 1.6 1.8 3.4 1.8 5.5"
          ref={rightWaveRef}
        />
        <path
          className="stroke-current opacity-0"
          d="M2.5 4.5C1.3 6.1.7 7.9.7 10"
          ref={leftWaveRef}
        />
        <path d="M10.27 21a2 2 0 0 0 3.46 0" ref={clapperRef} />
        <g ref={bellRef}>
          <path
            className={cn(
              "transition-colors duration-200 ease-out",
              subscribed ? "fill-current" : "fill-transparent",
            )}
            d="M3.26 15.33A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.67C19.41 13.96 18 12.5 18 8A6 6 0 0 0 6 8c0 4.5-1.41 5.96-2.74 7.33"
          />
          <path
            className="transition-all duration-300 motion-reduce:transition-none"
            style={{ transitionTimingFunction: EASE_OUT }}
            d="M3 3l18 18"
            strokeDasharray="26"
            strokeDashoffset={subscribed ? 26 : 0}
          />
        </g>
      </svg>

      {displayVariant !== "icon" && (
        <div className="relative grid text-center">
          {[
            { key: "off", on: !subscribed, text: label },
            { key: "on", on: subscribed, text: subscribedLabel },
          ].map((line) => (
            <Typography
              as="span"
              color="inherit"
              aria-hidden={!line.on}
              className={cn(
                "col-start-1 row-start-1 whitespace-nowrap transition-opacity duration-200 ease-out motion-reduce:transition-none",
                line.on ? "opacity-100" : "pointer-events-none opacity-0",
              )}
              key={line.key}
            >
              {line.text}
            </Typography>
          ))}
        </div>
      )}

      {displayVariant === "default" && (
        <div
          className={cn(
            "inline-flex items-center rounded-full px-2 py-0.5 font-mono text-xs font-medium transition-colors duration-200 ease-out",
            subscribed
              ? "bg-primary-emphasis text-primary-foreground"
              : "bg-inset text-foreground-muted",
          )}
        >
          <RollingNumber value={totalCount} />
          <Typography as="span" color="inherit" className="sr-only">
            {totalCount.toLocaleString("en-US")} subscribers
          </Typography>
        </div>
      )}
    </Button>
  );
}
