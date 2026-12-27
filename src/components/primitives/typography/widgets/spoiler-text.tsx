"use client";

import {
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type Ref,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { RotateCcw } from "lucide-react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "../typography";

export interface SpoilerProps {
  children: ReactNode;
  /**
   * Optional forwarded ref to the spoiler element.
   */
  ref?: Ref<HTMLSpanElement> | undefined;
  /**
   * Controlled revealed state. When omitted, the spoiler maintains its own internal state.
   */
  revealed?: boolean | undefined;
  /**
   * Initial revealed state when uncontrolled.
   * @defaultValue false
   */
  defaultRevealed?: boolean | undefined;
  /**
   * Callback fired when revealed state changes.
   */
  onRevealedChange?: ((revealed: boolean) => void) | undefined;
  /**
   * Accessible text announcement for screen readers while hidden.
   * @defaultValue "Hidden text. Activate to reveal."
   */
  label?: string | undefined;
  /**
   * Optional custom speck color (defaults to currentColor / parent text color).
   */
  speckColor?: string | undefined;
  className?: string | undefined;
}

const DENSITY = 1 / 6;
const MAX_SPECKS = 2400;
const DRIFT = 7;
const WAVE_MS = 520;
const FADE_MS = 360;
const THROW = 70;

interface Speck {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  rate: number;
  size: number;
  box: number;
  hit: number;
}

interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
}

function farthestCorner(at: { x: number; y: number }, w: number, h: number) {
  return Math.max(
    Math.hypot(at.x, at.y),
    Math.hypot(w - at.x, at.y),
    Math.hypot(at.x, h - at.y),
    Math.hypot(w - at.x, h - at.y),
  );
}

function union(rects: DOMRect[]): Box {
  return {
    left: Math.min(...rects.map((r) => r.left)),
    top: Math.min(...rects.map((r) => r.top)),
    right: Math.max(...rects.map((r) => r.right)),
    bottom: Math.max(...rects.map((r) => r.bottom)),
  };
}

function fitCanvas(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  text: HTMLElement,
) {
  const lines = Array.from(text.getClientRects());
  if (lines.length === 0) {
    return null;
  }
  const bounds = union(lines);
  canvas.style.left = "0px";
  canvas.style.top = "0px";
  const origin = canvas.getBoundingClientRect();
  canvas.style.left = `${bounds.left - origin.left}px`;
  canvas.style.top = `${bounds.top - origin.top}px`;

  const width = bounds.right - bounds.left;
  const height = bounds.bottom - bounds.top;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const boxes: Box[] = lines.map((r) => ({
    left: r.left - bounds.left,
    top: r.top - bounds.top,
    right: r.right - bounds.left,
    bottom: r.bottom - bounds.top,
  }));
  return { width, height, boxes };
}

interface Frame {
  now: number;
  dt: number;
  wave: { x: number; y: number } | null;
  radius: number;
  boxes: Box[];
  reduced: boolean;
}

function paint(ctx: CanvasRenderingContext2D, specks: Speck[], frame: Frame) {
  let alive = 0;
  for (const s of specks) {
    const alpha = step(s, frame);
    if (alpha > 0) {
      alive++;
      ctx.globalAlpha = alpha;
      ctx.fillRect(s.x, s.y, s.size, s.size);
    }
  }
  ctx.globalAlpha = 1;
  return alive;
}

const easeOut = (t: number) => 1 - (1 - t) ** 3;

function makeSpecks(boxes: Box[]): Speck[] {
  const specks: Speck[] = [];
  const area = boxes.reduce(
    (sum, box) => sum + (box.right - box.left) * (box.bottom - box.top),
    0,
  );
  const scale = Math.min(1, MAX_SPECKS / Math.max(1, area * DENSITY));
  boxes.forEach((box, index) => {
    const width = box.right - box.left;
    const height = box.bottom - box.top;
    const count = Math.round(width * height * DENSITY * scale);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = DRIFT * (0.3 + Math.random() * 0.7);
      specks.push({
        x: box.left + Math.random() * width,
        y: box.top + Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        phase: Math.random(),
        rate: 0.35 + Math.random() * 0.9,
        size: Math.random() < 0.18 ? 1.5 : 1,
        box: index,
        hit: 0,
      });
    }
  });
  return specks;
}

function step(s: Speck, { now, dt, wave, radius, boxes, reduced }: Frame) {
  if (wave && !s.hit && Math.hypot(s.x - wave.x, s.y - wave.y) <= radius) {
    s.hit = now;
    const dx = s.x - wave.x;
    const dy = s.y - wave.y;
    const length = Math.hypot(dx, dy) || 1;
    const push = THROW * (0.5 + Math.random());
    s.vx += (dx / length) * push;
    s.vy += (dy / length) * push;
  }
  const fade = s.hit ? 1 - (now - s.hit) / FADE_MS : 1;
  if (fade <= 0) {
    return 0;
  }
  if (!reduced || s.hit) {
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.phase = (s.phase + s.rate * dt) % 1;
  }
  const box = s.hit ? undefined : boxes[s.box];
  if (box) {
    if (s.x < box.left || s.x > box.right) {
      s.vx = -s.vx;
      s.x = Math.min(box.right, Math.max(box.left, s.x));
    }
    if (s.y < box.top || s.y > box.bottom) {
      s.vy = -s.vy;
      s.y = Math.min(box.bottom, Math.max(box.top, s.y));
    }
  }
  const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(s.phase * Math.PI));
  return twinkle * fade * 0.9;
}

/**
 * Inline typography spoiler hidden under an interactive field of drifting specks.
 *
 * Clicking or pressing Enter/Space triggers a radial wave that disperses particles
 * and reveals the concealed text. Honors `prefers-reduced-motion`.
 */
export function Spoiler({
  children,
  ref,
  revealed: revealedProp,
  defaultRevealed = false,
  onRevealedChange,
  label = "Hidden text. Activate to reveal.",
  speckColor,
  className,
}: SpoilerProps) {
  const [ownRevealed, setOwnRevealed] = useState(defaultRevealed);
  const revealed = revealedProp ?? ownRevealed;
  const [clearing, setClearing] = useState(false);
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const waveRef = useRef<{ x: number; y: number; start: number } | null>(null);

  const reveal = useCallback(
    (clientX?: number, clientY?: number) => {
      if (revealed) {
        return;
      }
      const reduced =
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const canvas = canvasRef.current;
      const rect = canvas?.getBoundingClientRect();
      const first = textRef.current?.getClientRects()[0];
      if (!reduced && rect && rect.width > 0 && rect.height > 0) {
        const x = clientX ?? (first ? first.left + 4 : rect.left);
        const y = clientY ?? (first ? first.top + first.height / 2 : rect.top);
        waveRef.current = {
          x: x - rect.left,
          y: y - rect.top,
          start: performance.now(),
        };
        setClearing(true);
      }
      setOwnRevealed(true);
      onRevealedChange?.(true);
    },
    [revealed, onRevealedChange],
  );

  useEffect(() => {
    if (!revealed) {
      waveRef.current = null;
      setClearing(false);
    }
  }, [revealed]);

  const showSpecks = !revealed || clearing;

  useEffect(() => {
    if (!showSpecks || typeof window === "undefined") {
      return;
    }
    const root = rootRef.current;
    const text = textRef.current;
    const canvas = canvasRef.current;
    if (!(root && text && canvas)) {
      return;
    }
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      ctx = null;
    }
    if (!ctx) {
      return;
    }

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let boxes: Box[] = [];
    let specks: Speck[] = [];
    let width = 0;
    let height = 0;
    let color = speckColor ?? "currentColor";
    let frame = 0;
    let last = 0;
    let visible = true;

    const layout = () => {
      if (!ctx) return;
      const fitted = fitCanvas(canvas, ctx, text);
      if (!fitted) {
        return;
      }
      ({ width, height, boxes } = fitted);
      specks = makeSpecks(boxes);
      if (!speckColor) {
        color = getComputedStyle(root).color;
      }
    };

    const draw = (now: number) => {
      if (!ctx) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;

      const wave = waveRef.current;
      const radius = wave
        ? farthestCorner(wave, width, height) *
          easeOut(Math.min(1, (now - wave.start) / WAVE_MS))
        : -1;
      const alive = paint(ctx, specks, {
        now,
        dt,
        wave,
        radius,
        boxes,
        reduced,
      });

      if (wave && alive === 0) {
        waveRef.current = null;
        setClearing(false);
        return;
      }
      if ((!reduced || wave) && visible) {
        frame = requestAnimationFrame(draw);
      }
    };

    const restart = () => {
      cancelAnimationFrame(frame);
      last = 0;
      frame = requestAnimationFrame(draw);
    };

    layout();
    restart();

    let resize: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      resize = new ResizeObserver(() => {
        if (!waveRef.current) {
          layout();
          restart();
        }
      });
      const block = root.parentElement ?? root;
      resize.observe(block);
    }

    let seen: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      seen = new IntersectionObserver(([entry]) => {
        visible = entry?.isIntersecting ?? true;
        if (visible) {
          restart();
        } else {
          cancelAnimationFrame(frame);
        }
      });
      seen.observe(root);
    }

    return () => {
      cancelAnimationFrame(frame);
      resize?.disconnect();
      seen?.disconnect();
    };
  }, [showSpecks, speckColor]);

  const onClick = (event: MouseEvent<HTMLSpanElement>) => {
    if (event.detail === 0) {
      reveal();
    } else {
      reveal(event.clientX, event.clientY);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      reveal();
    }
  };

  const text = (
    <Typography<"span">
      as="span"
      color="inherit"
      aria-hidden={revealed ? undefined : true}
      className={cn(
        "transition-opacity duration-500 motion-reduce:transition-none",
        revealed ? "opacity-100 blur-none" : "opacity-0 blur-sm select-none",
      )}
      ref={textRef}
    >
      {children}
    </Typography>
  );

  const specksLayer = showSpecks && (
    <canvas
      aria-hidden="true"
      className="pointer-events-none absolute"
      ref={canvasRef}
    />
  );

  const shape = "relative rounded-xs px-1 py-0.5";

  if (revealed) {
    return (
      <Typography<"span">
        as="span"
        color="inherit"
        data-slot="spoiler"
        data-revealed="true"
        className={cn(shape, "outline-none", className)}
        ref={(node) => {
          rootRef.current = node;
          assignRef(ref, node);
        }}
        tabIndex={-1}
      >
        {text}
        {specksLayer}
      </Typography>
    );
  }

  return (
    <Typography<"span">
      as="span"
      color="inherit"
      data-slot="spoiler"
      data-revealed="false"
      aria-label={label}
      className={cn(
        shape,
        "bg-inset text-foreground border-line hover:bg-highlight focus-visible:outline-halo cursor-pointer border transition-colors duration-150 outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-1",
        className,
      )}
      onClick={onClick}
      onKeyDown={onKeyDown}
      ref={(node) => {
        rootRef.current = node;
        assignRef(ref, node);
      }}
      role="button"
      tabIndex={0}
    >
      {text}
      {specksLayer}
    </Typography>
  );
}

interface Message {
  id: string;
  name: string;
  initial: string;
  time: string;
  body: ReactNode;
  own?: boolean | undefined;
}

export interface SpoilerTextProps {
  className?: string | undefined;
}

/**
 * Interactive chat specimen showcasing inline Spoilers with individual and batch reveal/hide controls.
 */
export function SpoilerText({ className }: SpoilerTextProps) {
  const [round, setRound] = useState(0);
  const [shown, setShown] = useState(0);

  const onReveal = () => setShown((count) => count + 1);

  const messages: Message[] = [
    {
      id: "maya",
      name: "Maya Chen",
      initial: "M",
      time: "21:04",
      body: "Finished the security review of the Tokyo cluster last night. Outstanding findings.",
    },
    {
      id: "jun",
      name: "Jun Tanaka",
      initial: "J",
      time: "21:06",
      body: (
        <>
          Agreed. When we analyzed the TLS handshakes{" "}
          <Spoiler key={`a${round}`} onRevealedChange={onReveal}>
            the internal proxy was leaking ephemeral cipher keys
          </Spoiler>{" "}
          we immediately isolated that edge worker.
        </>
      ),
    },
    {
      id: "you",
      name: "Security Lead",
      initial: "S",
      time: "21:07",
      own: true,
      body: (
        <>
          Heads up: in the staging topology{" "}
          <Spoiler key={`b${round}`} onRevealedChange={onReveal}>
            the root token expires in 12 minutes
          </Spoiler>{" "}
          so renew before triggering replication.
        </>
      ),
    },
  ];

  return (
    <div
      data-slot="spoiler-text"
      className={cn(
        "border-line bg-card w-full max-w-lg rounded-2xl border p-5",
        className,
      )}
    >
      <div className="border-line mb-4 flex items-center justify-between border-b pb-3">
        <div className="flex items-center gap-2">
          <div className="bg-emerald size-2 rounded-full" />
          <Typography variant="label" color="heading" weight="semibold">
            # security-operations
          </Typography>
        </div>
        <Button
          variant="outline"
          size="xs"
          className={cn(
            "font-mono transition-opacity duration-150",
            shown === 0 && "pointer-events-none opacity-0",
          )}
          leftIcon={<RotateCcw aria-hidden="true" className="size-3" />}
          onClick={() => {
            setRound((r) => r + 1);
            setShown(0);
          }}
          tabIndex={shown === 0 ? -1 : undefined}
          type="button"
        >
          Hide all ({shown})
        </Button>
      </div>

      <ul className="flex flex-col gap-4">
        {messages.map((message) => (
          <li className="flex gap-3" key={message.id}>
            <div
              aria-hidden="true"
              className={cn(
                "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border text-xs font-medium select-none",
                message.own
                  ? "bg-primary text-primary-foreground border-primary font-semibold"
                  : "bg-inset text-foreground-muted border-line",
              )}
            >
              {message.initial}
            </div>
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex items-baseline gap-2">
                <Typography variant="caption" color="heading" weight="semibold">
                  {message.name}
                </Typography>
                <Typography
                  variant="fineprint"
                  family="mono"
                  color="subtle"
                  className="tabular-nums"
                >
                  {message.time}
                </Typography>
              </div>
              <Typography
                variant="subtext"
                color="base"
                className="leading-relaxed"
              >
                {message.body}
              </Typography>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
