"use client";

import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { useEffect, useRef } from "react";

import { cn, COLOR_FAMILIES, type ColorRole } from "#lib/cn";
import { Container } from "#components/layout/container";
import { Typography } from "#components/primitives/typography";

import { createNoise } from "./_shared/noise";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export const TOPO_BACKGROUND_NEUTRALS = ["default", "subtle", "muted"] as const;
export type TopoBackgroundNeutral = (typeof TOPO_BACKGROUND_NEUTRALS)[number];

export const TOPO_BACKGROUND_VARIANTS = [
  ...TOPO_BACKGROUND_NEUTRALS,
  ...COLOR_FAMILIES,
] as const;

export type TopoBackgroundVariant = TopoBackgroundNeutral | ColorRole;

const TOPO_VARIANT_CLASSES: Record<TopoBackgroundVariant, string> = {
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

export interface TopoBackgroundProps extends ComponentProps<"div"> {
  /** Extra classes for the root container. */
  className?: string;
  /** Content shown over the map. Pass `null` for a bare background. */
  children?: ReactNode;
  /** Semantic color role for contour lines and elevation numerals. @defaultValue "default" */
  variant?: TopoBackgroundVariant;
  /** Height difference between two contour lines. Lower draws more lines. @defaultValue 0.07 */
  interval?: number;
  /** How fast the terrain drifts. 0 holds it still. @defaultValue 1 */
  speed?: number;
  /** Raise a hill under the cursor and send a ripple on click. @defaultValue true */
  interactive?: boolean;
  /** Seed for the terrain, so a page always opens on the same map. @defaultValue 26 */
  seed?: number;
  /** Print elevations on the index contours, as on a survey map. @defaultValue true */
  labels?: boolean;
}

const CELL = 12;
const TERRAIN_SCALE = 360;
const INDEX_EVERY = 5;
const HILL_HEIGHT = 0.5;
const HILL_SPREAD = 120;
const HILL_FOLLOW = 9;
const HILL_RISE = 5;
const RIPPLE_MS = 1800;
const RIPPLE_SPEED = 0.24;
const RIPPLE_WIDTH = 42;
const RIPPLE_HEIGHT = 0.2;
const RIPPLE_WAVELENGTH = 96;
const IDLE_FRAME_MS = 33;
const LABEL_SPACING = 210;
const LABEL_BASE = 500;
const LABEL_STEP = 20;
const LABEL_MARGIN = 0.16;
const MAX_LABEL_ANGLE = Math.PI / 3;

const TOPO_MASK = `${"linear"}-gradient(to bottom, transparent, var(--foreground) 18%, var(--foreground) 82%, transparent)`;

const MASK_CANVAS_STYLE: CSSProperties = {
  maskImage: TOPO_MASK,
  WebkitMaskImage: TOPO_MASK,
};

interface LabelSlots {
  drift: number;
  width: number;
  height: number;
  best: Map<number, Label>;
  avoid: Array<{ x0: number; y0: number; x1: number; y1: number }>;
}

interface Label {
  x: number;
  y: number;
  angle: number;
  level: number;
  score: number;
}

interface Ripple {
  x: number;
  y: number;
  start: number;
}

interface Hill {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  amount: number;
  on: boolean;
}

function cellSegments(
  path: Path2D,
  index: number,
  box: { x0: number; y0: number; x1: number; y1: number },
  cross: { top: number; right: number; bottom: number; left: number },
) {
  const { x0, y0, x1, y1 } = box;
  const { top, right, bottom, left } = cross;
  const line = (ax: number, ay: number, bx: number, by: number) => {
    path.moveTo(ax, ay);
    path.lineTo(bx, by);
  };
  switch (index) {
    case 1:
    case 14:
      line(x0, left, bottom, y1);
      break;
    case 2:
    case 13:
      line(bottom, y1, x1, right);
      break;
    case 3:
    case 12:
      line(x0, left, x1, right);
      break;
    case 4:
    case 11:
      line(top, y0, x1, right);
      break;
    case 6:
    case 9:
      line(top, y0, bottom, y1);
      break;
    case 7:
    case 8:
      line(x0, left, top, y0);
      break;
    case 5:
      line(x0, left, top, y0);
      line(bottom, y1, x1, right);
      break;
    case 10:
      line(top, y0, x1, right);
      line(x0, left, bottom, y1);
      break;
    default:
      break;
  }
}

function offerLabel(slots: LabelSlots, label: Omit<Label, "score">) {
  const { x, y } = label;
  if (
    y < slots.height * LABEL_MARGIN ||
    y > slots.height * (1 - LABEL_MARGIN) ||
    x < 24 ||
    x > slots.width - 24 ||
    slots.avoid.some((r) => x > r.x0 && x < r.x1 && y > r.y0 && y < r.y1)
  ) {
    return;
  }
  const row = Math.floor(y / LABEL_SPACING);
  const shifted = x + slots.drift + (row % 2) * (LABEL_SPACING / 2);
  const col = Math.floor(shifted / LABEL_SPACING);
  const cx = (col + 0.5) * LABEL_SPACING;
  const cy = (row + 0.5) * LABEL_SPACING;
  const score = (shifted - cx) ** 2 + (y - cy) ** 2;
  if (score > (LABEL_SPACING * 0.32) ** 2) {
    return;
  }
  const key = row * 100_000 + col;
  const current = slots.best.get(key);
  if (!current || score < current.score) {
    slots.best.set(key, { ...label, score });
  }
}

function offerCellLabel(
  slots: LabelSlots,
  [a, b, c, d]: [number, number, number, number],
  x0: number,
  y0: number,
  level: number,
  t: number,
) {
  const gx = b - a + c - d;
  const gy = d - a + c - b;
  const px = gx / (2 * CELL);
  const py = gy / (2 * CELL);
  const g2 = px * px + py * py;
  const lift = g2 > 0 ? (t - (a + b + c + d) / 4) / g2 : 0;
  const half = CELL / 2;
  const ox = Math.max(-half, Math.min(half, lift * px));
  const oy = Math.max(-half, Math.min(half, lift * py));
  let angle = Math.atan2(gx, -gy);
  if (angle > Math.PI / 2) {
    angle -= Math.PI;
  } else if (angle < -Math.PI / 2) {
    angle += Math.PI;
  }
  if (Math.abs(angle) > MAX_LABEL_ANGLE) {
    return;
  }
  offerLabel(slots, { x: x0 + half + ox, y: y0 + half + oy, angle, level });
}

function traceCell(
  field: Float32Array,
  cols: number,
  i: number,
  j: number,
  interval: number,
  paths: { minor: Path2D; major: Path2D; slots: LabelSlots | null },
) {
  const a = field[j * cols + i] ?? 0;
  const b = field[j * cols + i + 1] ?? 0;
  const c = field[(j + 1) * cols + i + 1] ?? 0;
  const d = field[(j + 1) * cols + i] ?? 0;
  const x0 = i * CELL;
  const y0 = j * CELL;
  const first = Math.ceil(Math.min(a, b, c, d) / interval);
  const last = Math.floor(Math.max(a, b, c, d) / interval);
  if (first > last) return;

  const box = { x0, y0, x1: x0 + CELL, y1: y0 + CELL };
  for (let level = first; level <= last; level++) {
    const t = level * interval;
    const index =
      (a > t ? 8 : 0) | (b > t ? 4 : 0) | (c > t ? 2 : 0) | (d > t ? 1 : 0);
    if (index === 0 || index === 15) continue;

    const isIndex = level % INDEX_EVERY === 0;
    cellSegments(isIndex ? paths.major : paths.minor, index, box, {
      top: x0 + CELL * ((t - a) / (b - a)),
      right: y0 + CELL * ((t - b) / (c - b)),
      bottom: x0 + CELL * ((t - d) / (c - d)),
      left: y0 + CELL * ((t - a) / (d - a)),
    });
    if (isIndex && paths.slots && index !== 5 && index !== 10) {
      offerCellLabel(paths.slots, [a, b, c, d], x0, y0, level, t);
    }
  }
}

function traceContours(
  field: Float32Array,
  cols: number,
  rows: number,
  interval: number,
  minor: Path2D,
  major: Path2D,
  slots: LabelSlots | null,
) {
  const paths = { minor, major, slots };
  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < cols - 1; i++) {
      traceCell(field, cols, i, j, interval, paths);
    }
  }
}

function stepHill(hill: Hill, dt: number): boolean {
  const follow = 1 - Math.exp(-HILL_FOLLOW * dt);
  hill.x += (hill.targetX - hill.x) * follow;
  hill.y += (hill.targetY - hill.y) * follow;
  const goal = hill.on ? 1 : 0;
  hill.amount += (goal - hill.amount) * (1 - Math.exp(-HILL_RISE * dt));
  return (
    Math.abs(hill.targetX - hill.x) > 0.5 ||
    Math.abs(hill.targetY - hill.y) > 0.5 ||
    Math.abs(goal - hill.amount) > 0.002
  );
}

/**
 * Interactive topographic contour map rendered on a 2D canvas with marching
 * squares, optional elevation labels, cursor hills, and click ripples.
 */
export function TopoBackground({
  className,
  children,
  variant = "default",
  interval = 0.07,
  speed = 1,
  interactive = true,
  seed = 26,
  labels = true,
  ref,
  ...props
}: TopoBackgroundProps) {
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

    const noise = createNoise(seed);

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let field = new Float32Array(0);
    let color = "";
    let fontFamily = "sans-serif";

    const hill: Hill = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      amount: 0,
      on: false,
    };
    const ripples: Ripple[] = [];
    let time = 0;
    let last = 0;
    let lastPaint = 0;
    let raf = 0;
    let visible = true;

    const slots: LabelSlots = {
      drift: 0,
      width: 0,
      height: 0,
      best: new Map(),
      avoid: [],
    };

    const measureContent = () => {
      const origin = canvas.getBoundingClientRect();
      slots.avoid = [];
      for (const child of Array.from(root.children)) {
        if (child.contains(canvas)) continue;
        const r = child.getBoundingClientRect();
        slots.avoid.push({
          x0: r.left - origin.left - 16,
          y0: r.top - origin.top - 12,
          x1: r.right - origin.left + 16,
          y1: r.bottom - origin.top + 12,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / CELL) + 1;
      rows = Math.ceil(height / CELL) + 1;
      field = new Float32Array(cols * rows);
      const computed = getComputedStyle(canvas);
      color = computed.color;
      fontFamily = computed.fontFamily || "sans-serif";
      measureContent();
    };

    const sample = (now: number) => {
      const z = time * 0.05;
      const drift = time * 6;
      const hillOn = hill.amount > 0.001;
      const spread = 2 * HILL_SPREAD * HILL_SPREAD;
      const ringWidth = 2 * RIPPLE_WIDTH * RIPPLE_WIDTH;
      for (let j = 0; j < rows; j++) {
        const y = j * CELL;
        for (let i = 0; i < cols; i++) {
          const x = i * CELL;
          const nx = (x + drift) / TERRAIN_SCALE;
          const ny = y / TERRAIN_SCALE;
          let v =
            noise(nx, ny, z) * 0.78 +
            noise(nx * 2.3 + 17.1, ny * 2.3 + 4.7, z * 1.4) * 0.22;
          if (hillOn) {
            const dx = x - hill.x;
            const dy = y - hill.y;
            v +=
              HILL_HEIGHT *
              hill.amount *
              Math.exp(-(dx * dx + dy * dy) / spread);
          }
          for (const ripple of ripples) {
            const age = now - ripple.start;
            const reach = age * RIPPLE_SPEED;
            const d = Math.hypot(x - ripple.x, y - ripple.y) - reach;
            const fadeOut = 1 - age / RIPPLE_MS;
            v +=
              RIPPLE_HEIGHT *
              fadeOut *
              fadeOut *
              Math.exp(-(d * d) / ringWidth) *
              Math.cos((d / RIPPLE_WAVELENGTH) * Math.PI * 2);
          }
          field[j * cols + i] = v;
        }
      }
    };

    const drawLabels = () => {
      ctx.font = `500 10px ${fontFamily}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const label of slots.best.values()) {
        const text = `${LABEL_BASE + label.level * LABEL_STEP}`;
        const w = ctx.measureText(text).width + 8;
        ctx.save();
        ctx.translate(Math.round(label.x), Math.round(label.y));
        ctx.rotate(label.angle);
        ctx.globalCompositeOperation = "destination-out";
        ctx.globalAlpha = 1;
        ctx.fillRect(-w / 2, -6, w, 12);
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 0.5;
        ctx.fillText(text, 0, 0.5);
        ctx.restore();
      }
    };

    const paint = (now: number) => {
      if (typeof Path2D === "undefined") return;
      sample(now);
      const minor = new Path2D();
      const major = new Path2D();
      slots.best.clear();
      slots.drift = time * 6;
      slots.width = width;
      slots.height = height;
      traceContours(
        field,
        cols,
        rows,
        interval,
        minor,
        major,
        labels ? slots : null,
      );
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineCap = "round";
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = 0.8;
      ctx.stroke(minor);
      ctx.globalAlpha = 0.44;
      ctx.lineWidth = 1.2;
      ctx.stroke(major);
      if (labels) {
        drawLabels();
      }
      ctx.globalAlpha = 1;
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      const hillMoving = stepHill(hill, dt);
      while (ripples.length > 0 && now - (ripples[0]?.start ?? 0) > RIPPLE_MS) {
        ripples.shift();
      }
      const settling = hillMoving || ripples.length > 0;
      time += dt * speed;
      if (settling || now - lastPaint >= IDLE_FRAME_MS) {
        paint(now);
        lastPaint = now;
      }
      if (speed > 0 || settling) {
        raf = requestAnimationFrame(frame);
      }
    };

    const start = () => {
      if (!raf && visible && !reduceMotion) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const checkColor = () => {
      const computed = getComputedStyle(canvas);
      const next = computed.color;
      fontFamily = computed.fontFamily || fontFamily;
      if (next !== color) {
        color = next;
        if (reduceMotion || !raf) {
          paint(performance.now());
        }
      }
    };

    resize();
    paint(performance.now());
    canvas.style.opacity = "1";
    start();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            resize();
            paint(performance.now());
          })
        : null;
    resizeObserver?.observe(canvas);

    const themeObserver =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(checkColor)
        : null;
    themeObserver?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", `${"data"}-theme`],
    });

    let onScreen = true;
    const updateVisible = () => {
      visible = onScreen && document.visibilityState === "visible";
      if (visible) start();
    };
    const intersection =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            onScreen = entry?.isIntersecting ?? true;
            updateVisible();
          })
        : null;
    intersection?.observe(root);
    document.addEventListener("visibilitychange", updateVisible);

    const local = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const point = local(event);
      if (!hill.on) {
        hill.x = point.x;
        hill.y = point.y;
      }
      hill.targetX = point.x;
      hill.targetY = point.y;
      hill.on = true;
      start();
    };
    const onLeave = () => {
      hill.on = false;
      start();
    };
    const onDown = (event: PointerEvent) => {
      if (
        (event.target as HTMLElement | null)?.closest(
          "a, button, input, textarea",
        )
      ) {
        return;
      }
      const point = local(event);
      ripples.push({ ...point, start: performance.now() });
      if (ripples.length > 4) ripples.shift();
      start();
    };
    if (interactive && !reduceMotion) {
      root.addEventListener("pointermove", onMove);
      root.addEventListener("pointerleave", onLeave);
      root.addEventListener("pointerdown", onDown);
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      resizeObserver?.disconnect();
      themeObserver?.disconnect();
      intersection?.disconnect();
      document.removeEventListener("visibilitychange", updateVisible);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onDown);
    };
  }, [interval, speed, interactive, seed, labels, variant, reduceMotion]);

  const colorClass =
    TOPO_VARIANT_CLASSES[variant] ?? TOPO_VARIANT_CLASSES.default;

  return (
    <div
      ref={setRef}
      data-effect="topo-background"
      className={cn(
        "bg-background relative flex size-full items-center justify-center overflow-hidden",
        colorClass,
        className,
      )}
      {...props}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <canvas
          ref={canvasRef}
          className="size-full opacity-0 transition-opacity duration-500 ease-out"
          style={MASK_CANVAS_STYLE}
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
        className="text-foreground-emphasis tracking-tight text-balance"
      >
        Find your footing
      </Typography>
      <Typography
        variant="paragraph"
        className="text-foreground-muted max-w-sm"
      >
        A living contour map. Move the cursor to raise a hill, click to send a
        ripple across it.
      </Typography>
    </Container>
  );
}

export default TopoBackground;
