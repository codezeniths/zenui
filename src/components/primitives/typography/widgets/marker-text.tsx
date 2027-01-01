"use client";

import {
  createContext,
  type ElementType,
  type ReactNode,
  type Ref,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { RotateCcw } from "lucide-react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "../typography";

export type MarkType = "highlight" | "underline" | "circle" | "box" | "strike";

export interface MarkProps {
  children: ReactNode;
  /**
   * The visual style of mark applied to the phrase.
   * @defaultValue "highlight"
   */
  type?: MarkType | undefined;
  /**
   * Any CSS color token or custom value (e.g. `"var(--primary)"`, `"var(--emerald)"`).
   * Defaults to semantic tokens per mark type.
   */
  color?: string | undefined;
  /**
   * Pen stroke width in pixels. Defaults to an optical width calculated from font size.
   */
  strokeWidth?: number | undefined;
  className?: string | undefined;
}

export interface MarkerTextProps {
  children: ReactNode;
  /**
   * Optional forwarded ref to the container element.
   */
  ref?: Ref<HTMLElement> | undefined;
  /**
   * Controlled display flag. `true` draws the marks, `false` hides them.
   * When omitted, marks automatically draw once when scrolled into view.
   */
  show?: boolean | undefined;
  /**
   * Milliseconds pause between one mark completing and the next starting.
   * @defaultValue 140
   */
  gap?: number | undefined;
  /**
   * Callback fired after the last mark finishes drawing.
   */
  onDrawn?: (() => void) | undefined;
  /**
   * HTML element tag rendered for the container.
   * @defaultValue "div"
   */
  as?: ElementType | undefined;
  className?: string | undefined;
}

type Pt = [number, number];

interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

interface Stroke {
  key: string;
  shape: string;
  pen: string;
  penWidth: number;
  length: number;
  color: string;
  under: boolean;
  alpha: number;
  delay: number;
  duration: number;
}

interface Entry {
  el: HTMLElement;
  type: MarkType;
  color?: string | undefined;
  strokeWidth?: number | undefined;
}

const DEFAULT_COLOR: Record<MarkType, string> = {
  highlight: "var(--warning)",
  underline: "var(--primary)",
  circle: "var(--secondary-ink)",
  box: "var(--emerald)",
  strike: "var(--destructive)",
};

const PEN_SPEED = 0.9;
const HIGHLIGHT_SPEED = 1.15;
const MIN_MS = 260;
const MAX_MS = 820;
const LINE_GAP = 60;
const PEN_EASE = "cubic-bezier(0.45, 0.05, 0.25, 1)";
const MASK_SPAN = 20_000;

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
}

function random(seed: number) {
  let n = seed;
  return () => {
    n += 1;
    const x = Math.sin(n * 12.9898 + seed * 78.233) * 43_758.5453;
    return x - Math.floor(x);
  };
}

function hash(text: string) {
  let h = 7;
  for (const char of text) {
    h = (h * 31 + (char.codePointAt(0) ?? 0)) % 1_000_003;
  }
  return h;
}

const r1 = (n: number) => Math.round(n * 10) / 10;

function polyline(points: Pt[]) {
  return points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${r1(x)} ${r1(y)}`)
    .join("");
}

function lengthOf(points: Pt[]) {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    const curr = points[i];
    const prev = points[i - 1];
    if (curr && prev) {
      total += Math.hypot(curr[0] - prev[0], curr[1] - prev[1]);
    }
  }
  return total;
}

function outline(points: Pt[], widths: number[]) {
  if (points.length === 0) return "";
  const left: Pt[] = [];
  const right: Pt[] = [];
  const last = points.length - 1;
  const firstPt = points[0] ?? [0, 0];
  const firstWidth = widths[0] ?? 2;
  const lastWidth = widths[last] ?? 2;

  for (let i = 0; i <= last; i++) {
    const curr = points[i] ?? [0, 0];
    const prev = points[Math.max(0, i - 1)] ?? curr;
    const next = points[Math.min(last, i + 1)] ?? curr;
    const dx = next[0] - prev[0];
    const dy = next[1] - prev[1];
    const len = Math.hypot(dx, dy) || 1;
    const w = widths[i] ?? 2;
    const half = w / 2;
    const nx = (-dy / len) * half;
    const ny = (dx / len) * half;
    left.push([curr[0] + nx, curr[1] + ny]);
    right.push([curr[0] - nx, curr[1] - ny]);
  }
  const endCap = r1(lastWidth / 2);
  const startCap = r1(firstWidth / 2);
  const back = right.reverse();
  const back0 = back[0] ?? [0, 0];
  const left0 = left[0] ?? firstPt;
  return `${polyline(left)}A${endCap} ${endCap} 0 0 0 ${r1(back0[0])} ${r1(
    back0[1],
  )}${polyline(back).replace("M", "L")}A${startCap} ${startCap} 0 0 0 ${r1(
    left0[0],
  )} ${r1(left0[1])}Z`;
}

function pressure(t: number, base: number) {
  const land = Math.min(1, t / 0.1);
  const lift = Math.min(1, (1 - t) / 0.18);
  return (
    base * (0.45 + 0.55 * Math.sin((land * Math.PI) / 2)) * (0.55 + 0.45 * lift)
  );
}

function wobble(rand: () => number, amp: number) {
  const p1 = rand() * Math.PI * 2;
  const p2 = rand() * Math.PI * 2;
  const f1 = 1 + rand() * 1.5;
  const f2 = 3 + rand() * 3;
  return (t: number) =>
    amp *
    (0.7 * Math.sin(t * f1 * Math.PI + p1) +
      0.3 * Math.sin(t * f2 * Math.PI + p2));
}

function sample(count: number, at: (t: number) => Pt) {
  const points: Pt[] = [];
  for (let i = 0; i <= count; i++) {
    points.push(at(i / count));
  }
  return points;
}

function penStroke(
  points: Pt[],
  width: number,
  key: string,
  color: string,
): Omit<Stroke, "delay" | "duration"> {
  const count = Math.max(1, points.length - 1);
  const widths = points.map((_, i) => pressure(i / count, width));
  return {
    key,
    shape: outline(points, widths),
    pen: polyline(points),
    penWidth: width * 4,
    length: lengthOf(points),
    color,
    under: false,
    alpha: 1,
  };
}

function strokesFor(
  entry: Entry,
  lines: Rect[],
  seed: number,
  index: number,
): Omit<Stroke, "delay" | "duration">[] {
  const rand = random(seed);
  const color = entry.color ?? DEFAULT_COLOR[entry.type];
  const firstLine = lines[0];
  const lineHeight = firstLine ? firstLine.bottom - firstLine.top : 24;
  const width =
    entry.strokeWidth ?? Math.min(4.5, Math.max(1.6, lineHeight * 0.085));

  if (entry.type === "highlight") {
    return lines.map((line, i) => {
      const h = line.bottom - line.top;
      const top = wobble(rand, 0.9);
      const bottom = wobble(rand, 0.9);
      const chisel = h * 0.2;
      const tilt = (rand() - 0.5) * Math.min(3, h * 0.08);
      const x0 = line.left - 3 - rand() * 2;
      const x1 = line.right + 3 + rand() * 3;
      const y0 = line.top + h * 0.08;
      const y1 = line.bottom - h * 0.02;
      const steps = Math.max(6, Math.round((x1 - x0) / 14));
      const edge = (y: number, wave: (t: number) => number, dx: number) =>
        sample(steps, (t) => [
          x0 + dx + (x1 - x0) * t,
          y + wave(t) + tilt * (t - 0.5),
        ]);
      const upper = edge(y0, top, chisel * 0.5);
      const lower = edge(y1, bottom, -chisel * 0.5).reverse();
      const mid = (y0 + y1) / 2;
      const pen: Pt[] = [
        [x0 - chisel, mid],
        [x1 + chisel, mid + tilt * 0.5],
      ];
      return {
        key: `${index}-${i}`,
        shape: `${polyline(upper)}${polyline(lower).replace("M", "L")}Z`,
        pen: polyline(pen),
        penWidth: h * 1.8,
        length: lengthOf(pen),
        color,
        under: true,
        alpha: 0.42,
      };
    });
  }

  if (entry.type === "underline" || entry.type === "strike") {
    return lines.map((line, i) => {
      const h = line.bottom - line.top;
      const bow = (rand() - 0.5) * 3;
      const slope = (rand() - 0.5) * (entry.type === "strike" ? 4 : 2.4);
      const wave = wobble(rand, 0.5);
      const x0 = line.left - 2 - rand() * 3;
      const x1 = line.right + 2 + rand() * 4;
      const y =
        entry.type === "strike"
          ? line.top + h * 0.56
          : line.bottom + Math.max(1, h * 0.04);
      const steps = Math.max(8, Math.round((x1 - x0) / 6));
      const points = sample(steps, (t) => [
        x0 + (x1 - x0) * t,
        y + Math.sin(t * Math.PI) * bow + slope * (t - 0.5) + wave(t),
      ]);
      return penStroke(points, width, `${index}-${i}`, color);
    });
  }

  return lines.map((line, i) =>
    entry.type === "circle"
      ? circleStroke(line, rand, width, `${index}-${i}`, color)
      : boxStroke(line, rand, width, `${index}-${i}`, color),
  );
}

function circleStroke(
  box: Rect,
  rand: () => number,
  width: number,
  key: string,
  color: string,
) {
  const cx = (box.left + box.right) / 2;
  const cy = (box.top + box.bottom) / 2;
  const rx = (box.right - box.left) / 2 + 8;
  const ry = (box.bottom - box.top) / 2 + 4;
  const tilt = ((rand() - 0.5) * 6 * Math.PI) / 180;
  const start = -Math.PI * (0.62 + rand() * 0.12);
  const sweep = Math.PI * 2 + 0.45 + rand() * 0.2;
  const drift = 0.05 + rand() * 0.04;
  const wave = wobble(rand, 0.025);
  const steps = Math.max(48, Math.round((rx + ry) / 3));
  const points = sample(steps, (t) => {
    const a = start + sweep * t;
    const grow = 1 - drift / 2 + drift * t + wave(t);
    const x = Math.cos(a) * rx * grow;
    const y = Math.sin(a) * ry * grow;
    return [
      cx + x * Math.cos(tilt) - y * Math.sin(tilt),
      cy + x * Math.sin(tilt) + y * Math.cos(tilt),
    ];
  });
  return penStroke(points, width, key, color);
}

function boxStroke(
  box: Rect,
  rand: () => number,
  width: number,
  key: string,
  color: string,
) {
  const padX = 5;
  const padY = 3;
  const corners: Pt[] = [
    [box.left - padX - rand() * 2, box.top - padY + (rand() - 0.5) * 2],
    [box.right + padX + rand() * 2, box.top - padY + (rand() - 0.5) * 2],
    [box.right + padX + (rand() - 0.5) * 2, box.bottom + padY + rand() * 2],
    [box.left - padX + (rand() - 0.5) * 2, box.bottom + padY + rand() * 2],
  ];
  const points: Pt[] = [];
  for (let side = 0; side < 4; side++) {
    const a = corners[side];
    const b = corners[(side + 1) % 4];
    if (!a || !b) continue;
    const bow = (rand() - 0.5) * 3;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const nx = -(b[1] - a[1]) / len;
    const ny = (b[0] - a[0]) / len;
    const steps = Math.max(6, Math.round(len / 8));
    for (let s = side === 0 ? 0 : 1; s <= steps; s++) {
      const t = s / steps;
      const lift = Math.sin(t * Math.PI) * bow;
      points.push([
        a[0] + (b[0] - a[0]) * t + nx * lift,
        a[1] + (b[1] - a[1]) * t + ny * lift,
      ]);
    }
  }
  const first = corners[0];
  const second = corners[1];
  if (first && second) {
    const dist = Math.hypot(second[0] - first[0], second[1] - first[1]) || 1;
    const over = 14 / dist;
    points.push([
      first[0] + (second[0] - first[0]) * over,
      first[1] + (second[1] - first[1]) * over + 1.5,
    ]);
  }
  return penStroke(points, width, key, color);
}

interface Registry {
  add: (id: string, entry: Entry) => () => void;
}

const MarkerContext = createContext<Registry | null>(null);

/**
 * An individual phrase designated for hand-drawn marker emphasis.
 *
 * Must be used inside a `<MarkerText>` container. Semantically renders `<mark>`
 * for highlights and `<s>` for strike-throughs to preserve accessible semantics.
 */
export function Mark({
  children,
  type = "highlight",
  color,
  strokeWidth,
  className,
}: MarkProps) {
  const registry = useContext(MarkerContext);
  const ref = useRef<HTMLElement>(null);
  const id = useId();

  useLayoutEffect(() => {
    if (!(registry && ref.current)) {
      return;
    }
    return registry.add(id, { el: ref.current, type, color, strokeWidth });
  }, [registry, id, type, color, strokeWidth]);

  const sharedClassName = cn(
    "inline-block bg-transparent text-inherit no-underline",
    (type === "circle" || type === "box") && "whitespace-nowrap",
    className,
  );

  if (type === "highlight") {
    return (
      <Typography<"mark">
        as="mark"
        variant="unstyled"
        data-slot="mark"
        data-mark={type}
        className={sharedClassName}
        ref={ref}
      >
        {children}
      </Typography>
    );
  }

  if (type === "strike") {
    return (
      <Typography<"s">
        as="s"
        variant="unstyled"
        data-slot="mark"
        data-mark={type}
        className={sharedClassName}
        ref={ref}
      >
        {children}
      </Typography>
    );
  }

  return (
    <Typography<"span">
      as="span"
      color="inherit"
      data-slot="mark"
      data-mark={type}
      className={sharedClassName}
      ref={ref}
    >
      {children}
    </Typography>
  );
}

/**
 * Container widget that orchestrates hand-drawn marker annotations across
 * nested `<Mark>` phrases in natural document reading order.
 */
export function MarkerText({
  children,
  ref,
  show,
  gap = 140,
  onDrawn,
  as: Tag = "div",
  className,
}: MarkerTextProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const entries = useRef(new Map<string, Entry>());
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [seen, setSeen] = useState(false);
  const [armed, setArmed] = useState(false);
  const [reduced, setReduced] = useState(false);
  const measureRef = useRef<() => void>(() => undefined);
  const onDrawnRef = useRef(onDrawn);
  useEffect(() => {
    onDrawnRef.current = onDrawn;
  }, [onDrawn]);
  const maskId = useId().replace(/:/g, "");

  const visible = show ?? seen;
  const [prevVisible, setPrevVisible] = useState(visible);
  if (prevVisible !== visible) {
    setPrevVisible(visible);
    if (!visible) {
      setArmed(false);
    }
  }
  const isArmed = visible && armed;

  const measure = useCallback(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }
    const origin = root.getBoundingClientRect();
    const order = Array.from(root.querySelectorAll("[data-mark]"));
    const ordered = [...entries.current.values()].sort(
      (a, b) => order.indexOf(a.el) - order.indexOf(b.el),
    );
    const next: Stroke[] = [];
    let clock = 0;
    ordered.forEach((entry, index) => {
      const lines = Array.from(entry.el.getClientRects())
        .filter((r) => r.width > 1)
        .map((r) => ({
          left: r.left - origin.left,
          top: r.top - origin.top,
          right: r.right - origin.left,
          bottom: r.bottom - origin.top,
        }));
      if (lines.length === 0) {
        return;
      }
      const seed = hash(`${entry.el.textContent ?? ""}${index}`);
      const speed = entry.type === "highlight" ? HIGHLIGHT_SPEED : PEN_SPEED;
      const made = strokesFor(entry, lines, seed, index);
      made.forEach((stroke, i) => {
        const duration = Math.min(
          MAX_MS,
          Math.max(MIN_MS, stroke.length / speed),
        );
        next.push({ ...stroke, delay: clock, duration });
        clock += duration + (i < made.length - 1 ? LINE_GAP : 0);
      });
      clock += gap;
    });
    setStrokes(next);
  }, [gap]);
  useEffect(() => {
    measureRef.current = measure;
    const raf = requestAnimationFrame(() => measure());
    return () => cancelAnimationFrame(raf);
  }, [measure]);

  const registry = useMemo<Registry>(
    () => ({
      add: (id, entry) => {
        entries.current.set(id, entry);
        measureRef.current();
        return () => {
          entries.current.delete(id);
          measureRef.current();
        };
      },
    }),
    [],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === "undefined") {
      return;
    }
    let rmRaf = 0;
    if (typeof window.matchMedia === "function") {
      const query = window.matchMedia("(prefers-reduced-motion: reduce)");
      rmRaf = requestAnimationFrame(() => setReduced(query.matches));
    }

    let resize: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      resize = new ResizeObserver(() => measureRef.current());
      resize.observe(root);
    }

    if (typeof document !== "undefined" && Boolean(document.fonts)) {
      void document.fonts.ready.then(() => measureRef.current());
    }

    let view: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      view = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            setSeen(true);
            view?.disconnect();
          }
        },
        { threshold: 0.6 },
      );
      view.observe(root);
    } else {
      rmRaf = requestAnimationFrame(() => setSeen(true));
    }

    return () => {
      cancelAnimationFrame(rmRaf);
      resize?.disconnect();
      view?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!visible) {
      return;
    }
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setArmed(true));
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [visible]);

  const totalRef = useRef(0);
  const totalDuration = useMemo(
    () => strokes.reduce((end, s) => Math.max(end, s.delay + s.duration), 0),
    [strokes],
  );
  useEffect(() => {
    totalRef.current = totalDuration;
  }, [totalDuration]);
  const hasStrokes = strokes.length > 0;

  useEffect(() => {
    if (!(isArmed && hasStrokes)) {
      return;
    }
    const timer = window.setTimeout(
      () => onDrawnRef.current?.(),
      reduced ? 0 : totalRef.current,
    );
    return () => window.clearTimeout(timer);
  }, [isArmed, hasStrokes, reduced]);

  const layer = (under: boolean) => (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute top-0 left-0 overflow-visible",
        under ? "z-behind" : "z-decor",
      )}
      height="1"
      width="1"
    >
      {strokes
        .filter((s) => s.under === under)
        .map((s) => {
          const id = `${maskId}-${s.key}`;
          return (
            <g key={s.key}>
              <mask
                height={MASK_SPAN}
                id={id}
                maskUnits="userSpaceOnUse"
                width={MASK_SPAN}
                x={-MASK_SPAN / 2}
                y={-MASK_SPAN / 2}
              >
                <path
                  d={s.pen}
                  fill="none"
                  stroke="white"
                  strokeDasharray={s.length + 1}
                  strokeDashoffset={isArmed ? 0 : s.length + 1}
                  strokeLinecap={under ? "butt" : "round"}
                  strokeLinejoin="round"
                  strokeWidth={s.penWidth}
                  style={{
                    transition:
                      isArmed && !reduced
                        ? `stroke-dashoffset ${s.duration}ms ${PEN_EASE} ${s.delay}ms`
                        : "none",
                  }}
                />
              </mask>
              <path
                d={s.shape}
                fill={s.color}
                fillOpacity={s.alpha}
                mask={`url(#${id})`}
              />
            </g>
          );
        })}
    </svg>
  );

  return (
    <MarkerContext.Provider value={registry}>
      <Tag
        data-slot="marker-text"
        className={cn("relative isolate", className)}
        ref={(node: HTMLElement | null) => {
          rootRef.current = node;
          assignRef(ref, node);
        }}
      >
        {layer(true)}
        {children}
        {layer(false)}
      </Tag>
    </MarkerContext.Provider>
  );
}

export interface MarkerTextDemoProps {
  className?: string | undefined;
}

/**
 * Editorial specimen demonstrating all 5 Mark types (highlight, underline, circle, box, strike)
 * with an interactive replay control.
 */
export function MarkerTextDemo({ className }: MarkerTextDemoProps) {
  const [round, setRound] = useState(0);
  const [done, setDone] = useState(false);

  const replay = () => {
    setDone(false);
    setRound((r) => r + 1);
  };

  return (
    <div
      data-slot="marker-text-demo"
      className={cn("w-full max-w-xl px-2 py-4", className)}
    >
      <MarkerText
        className="text-foreground"
        key={round}
        onDrawn={() => setDone(true)}
        show={round === 0 ? undefined : true}
      >
        <Typography
          variant="h3"
          color="heading"
          className="leading-snug font-bold tracking-tight text-balance"
        >
          Architectures that keep up with{" "}
          <Mark type="highlight">how fast your agents reason</Mark>.
        </Typography>

        <Typography
          variant="paragraph"
          color="muted"
          className="mt-5 leading-relaxed"
        >
          Every state change persists{" "}
          <Mark type="underline" color="var(--secondary-ink)">
            the instant mutations commit
          </Mark>
          , semantic vector lookup completes in{" "}
          <Mark type="circle" color="var(--primary)">
            under 3 milliseconds
          </Mark>
          , and telemetry lives in an{" "}
          <Mark type="box" color="var(--emerald)">
            immutable append ledger
          </Mark>{" "}
          you control. Zero external proxies, no{" "}
          <Mark type="strike" color="var(--destructive)">
            centralized vendor lock-in
          </Mark>
          .
        </Typography>
      </MarkerText>

      <Button
        variant="outline"
        size="xs"
        className={cn(
          "mt-6 font-mono transition-opacity duration-150",
          done ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        disabled={!done}
        leftIcon={<RotateCcw aria-hidden="true" className="size-3" />}
        onClick={replay}
        type="button"
      >
        Replay strokes
      </Button>
    </div>
  );
}
