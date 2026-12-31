"use client";

import {
  type KeyboardEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  signatureCanvasVariants,
  signaturePadVariants,
} from "./signature-pad.variants";
import type { SignaturePadProps, SignatureStroke } from "./types";

const STEP = 1 / 240;
const TIP_STIFFNESS = 2600;
const TIP_DAMPING = 78;
const MAX_WIDTH = 3.6;
const MIN_WIDTH = 1.1;
const SPEED_FOR_MIN = 1800;
const WIDTH_EASE = 0.08;
const MIN_GAP = 0.6;
const TAPER = 7;
const CLEAR_MS = 420;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function taperedWidth(stroke: SignatureStroke, i: number, open: boolean) {
  const point = stroke[i];
  if (!point) return MIN_WIDTH;
  const n = stroke.length;
  const start = Math.min(1, (i + 1) / TAPER);
  const end = open ? 1 : Math.min(1, (n - i) / TAPER);
  return point.w * (0.35 + 0.65 * Math.min(start, end));
}

function quad(ctx: CanvasRenderingContext2D, pts: readonly number[]) {
  let area = 0;
  for (let k = 0; k < 8; k += 2) {
    const j = (k + 2) % 8;
    const px = pts[k] ?? 0;
    const py = pts[k + 1] ?? 0;
    const qx = pts[j] ?? 0;
    const qy = pts[j + 1] ?? 0;
    area += px * qy - qx * py;
  }
  const order: readonly [number, number, number, number] =
    area >= 0 ? [0, 2, 4, 6] : [6, 4, 2, 0];
  ctx.moveTo(pts[order[0]] ?? 0, pts[order[0] + 1] ?? 0);
  for (let k = 1; k < 4; k++) {
    const idx = order[k] ?? 0;
    ctx.lineTo(pts[idx] ?? 0, pts[idx + 1] ?? 0);
  }
  ctx.closePath();
}

function paint(
  ctx: CanvasRenderingContext2D,
  stroke: SignatureStroke,
  from: number,
  to: number,
  open: boolean,
) {
  ctx.beginPath();
  for (let i = Math.max(from, 0); i < to; i++) {
    const p = stroke[i];
    if (!p) continue;
    const w =
      stroke.length === 1 && !open ? p.w * 0.8 : taperedWidth(stroke, i, open);
    if (i > 0) {
      const q = stroke[i - 1];
      if (q) {
        const qw = taperedWidth(stroke, i - 1, open);
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        quad(ctx, [
          q.x + (nx * qw) / 2,
          q.y + (ny * qw) / 2,
          p.x + (nx * w) / 2,
          p.y + (ny * w) / 2,
          p.x - (nx * w) / 2,
          p.y - (ny * w) / 2,
          q.x - (nx * qw) / 2,
          q.y - (ny * qw) / 2,
        ]);
      }
    }
    ctx.moveTo(p.x + w / 2, p.y);
    ctx.arc(p.x, p.y, w / 2, 0, Math.PI * 2);
  }
  ctx.fill();
}

function toSvg(
  strokes: SignatureStroke[],
  width: number,
  height: number,
  ink: string,
) {
  const paths = strokes
    .map((stroke) => {
      if (stroke.length === 0) return "";
      if (stroke.length === 1) {
        const p = stroke[0];
        if (!p) return "";
        return (
          '<circle cx="' +
          p.x.toFixed(1) +
          '" cy="' +
          p.y.toFixed(1) +
          '" r="' +
          (p.w * 0.4).toFixed(2) +
          '"/>'
        );
      }
      const left: string[] = [];
      const right: string[] = [];
      for (let i = 0; i < stroke.length; i++) {
        const p = stroke[i];
        const q = stroke[Math.max(i - 1, 0)];
        const r = stroke[Math.min(i + 1, stroke.length - 1)];
        if (!p || !q || !r) continue;
        const dx = r.x - q.x;
        const dy = r.y - q.y;
        const len = Math.hypot(dx, dy) || 1;
        const w = taperedWidth(stroke, i, false) / 2;
        left.push(
          `${(p.x - (dy / len) * w).toFixed(1)} ${(p.y + (dx / len) * w).toFixed(1)}`,
        );
        right.push(
          `${(p.x + (dy / len) * w).toFixed(1)} ${(p.y - (dx / len) * w).toFixed(1)}`,
        );
      }
      return (
        '<path d="M' + left.join("L") + "L" + right.reverse().join("L") + 'Z"/>'
      );
    })
    .join("");
  const vw = Math.max(1, Math.round(width));
  const vh = Math.max(1, Math.round(height));
  const safeInk = ink
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("'", "&#39;");
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
    vw +
    " " +
    vh +
    '" fill="' +
    safeInk +
    '">' +
    paths +
    "</svg>"
  );
}

/**
 * Spring-damped signature capture pad with velocity-sensitive stroke width,
 * smooth tapering, undo/clear actions, and standalone SVG export.
 */
export function SignaturePad({
  ref,
  id,
  value,
  onChange,
  label = "Signature",
  placeholder = "Sign here",
  emptyStatusText = "Draw your signature",
  signedStatusText = "Signed",
  undoLabel = "Undo",
  clearLabel = "Clear",
  showGuideLine = true,
  showFooter = true,
  ink = "ballpoint",
  inkColor,
  variant = "default",
  size = "md",
  radius = "default",
  disabled = false,
  readOnly = false,
  isError = false,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  className,
  onKeyDown,
  ...props
}: SignaturePadProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [count, setCount] = useState(0);
  const [drawing, setDrawing] = useState(false);
  const [clearing, setClearing] = useState(false);

  const hasError = isError || ariaInvalid === true || ariaInvalid === "true";
  const isLocked = Boolean(disabled || readOnly);

  const sim = useRef({
    strokes: [] as SignatureStroke[],
    painted: 0,
    held: false,
    pressure: 0.5,
    usesPressure: false,
    targetX: 0,
    targetY: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    width: MAX_WIDTH,
    raf: 0,
    last: 0,
    carry: 0,
    reduceMotion: false,
    clearing: false,
    size: { width: 0, height: 0 },
    ink: "currentColor",
  });

  const latest = useRef({ onChange });
  useEffect(() => {
    latest.current = { onChange };
  }, [onChange]);
  const lastEmittedRef = useRef<string | null | undefined>(undefined);
  const tickRef = useRef<(now: number) => void>(() => {});

  const resolveInk = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") {
      return "currentColor";
    }
    return window.getComputedStyle(canvas).color || "currentColor";
  }, []);

  const context = useCallback(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) {
      const resolved = resolveInk();
      sim.current.ink = resolved;
      ctx.fillStyle = resolved;
    }
    return ctx ?? null;
  }, [resolveInk]);

  const redraw = useCallback(
    (fraction = 1) => {
      const ctx = context();
      const s = sim.current;
      if (!ctx) return;
      ctx.clearRect(0, 0, s.size.width, s.size.height);
      const total = s.strokes.reduce((sum, st) => sum + st.length, 0);
      let budget = Math.round(total * fraction);
      for (let k = 0; k < s.strokes.length && budget > 0; k++) {
        const stroke = s.strokes[k];
        if (!stroke) continue;
        const open = s.held && k === s.strokes.length - 1;
        paint(ctx, stroke, 0, Math.min(stroke.length, budget), open);
        budget -= stroke.length;
      }
    },
    [context],
  );

  const emit = useCallback(() => {
    const s = sim.current;
    setCount(s.strokes.length);
    const inkFill = resolveInk();
    s.ink = inkFill;
    const nextSvg = s.strokes.length
      ? toSvg(s.strokes, s.size.width, s.size.height, inkFill)
      : null;
    lastEmittedRef.current = nextSvg;
    latest.current.onChange?.(nextSvg);
  }, [resolveInk]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!(wrap && canvas)) return;

    const s = sim.current;
    const fitCanvas = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      s.size = { width: rect.width, height: rect.height };
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw();
    };
    fitCanvas();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(fitCanvas)
        : null;
    resizeObserver?.observe(wrap);

    const query =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    s.reduceMotion = Boolean(query?.matches);
    const onMotion = () => {
      s.reduceMotion = Boolean(query?.matches);
    };
    query?.addEventListener("change", onMotion);

    const themeObserver = new MutationObserver(() => {
      const nextInk = resolveInk();
      if (nextInk !== s.ink) {
        s.ink = nextInk;
        redraw();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });

    return () => {
      resizeObserver?.disconnect();
      themeObserver.disconnect();
      query?.removeEventListener("change", onMotion);
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, [redraw, resolveInk]);

  useEffect(() => {
    redraw();
  }, [ink, inkColor, redraw]);

  useEffect(() => {
    const s = sim.current;
    if (
      value !== undefined &&
      (value === null || value === "") &&
      lastEmittedRef.current !== value &&
      s.strokes.length > 0 &&
      !s.held &&
      !s.clearing
    ) {
      s.strokes = [];
      s.painted = 0;
      lastEmittedRef.current = value;
      setCount(0);
      redraw();
    }
  }, [value, redraw]);

  const stepPen = useCallback(() => {
    const s = sim.current;
    const ax = (s.targetX - s.x) * TIP_STIFFNESS - s.vx * TIP_DAMPING;
    const ay = (s.targetY - s.y) * TIP_STIFFNESS - s.vy * TIP_DAMPING;
    s.vx += ax * STEP;
    s.vy += ay * STEP;
    s.x += s.vx * STEP;
    s.y += s.vy * STEP;
    const speed = Math.hypot(s.vx, s.vy);
    const pressure = s.usesPressure ? 0.45 + s.pressure * 0.9 : 1;
    const goal =
      (MAX_WIDTH -
        (MAX_WIDTH - MIN_WIDTH) * clamp(speed / SPEED_FOR_MIN, 0, 1)) *
      pressure;
    s.width += (goal - s.width) * WIDTH_EASE;
    const stroke = s.strokes[s.strokes.length - 1];
    const prev = stroke ? stroke[stroke.length - 1] : undefined;
    if (stroke && prev && Math.hypot(s.x - prev.x, s.y - prev.y) >= MIN_GAP) {
      stroke.push({ x: s.x, y: s.y, w: s.width });
    }
    return speed;
  }, []);

  const stopSettling = useCallback(() => {
    const s = sim.current;
    if (!s.raf) return false;
    cancelAnimationFrame(s.raf);
    s.raf = 0;
    s.last = 0;
    s.carry = 0;
    return true;
  }, []);

  const tick = useCallback(
    (now: number) => {
      const s = sim.current;
      s.raf = 0;
      const elapsed = s.last ? Math.min((now - s.last) / 1000, 0.05) : STEP;
      s.last = now;
      s.carry += elapsed;
      let speed = 0;
      while (s.carry >= STEP) {
        speed = stepPen();
        s.carry -= STEP;
      }
      const ctx = context();
      const stroke = s.strokes[s.strokes.length - 1];
      if (ctx && stroke) {
        paint(ctx, stroke, s.painted - 1, stroke.length, true);
        s.painted = stroke.length;
      }
      const caughtUp =
        Math.hypot(s.targetX - s.x, s.targetY - s.y) < 0.3 && speed < 5;
      if (s.held || !caughtUp) {
        s.raf = requestAnimationFrame((t) => tickRef.current(t));
        return;
      }
      s.last = 0;
      redraw();
      emit();
    },
    [context, emit, redraw, stepPen],
  );

  useEffect(() => {
    tickRef.current = tick;
  }, [tick]);

  const localPoint = (event: PointerEvent<HTMLCanvasElement>) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    return rect
      ? { x: event.clientX - rect.left, y: event.clientY - rect.top }
      : { x: 0, y: 0 };
  };

  const handlePointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    const s = sim.current;
    if (
      isLocked ||
      clearing ||
      (event.pointerType === "mouse" && event.button !== 0)
    ) {
      return;
    }
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    if (stopSettling()) {
      emit();
    }
    const p = localPoint(event);
    s.held = true;
    s.usesPressure = event.pointerType === "pen";
    s.pressure = event.pressure || 0.5;
    s.x = p.x;
    s.y = p.y;
    s.targetX = p.x;
    s.targetY = p.y;
    s.vx = 0;
    s.vy = 0;
    s.width = MAX_WIDTH;
    s.strokes.push([{ x: p.x, y: p.y, w: MAX_WIDTH }]);
    s.painted = 0;
    redraw();
    setDrawing(true);
    s.raf = requestAnimationFrame(tick);
  };

  const handlePointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    const s = sim.current;
    if (!s.held) return;
    const p = localPoint(event);
    s.targetX = p.x;
    s.targetY = p.y;
    if (s.usesPressure) {
      s.pressure = event.pressure;
    }
    if (s.reduceMotion) {
      s.x = p.x;
      s.y = p.y;
      s.vx = 0;
      s.vy = 0;
    }
  };

  const handlePointerUp = () => {
    const s = sim.current;
    if (!s.held) return;
    s.held = false;
    setDrawing(false);
    if (!s.raf) {
      s.raf = requestAnimationFrame(tick);
    }
  };

  const undo = useCallback(() => {
    const s = sim.current;
    if (isLocked || s.held || s.clearing || !s.strokes.length) return;
    stopSettling();
    s.strokes.pop();
    redraw();
    emit();
  }, [emit, isLocked, redraw, stopSettling]);

  const clear = useCallback(() => {
    const s = sim.current;
    if (isLocked || s.held || s.clearing || !s.strokes.length) return;
    stopSettling();
    const done = () => {
      s.strokes = [];
      s.clearing = false;
      redraw();
      setClearing(false);
      emit();
    };
    if (s.reduceMotion) {
      done();
      return;
    }
    s.clearing = true;
    setClearing(true);
    const start = performance.now();
    const frame = (now: number) => {
      const t = clamp((now - start) / CLEAR_MS, 0, 1);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
      redraw(1 - eased);
      if (t < 1) {
        s.raf = requestAnimationFrame(frame);
      } else {
        s.raf = 0;
        done();
      }
    };
    s.raf = requestAnimationFrame(frame);
  }, [emit, isLocked, redraw, stopSettling]);

  const handleKeyDown = (event: KeyboardEvent<HTMLCanvasElement>) => {
    onKeyDown?.(event as unknown as KeyboardEvent<HTMLDivElement>);
    if (event.defaultPrevented || isLocked) return;
    if (event.key.toLowerCase() === "z" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      undo();
    } else if (event.key === "Backspace" || event.key === "Delete") {
      event.preventDefault();
      clear();
    }
  };

  const empty = count === 0 && !drawing;
  const strokeAriaSummary = count
    ? ", " + count + (count === 1 ? " stroke" : " strokes")
    : ", empty";

  return (
    <div
      ref={ref}
      id={id}
      data-slot="signature-pad"
      data-state={empty ? "empty" : "signed"}
      data-drawing={drawing ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      data-readonly={readOnly ? "true" : undefined}
      data-invalid={hasError ? "true" : undefined}
      className={cn(
        signaturePadVariants({ variant, radius }),
        hasError && "border-destructive focus-within:border-destructive",
        className,
      )}
      {...props}
    >
      <div
        ref={wrapRef}
        data-slot="signature-pad-stage"
        className={cn(signatureCanvasVariants({ size }))}
      >
        {showGuideLine ? (
          <div
            aria-hidden="true"
            data-slot="signature-pad-guide"
            className="border-line pointer-events-none absolute inset-x-6 bottom-12 flex items-end gap-2 border-b pb-1.5"
          >
            <Typography<"span">
              as="span"
              variant="unstyled"
              className="text-foreground-subtle text-lg leading-none select-none"
            >
              ×
            </Typography>
            <Typography<"span">
              as="span"
              variant="subtext"
              className={cn(
                "text-foreground-subtle transition-all duration-200 ease-out select-none",
                empty ? "opacity-100 blur-none" : "opacity-0 blur-xs",
              )}
            >
              {placeholder}
            </Typography>
          </div>
        ) : null}

        <canvas
          ref={canvasRef}
          data-slot="signature-pad-canvas"
          aria-label={
            label +
            strokeAriaSummary +
            (disabled
              ? ", disabled"
              : readOnly
                ? ", read-only"
                : hasError
                  ? ", invalid"
                  : "")
          }
          aria-describedby={ariaDescribedBy}
          role="img"
          tabIndex={disabled ? -1 : 0}
          style={inkColor ? { color: inkColor } : undefined}
          onKeyDown={handleKeyDown}
          onLostPointerCapture={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className={cn(
            signatureCanvasVariants({ ink }),
            "focus-visible:outline-halo absolute inset-0 h-full w-full touch-none focus-visible:outline-2 focus-visible:-outline-offset-2",
            isLocked ? "cursor-not-allowed" : "cursor-crosshair",
          )}
        />
      </div>

      {showFooter ? (
        <div
          data-slot="signature-pad-footer"
          className="border-line flex items-center justify-between gap-3 border-t px-4 py-2"
        >
          <Typography<"p">
            as="p"
            variant="subtext"
            aria-live="polite"
            className={cn(
              "truncate",
              hasError ? "text-destructive-ink" : "text-foreground-muted",
            )}
          >
            {count ? signedStatusText : emptyStatusText}
          </Typography>

          <div className="flex shrink-0 items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="xs"
              disabled={isLocked || !count || clearing}
              onClick={undo}
            >
              {undoLabel}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              disabled={isLocked || !count || clearing}
              onClick={clear}
            >
              {clearLabel}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
