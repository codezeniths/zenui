"use client";

import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { useEffect, useRef } from "react";

import { cn, COLOR_FAMILIES, type ColorRole } from "#lib/cn";
import { Container } from "#components/layout/container";
import { Typography } from "#components/primitives/typography";

import { useReducedMotion } from "./_shared/use-reduced-motion";

export const BACKGROUND_PATHS_NEUTRALS = [
  "default",
  "subtle",
  "muted",
] as const;
export type BackgroundPathsNeutral = (typeof BACKGROUND_PATHS_NEUTRALS)[number];

export const BACKGROUND_PATHS_VARIANTS = [
  ...BACKGROUND_PATHS_NEUTRALS,
  ...COLOR_FAMILIES,
] as const;

export type BackgroundPathsVariant = BackgroundPathsNeutral | ColorRole;

const PATH_VARIANT_CLASSES: Record<BackgroundPathsVariant, string> = {
  default: "text-foreground",
  subtle: "text-foreground-subtle",
  muted: "text-foreground-muted",
  primary: "text-primary",
  secondary: "text-secondary-ink-muted",
  success: "text-success",
  warning: "text-warning",
  info: "text-info",
  destructive: "text-destructive",
  rose: "text-rose",
  orange: "text-orange",
  amber: "text-amber",
  gold: "text-gold",
  olive: "text-olive",
  emerald: "text-emerald",
  teal: "text-teal",
  cyan: "text-cyan",
  indigo: "text-indigo",
  violet: "text-violet",
  fuchsia: "text-fuchsia",
};

export interface BackgroundPathsProps extends ComponentProps<"div"> {
  className?: string;
  /** Content shown over the lines. Pass `null` for a bare background. */
  children?: ReactNode;
  /** Semantic color role for the ribbon lines. @defaultValue "default" */
  variant?: BackgroundPathsVariant;
  /** Number of lines, shared across the three depth layers. @defaultValue 42 */
  count?: number;
  /** How far the ribbon fans out, as a share of the height. @defaultValue 1 */
  spread?: number;
  /** Tilt of the ribbon, in degrees. @defaultValue -8 */
  angle?: number;
  /** How fast the ribbon flows. 0 holds it still. @defaultValue 1 */
  speed?: number;
  /** Part the lines around the cursor. @defaultValue true */
  interactive?: boolean;
}

const SAMPLES = 64;
const OVERSCAN = 0.06;
const DRAW_MS = 1400;
const DRAW_STAGGER_MS = 40;
const PART_RADIUS = 150;
const PART_PUSH = 56;

interface Layer {
  width: number;
  opacity: number;
  phase: number;
  pace: number;
  part: number;
}

const LAYERS: Layer[] = [
  { width: 1, opacity: 0.22, phase: 0.6, pace: 0.7, part: 0.45 },
  { width: 1.25, opacity: 0.34, phase: 0.3, pace: 0.85, part: 0.75 },
  { width: 1.5, opacity: 0.5, phase: 0, pace: 1, part: 1 },
];

interface Pointer {
  x: number;
  y: number;
  amount: number;
  on: boolean;
}

interface Frame {
  width: number;
  height: number;
  time: number;
  drawn: number[];
  pointer: Pointer;
}

interface Shape {
  count: number;
  spread: number;
  slope: number;
  interactive: boolean;
}

const PATHS_MASK = `${"linear"}-gradient(to bottom, transparent, var(--foreground) 15%, var(--foreground) 85%, transparent), ${"radial"}-gradient(ellipse 40% 32% at 50% 50%, color-mix(in oklab, var(--foreground) 30%, transparent), var(--foreground))`;

const MASK_LAYER_STYLE: CSSProperties = {
  maskImage: PATHS_MASK,
  WebkitMaskImage: PATHS_MASK,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
};

function lineY(
  s: number,
  u: number,
  layer: Layer,
  frame: Frame,
  shape: Shape,
  band: number,
) {
  const t = frame.time * layer.pace;
  const x = u * frame.width;
  const center =
    frame.height * 0.5 +
    shape.slope * (x - frame.width / 2) +
    band *
      0.1 *
      Math.sin(Math.PI * 2 * (0.75 * u + 0.1) + layer.phase + t * 0.35);
  const turn = 0.22 + 0.09 * Math.sin(t * 0.21 + layer.phase);
  const breathe = 0.3 * Math.sin(t * 0.5 + s * 4 + layer.phase);
  const twist = Math.cos(
    Math.PI * (u - turn) + s * (0.6 + breathe) + layer.phase,
  );
  return center + s * shape.spread * band * twist;
}

function part(x: number, y: number, frame: Frame, strength: number) {
  const { pointer } = frame;
  if (pointer.amount < 0.001) {
    return y;
  }
  const dx = x - pointer.x;
  const dy = y - pointer.y;
  const falloff = Math.exp(-(dx * dx + dy * dy) / (PART_RADIUS * PART_RADIUS));
  const side = dy / (Math.abs(dy) + 24);
  return y + side * falloff * PART_PUSH * strength * pointer.amount;
}

function drawLines(
  ctx: CanvasRenderingContext2D,
  frame: Frame,
  shape: Shape,
  color: string,
) {
  const { width, height } = frame;
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const band = Math.min(height, width * 1.1);
  const perLayer = Math.max(1, Math.round(shape.count / LAYERS.length));
  const xs = new Float32Array(SAMPLES + 1);
  const ys = new Float32Array(SAMPLES + 1);

  LAYERS.forEach((layer, layerIndex) => {
    ctx.lineWidth = layer.width;
    for (let i = 0; i < perLayer; i++) {
      const drawn = frame.drawn[layerIndex * perLayer + i] ?? 1;
      if (drawn <= 0) {
        continue;
      }
      const s = perLayer === 1 ? 0 : i / (perLayer - 1) - 0.5;
      const last = Math.max(1, Math.ceil(SAMPLES * drawn));
      for (let k = 0; k <= last; k++) {
        const u = -OVERSCAN + (k / SAMPLES) * (1 + OVERSCAN * 2);
        const x = u * width;
        const y = lineY(s, u, layer, frame, shape, band);
        xs[k] = x;
        ys[k] = shape.interactive ? part(x, y, frame, layer.part) : y;
      }
      ctx.globalAlpha = layer.opacity * (0.45 + 0.55 * (1 - Math.abs(s) * 2));
      ctx.beginPath();
      ctx.moveTo(xs[0] ?? 0, ys[0] ?? 0);
      for (let k = 1; k < last; k++) {
        const mx = ((xs[k] ?? 0) + (xs[k + 1] ?? 0)) / 2;
        const my = ((ys[k] ?? 0) + (ys[k + 1] ?? 0)) / 2;
        ctx.quadraticCurveTo(xs[k] ?? 0, ys[k] ?? 0, mx, my);
      }
      ctx.lineTo(xs[last] ?? 0, ys[last] ?? 0);
      ctx.stroke();
    }
  });
  ctx.globalAlpha = 1;
}

const EASE_OUT = (t: number) => 1 - (1 - t) ** 3;

/**
 * Flowing multi-layered canvas ribbon of lines that gently part around the cursor.
 * Respects `prefers-reduced-motion` dynamically via `useReducedMotion`.
 */
export function BackgroundPaths({
  className,
  children,
  variant = "default",
  count = 42,
  spread = 1,
  angle = -8,
  speed = 1,
  interactive = true,
  ref,
  ...props
}: BackgroundPathsProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduceMotion = useReducedMotion();

  const setRef = (node: HTMLDivElement | null) => {
    rootRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas?.getContext("2d") ?? null;
    } catch {
      ctx = null;
    }
    if (!root || !canvas || !ctx) {
      return;
    }
    const shape: Shape = {
      count,
      spread,
      slope: Math.tan((angle * Math.PI) / 180),
      interactive: interactive && !reduceMotion,
    };
    const perLayer = Math.max(1, Math.round(count / LAYERS.length));
    const total = perLayer * LAYERS.length;
    const frame: Frame = {
      width: 0,
      height: 0,
      time: 40,
      drawn: new Array<number>(total).fill(reduceMotion || speed === 0 ? 1 : 0),
      pointer: { x: 0, y: 0, amount: 0, on: false },
    };
    let color = getComputedStyle(canvas).color;
    let start = 0;
    let last = 0;
    let raf = 0;
    let visible = true;

    const paint = () => drawLines(ctx, frame, shape, color);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      frame.width = rect.width;
      frame.height = rect.height;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    };

    const loop = (now: number) => {
      raf = 0;
      if (!start) {
        start = now;
        last = now;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      frame.time += dt * speed;
      const elapsed = now - start;
      for (let i = 0; i < frame.drawn.length; i++) {
        if ((frame.drawn[i] ?? 1) < 1) {
          const local = (elapsed - (i % perLayer) * DRAW_STAGGER_MS) / DRAW_MS;
          frame.drawn[i] = EASE_OUT(Math.min(Math.max(local, 0), 1));
        }
      }
      const { pointer } = frame;
      pointer.amount += ((pointer.on ? 1 : 0) - pointer.amount) * 0.08;
      paint();
      const settling =
        frame.drawn.some((d) => d < 1) ||
        (pointer.amount > 0.001 && !pointer.on) ||
        pointer.on;
      if (visible && (speed > 0 || settling)) {
        raf = requestAnimationFrame(loop);
      }
    };

    const play = () => {
      if (!raf && visible && !reduceMotion) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const syncColor = () => {
      const next = getComputedStyle(canvas).color;
      if (next !== color) {
        color = next;
        paint();
      }
    };

    resize();
    canvas.style.opacity = "1";

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(canvas);

    let onScreen = true;
    const intersection =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            onScreen = entry?.isIntersecting ?? true;
            visible = onScreen && !document.hidden;
            if (visible) {
              play();
            }
          })
        : null;
    intersection?.observe(root);

    const themeObserver =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => syncColor())
        : null;
    themeObserver?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", `${"data"}-theme`],
    });

    const onVisibility = () => {
      visible = onScreen && !document.hidden;
      if (visible) {
        play();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !shape.interactive) {
        return;
      }
      const rect = canvas.getBoundingClientRect();
      frame.pointer.x = event.clientX - rect.left;
      frame.pointer.y = event.clientY - rect.top;
      frame.pointer.on = true;
      play();
    };
    const onLeave = () => {
      frame.pointer.on = false;
      play();
    };
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    if (speed > 0 || !reduceMotion) {
      play();
    }

    return () => {
      if (raf) {
        cancelAnimationFrame(raf);
      }
      resizeObserver?.disconnect();
      intersection?.disconnect();
      themeObserver?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [count, spread, angle, speed, interactive, variant, reduceMotion]);

  const colorClass =
    PATH_VARIANT_CLASSES[variant] ?? PATH_VARIANT_CLASSES.default;

  return (
    <div
      ref={setRef}
      data-effect="background-paths"
      className={cn(
        "bg-background relative flex size-full items-center justify-center overflow-hidden",
        colorClass,
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={MASK_LAYER_STYLE}
      >
        <canvas
          ref={canvasRef}
          className="size-full opacity-0 transition-opacity duration-500 ease-out"
        />
      </div>
      {children === undefined ? <DefaultContent /> : children}
    </div>
  );
}

function DefaultContent() {
  return (
    <Container
      size="xl"
      gutter="none"
      containerQuery={false}
      className="flex flex-col items-center gap-4 px-6 text-center"
    >
      <Typography
        as="h2"
        variant="h2"
        className="text-foreground-emphasis tracking-tight"
      >
        Calm by default
      </Typography>
      <Typography variant="lead" className="text-foreground-muted max-w-sm">
        A ribbon of lines that keeps flowing in one color, at any size. Move the
        cursor through it and the lines part around you.
      </Typography>
    </Container>
  );
}

export default BackgroundPaths;
