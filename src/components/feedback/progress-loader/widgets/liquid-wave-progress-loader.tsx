"use client";

import type * as React from "react";
import { useCallback, useEffect, useId, useRef } from "react";
import { useMotionValue } from "motion/react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type { ProgressGaugeSize, ProgressLoaderTint } from "../types";
import { BlurProgressCount } from "../_shared/blur-count";
import { TINT_COLOR_MAP } from "../_shared/tint-colors";
import { usePrefersReducedMotion } from "../../../_shared/use-prefers-reduced-motion";

export type LiquidWaveProgressLoaderVariant = "liquid-glass" | "default";

export type LiquidWaveProgressLoaderShape = "circle" | "rounded";

export interface LiquidWaveProgressLoaderProps extends Omit<
  React.ComponentProps<"div">,
  "color"
> {
  /** Progress percentage from 0 to 100. @defaultValue 0 */
  value?: number | undefined;
  /** Dimensional scale preset. @defaultValue "md" */
  size?: ProgressGaugeSize | undefined;
  /** Semantic or categorical color tint role. @defaultValue "primary" */
  tint?: ProgressLoaderTint | undefined;
  /** Optical glass lens rim or direct crisp vector. @defaultValue "liquid-glass" */
  variant?: LiquidWaveProgressLoaderVariant | undefined;
  /** Vessel geometry. @defaultValue "circle" */
  shape?: LiquidWaveProgressLoaderShape | undefined;
  /** Optional CSS variable override for wave color (e.g. `var(--teal)`). */
  waveColor?: string | undefined;
  /** Whether to render the centered rolling numeric readout. @defaultValue true */
  showValue?: boolean | undefined;
  /** Unit suffix appended to the numeric readout. @defaultValue "%" */
  unit?: string | undefined;
  /** Optional label displayed beneath the numeric readout and used as aria-label. */
  label?: string | undefined;
  /** Optional formatter for the displayed integer value. */
  formatValue?: ((value: number) => string) | undefined;
  /** Enable subtle rising bubbles while level increases. @defaultValue true */
  showBubbles?: boolean | undefined;
}

const VIEW_SIZE = 200;
const LEFT = 12;
const RIGHT = 188;
const TOP = 12;
const BOTTOM = 188;
const CX = VIEW_SIZE / 2;
const CY = VIEW_SIZE / 2;
const ORB_RADIUS = 88;
const EMPTY_Y = BOTTOM + 6;
const FULL_Y = TOP - 6;

const WAVE_PERIOD = 180;
const BEZIER_HANDLE = 37.8;
const LEVEL_RATE = 3.2;
const MAX_BUBBLES = 10;

interface Bubble {
  phase: number;
  r: number;
  speed: number;
  x: number;
  y: number;
}

const SIZE_CONFIG: Record<
  ProgressGaugeSize,
  {
    box: string;
    labelText: string;
    unitText: string;
    valueText: string;
  }
> = {
  sm: {
    box: "size-24",
    labelText: "text-xs",
    unitText: "text-xs",
    valueText: "text-sm",
  },
  md: {
    box: "size-32",
    labelText: "text-xs",
    unitText: "text-xs",
    valueText: "text-xl",
  },
  lg: {
    box: "size-40",
    labelText: "text-xs",
    unitText: "text-sm",
    valueText: "text-2xl",
  },
  xl: {
    box: "size-48",
    labelText: "text-xs",
    unitText: "text-base",
    valueText: "text-3xl",
  },
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function f(n: number) {
  return n.toFixed(2);
}

function n4(n: number) {
  return n.toFixed(4);
}

function levelToY(level: number) {
  return EMPTY_Y - level * (EMPTY_Y - FULL_Y);
}

function buildBezierCrest(amp: number) {
  const a = amp;
  const h = BEZIER_HANDLE;
  return (
    `M 0 ${f(-a)} ` +
    `C ${f(h)} ${f(-a)}, ${f(90 - h)} ${f(a)}, 90 ${f(a)} ` +
    `C ${f(90 + h)} ${f(a)}, ${f(180 - h)} ${f(-a)}, 180 ${f(-a)} ` +
    `C ${f(180 + h)} ${f(-a)}, ${f(270 - h)} ${f(a)}, 270 ${f(a)} ` +
    `C ${f(270 + h)} ${f(a)}, ${f(360 - h)} ${f(-a)}, 360 ${f(-a)}`
  );
}

function buildBezierBody(amp: number) {
  return `${buildBezierCrest(amp)} L 360 220 L 0 220 Z`;
}

function buildNormalizedWaveBody(frontX: number, levelY: number, amp: number) {
  const ox = frontX / VIEW_SIZE;
  const oy = levelY / VIEW_SIZE;
  const na = amp / VIEW_SIZE;
  const nh = BEZIER_HANDLE / VIEW_SIZE;
  const half = 90 / VIEW_SIZE;

  let d = `M ${n4(ox)} ${n4(oy - na)}`;
  for (let p = 0; p < 3; p++) {
    const startX = ox + p * (half * 2);
    const midX = startX + half;
    const endX = startX + half * 2;
    d +=
      ` C ${n4(startX + nh)} ${n4(oy - na)}, ${n4(midX - nh)} ${n4(oy + na)}, ${n4(midX)} ${n4(oy + na)}` +
      ` C ${n4(midX + nh)} ${n4(oy + na)}, ${n4(endX - nh)} ${n4(oy - na)}, ${n4(endX)} ${n4(oy - na)}`;
  }
  d += ` L ${n4(ox + half * 6)} 1.25 L ${n4(ox)} 1.25 Z`;
  return d;
}

/**
 * Liquid wave progress vessel widget featuring seamless dual out-of-phase cubic
 * Bezier fluid layers, exponential level easing, rising bubbles, direct
 * wave-clipped adaptive text, and a pure-vector optical glass lens dome
 * (`variant="liquid-glass"`) with zero WebGL context limits or white washout.
 */
export function LiquidWaveProgressLoader({
  ref,
  value = 0,
  size = "md",
  tint = "primary",
  variant = "liquid-glass",
  shape = "circle",
  waveColor,
  showValue = true,
  unit = "%",
  label,
  formatValue,
  showBubbles = true,
  className,
  children,
  ...props
}: LiquidWaveProgressLoaderProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const clampedValue = Number.isFinite(value)
    ? Math.min(100, Math.max(0, Math.round(value)))
    : 0;
  const targetFraction = clampedValue / 100;
  const isDone = clampedValue >= 100;

  const clipId = useId();
  const config = SIZE_CONFIG[size] ?? SIZE_CONFIG.md;
  const activeTint =
    TINT_COLOR_MAP[tint ?? "primary"] ?? TINT_COLOR_MAP.primary;
  const resolvedColor = waveColor ?? activeTint.colorVar;

  const levelPercentMV = useMotionValue(clampedValue);

  const hostRef = useRef<HTMLDivElement | null>(null);
  const backGroupRef = useRef<SVGGElement>(null);
  const backPathRef = useRef<SVGPathElement>(null);
  const frontGroupRef = useRef<SVGGElement>(null);
  const frontPathRef = useRef<SVGPathElement>(null);
  const lipPathRef = useRef<SVGPathElement>(null);
  const textClipPathRef = useRef<SVGPathElement>(null);
  const bubblesRef = useRef<(SVGCircleElement | null)[]>([]);

  const sim = useRef({
    backPhase: 0.35,
    bubbles: [] as Bubble[],
    frontPhase: 0,
    last: 0,
    level: targetFraction,
    raf: 0,
    reduceMotion: shouldReduceMotion,
    seed: 11,
    showBubbles,
    target: targetFraction,
  });

  const random = useCallback(() => {
    const s = sim.current;
    s.seed = (s.seed * 16_807) % 2_147_483_647;
    return s.seed / 2_147_483_647;
  }, []);

  const draw = useCallback((levelVel = 0) => {
    const s = sim.current;
    const y = levelToY(s.level);
    const envelope = Math.sin(clamp(s.level, 0, 1) * Math.PI);
    const amp = s.reduceMotion
      ? 0
      : envelope * (4.6 + Math.min(2.8, Math.abs(levelVel) * 5));

    const backX = -((s.backPhase % 1) * WAVE_PERIOD);
    const frontX = -((s.frontPhase % 1) * WAVE_PERIOD);

    backGroupRef.current?.setAttribute(
      "transform",
      `translate(${f(backX)}, ${f(y - 2.5)})`,
    );
    backPathRef.current?.setAttribute("d", buildBezierBody(amp * 0.85));

    frontGroupRef.current?.setAttribute(
      "transform",
      `translate(${f(frontX)}, ${f(y)})`,
    );
    frontPathRef.current?.setAttribute("d", buildBezierBody(amp));

    textClipPathRef.current?.setAttribute(
      "d",
      buildNormalizedWaveBody(frontX, y, amp),
    );

    if (lipPathRef.current) {
      lipPathRef.current.setAttribute("d", buildBezierCrest(amp));
      lipPathRef.current.style.opacity =
        s.level > 0.02 && s.level < 0.985 ? "1" : "0";
    }

    for (let i = 0; i < MAX_BUBBLES; i++) {
      const el = bubblesRef.current[i];
      const b = s.bubbles[i];
      if (!el) continue;
      if (b && s.showBubbles && !s.reduceMotion) {
        const wobble = Math.sin(b.phase) * 1.6;
        el.setAttribute("cx", f(b.x + wobble));
        el.setAttribute("cy", f(b.y));
        el.setAttribute("r", f(b.r));
        const dist = Math.max(0, b.y - y);
        const alpha = clamp(dist / 26, 0, 1);
        el.style.opacity = alpha.toFixed(2);
      } else {
        el.style.opacity = "0";
      }
    }
  }, []);

  const tickRef = useRef<(now: number) => void>(() => {});

  const tick = useCallback(
    (now: number) => {
      const s = sim.current;
      s.raf = 0;
      const dt = s.last ? Math.min((now - s.last) / 1000, 0.05) : 1 / 60;
      s.last = now;

      const prevLevel = s.level;
      const alpha = 1 - Math.exp(-LEVEL_RATE * dt);
      s.level += (s.target - s.level) * alpha;
      const levelVel = (s.level - prevLevel) / Math.max(dt, 1e-4);

      levelPercentMV.set(s.level * 100);

      s.frontPhase = (s.frontPhase + dt * 0.34) % 1;
      s.backPhase = (s.backPhase - dt * 0.21 + 1) % 1;

      if (
        s.showBubbles &&
        levelVel > 0.04 &&
        s.bubbles.length < MAX_BUBBLES &&
        random() < Math.min(0.18, levelVel * 0.25)
      ) {
        s.bubbles.push({
          phase: random() * Math.PI * 2,
          r: 1.2 + random() * 1.8,
          speed: 34 + random() * 34,
          x: CX - 44 + random() * 88,
          y: BOTTOM - 4,
        });
      }

      const meniscusY = levelToY(s.level);
      for (let i = s.bubbles.length - 1; i >= 0; i--) {
        const b = s.bubbles[i];
        if (!b) continue;
        b.y -= b.speed * dt;
        b.phase += dt * 7;
        if (b.y <= meniscusY + 2) {
          s.bubbles.splice(i, 1);
        }
      }

      draw(levelVel);

      const activeWave = s.level > 0.01 && s.level < 0.99;
      const settled =
        !activeWave &&
        Math.abs(s.target - s.level) < 0.0005 &&
        s.bubbles.length === 0;

      if (settled) {
        s.level = s.target;
        s.last = 0;
        levelPercentMV.set(s.level * 100);
        draw(0);
        return;
      }

      s.raf = requestAnimationFrame((nextNow) => tickRef.current(nextNow));
    },
    [draw, levelPercentMV, random],
  );

  useEffect(() => {
    tickRef.current = tick;
  }, [tick]);

  const wake = useCallback(() => {
    const s = sim.current;
    if (s.reduceMotion) {
      if (s.raf) {
        cancelAnimationFrame(s.raf);
        s.raf = 0;
      }
      s.level = s.target;
      s.bubbles.length = 0;
      levelPercentMV.set(s.level * 100);
      draw(0);
      return;
    }
    if (!s.raf && typeof requestAnimationFrame === "function") {
      s.raf = requestAnimationFrame((nextNow) => tickRef.current(nextNow));
    }
  }, [draw, levelPercentMV]);

  useEffect(() => {
    sim.current.showBubbles = showBubbles;
    if (!showBubbles) {
      draw(0);
    }
  }, [draw, showBubbles]);

  useEffect(() => {
    const s = sim.current;
    s.reduceMotion = shouldReduceMotion;

    const hasMatchMedia =
      typeof window !== "undefined" && typeof window.matchMedia === "function";
    const query = hasMatchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

    if (query) {
      s.reduceMotion = query.matches || shouldReduceMotion;
    }

    const onChange = () => {
      s.reduceMotion = query?.matches ?? shouldReduceMotion;
      wake();
    };
    query?.addEventListener("change", onChange);

    let isVisible = true;

    const onVisibility = () => {
      const hidden = typeof document !== "undefined" && document.hidden;
      if ((hidden || !isVisible) && s.raf) {
        cancelAnimationFrame(s.raf);
        s.raf = 0;
        s.last = 0;
      } else if (!hidden && isVisible) {
        wake();
      }
    };
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", onVisibility);
    }

    const io =
      typeof IntersectionObserver !== "undefined" && hostRef.current
        ? new IntersectionObserver(([entry]) => {
            isVisible = Boolean(entry?.isIntersecting);
            onVisibility();
          })
        : null;
    if (io && hostRef.current) io.observe(hostRef.current);

    wake();

    return () => {
      query?.removeEventListener("change", onChange);
      io?.disconnect();
      if (typeof document !== "undefined") {
        document.removeEventListener("visibilitychange", onVisibility);
      }
      if (s.raf) {
        cancelAnimationFrame(s.raf);
        s.raf = 0;
      }
    };
  }, [shouldReduceMotion, wake]);

  useEffect(() => {
    const s = sim.current;
    if (Math.abs(targetFraction - s.target) > 1e-6) {
      s.target = targetFraction;
      wake();
    }
  }, [targetFraction, wake]);

  const initialY = levelToY(targetFraction);
  const initialAmp = shouldReduceMotion
    ? 0
    : Math.sin(clamp(targetFraction, 0, 1) * Math.PI) * 4.6;
  const initialBackBody = buildBezierBody(initialAmp * 0.85);
  const initialFrontBody = buildBezierBody(initialAmp);
  const initialLip = buildBezierCrest(initialAmp);
  const initialTextClip = buildNormalizedWaveBody(0, initialY, initialAmp);

  return (
    <div
      ref={(node) => {
        hostRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      data-slot="liquid-wave-progress-loader"
      data-variant={variant}
      data-shape={shape}
      data-tint={tint}
      data-size={size}
      data-complete={isDone ? "true" : undefined}
      data-reduced-motion={shouldReduceMotion ? "true" : undefined}
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? "Liquid progress"}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center font-sans select-none",
        config.box,
        className,
      )}
      {...props}
    >
      {/* Hidden SVG ClipPath synchronized with live Bezier wave for adaptive direct text */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute size-0 overflow-hidden"
        width="0"
        height="0"
      >
        <defs>
          <clipPath
            id={`${clipId}-text-clip`}
            clipPathUnits="objectBoundingBox"
          >
            <path ref={textClipPathRef} d={initialTextClip} />
          </clipPath>
        </defs>
      </svg>

      {/* Main Liquid Vessel SVG */}
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`}
        className="size-full overflow-visible"
      >
        <defs>
          <clipPath id={`${clipId}-vessel`}>
            {shape === "circle" ? (
              <circle cx={CX} cy={CY} r={ORB_RADIUS} />
            ) : (
              <rect
                x={LEFT}
                y={TOP}
                width={RIGHT - LEFT}
                height={BOTTOM - TOP}
                rx={36}
              />
            )}
          </clipPath>
          {/* Crisp radial rim sheen — transparent core so wave stays rich & saturated */}
          <radialGradient id={`${clipId}-lens-rim`} cx="50%" cy="50%" r="50%">
            <stop offset="68%" stopColor={resolvedColor} stopOpacity="0" />
            <stop offset="92%" stopColor={resolvedColor} stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--card)" stopOpacity="0.28" />
          </radialGradient>
        </defs>

        {/* Glass Vessel Backdrop Well */}
        {shape === "circle" ? (
          <circle cx={CX} cy={CY} r={ORB_RADIUS} className="fill-inset" />
        ) : (
          <rect
            x={LEFT}
            y={TOP}
            width={RIGHT - LEFT}
            height={BOTTOM - TOP}
            rx={36}
            className="fill-inset"
          />
        )}

        <g clipPath={`url(#${clipId}-vessel)`}>
          {/* Out-of-Phase Background Wave */}
          <g
            ref={backGroupRef}
            transform={`translate(${f(-(0.35 * WAVE_PERIOD))}, ${f(initialY - 2.5)})`}
          >
            <path
              ref={backPathRef}
              d={initialBackBody}
              style={{ fill: resolvedColor, opacity: 0.34 }}
            />
          </g>

          {/* Subtle Rising Bubbles */}
          {Array.from({ length: MAX_BUBBLES }, (_, i) => (
            <circle
              key={i}
              ref={(el) => {
                bubblesRef.current[i] = el;
              }}
              cx={CX}
              cy={BOTTOM}
              r={1.5}
              strokeWidth={0.8}
              className="fill-card stroke-line"
              style={{ opacity: 0 }}
            />
          ))}

          {/* Foreground Liquid Wave & Meniscus Lip */}
          <g ref={frontGroupRef} transform={`translate(0, ${f(initialY)})`}>
            <path
              ref={frontPathRef}
              d={initialFrontBody}
              style={{ fill: resolvedColor }}
            />
            <path
              ref={lipPathRef}
              d={initialLip}
              className="fill-none"
              stroke="var(--card)"
              strokeOpacity="0.45"
              strokeWidth={2}
              strokeLinecap="round"
              style={{
                opacity:
                  targetFraction > 0.02 && targetFraction < 0.985 ? 1 : 0,
              }}
            />
          </g>

          {/* Optical Glass Lens Bevel Rim (transparent center — zero white washout) */}
          {variant === "liquid-glass" &&
            (shape === "circle" ? (
              <circle
                cx={CX}
                cy={CY}
                r={ORB_RADIUS}
                fill={`url(#${clipId}-lens-rim)`}
              />
            ) : (
              <rect
                x={LEFT}
                y={TOP}
                width={RIGHT - LEFT}
                height={BOTTOM - TOP}
                rx={36}
                fill={`url(#${clipId}-lens-rim)`}
              />
            ))}
        </g>

        {/* Vessel Rim, Fresnel Bevel & Specular Glint */}
        {shape === "circle" ? (
          <>
            <circle
              cx={CX}
              cy={CY}
              r={ORB_RADIUS}
              className="stroke-control fill-none"
              strokeWidth={2}
            />
            {variant === "liquid-glass" ? (
              <>
                <circle
                  cx={CX}
                  cy={CY}
                  r={ORB_RADIUS - 3}
                  className="fill-none"
                  stroke="var(--card)"
                  strokeOpacity="0.32"
                  strokeWidth={2.5}
                />
                <path
                  d="M 40 68 A 66 66 0 0 1 86 28"
                  className="fill-none"
                  stroke="var(--card)"
                  strokeOpacity="0.65"
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                <path
                  d="M 156 132 A 66 66 0 0 1 118 168"
                  className="fill-none"
                  stroke="var(--card)"
                  strokeOpacity="0.3"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                />
              </>
            ) : (
              <path
                d="M 44 64 A 68 68 0 0 1 82 32"
                className="stroke-line fill-none"
                strokeWidth={3}
                strokeLinecap="round"
              />
            )}
          </>
        ) : (
          <>
            <rect
              x={LEFT}
              y={TOP}
              width={RIGHT - LEFT}
              height={BOTTOM - TOP}
              rx={36}
              className="stroke-control fill-none"
              strokeWidth={2}
            />
            {variant === "liquid-glass" ? (
              <>
                <rect
                  x={LEFT + 3}
                  y={TOP + 3}
                  width={RIGHT - LEFT - 6}
                  height={BOTTOM - TOP - 6}
                  rx={33}
                  className="fill-none"
                  stroke="var(--card)"
                  strokeOpacity="0.3"
                  strokeWidth={2.5}
                />
                <line
                  x1={LEFT + 13}
                  y1={TOP + 34}
                  x2={LEFT + 13}
                  y2={BOTTOM - 44}
                  stroke="var(--card)"
                  strokeOpacity="0.6"
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                <line
                  x1={RIGHT - 13}
                  y1={TOP + 96}
                  x2={RIGHT - 13}
                  y2={BOTTOM - 34}
                  stroke="var(--card)"
                  strokeOpacity="0.28"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                />
              </>
            ) : (
              <line
                x1={LEFT + 14}
                y1={TOP + 34}
                x2={LEFT + 14}
                y2={BOTTOM - 34}
                className="stroke-line"
                strokeWidth={3}
                strokeLinecap="round"
              />
            )}
          </>
        )}
      </svg>

      {/* Subtle Transparent Glass Rim Ring (zero WebGL contexts, zero opaque wash) */}
      {variant === "liquid-glass" && (
        <div
          aria-hidden="true"
          data-slot="liquid-wave-glass-dome"
          className={cn(
            "border-line z-raised pointer-events-none absolute border bg-transparent",
            shape === "circle" ? "rounded-full" : "rounded-2xl",
          )}
          style={{
            backdropFilter: "saturate(1.18)",
            inset: "6%",
            WebkitBackdropFilter: "saturate(1.18)",
          }}
        />
      )}

      {/* Direct Text Layer 1: Base Ink (visible over empty glass well) */}
      <div
        data-slot="liquid-wave-progress-content"
        className="z-decor pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-3 text-center"
      >
        {children ?? (
          <>
            {showValue && (
              <BlurProgressCount
                value={clampedValue}
                motionValue={levelPercentMV}
                unit={unit}
                formatValue={formatValue}
                className={config.valueText}
                unitClassName={config.unitText}
              />
            )}
            {label && (
              <Typography<"span">
                as="span"
                variant="caption"
                color="muted"
                className={cn(
                  "mt-0.5 max-w-full truncate leading-tight",
                  config.labelText,
                )}
              >
                {label}
              </Typography>
            )}
          </>
        )}
      </div>

      {/* Direct Text Layer 2: Submerged Contrast Ink (clipped to live Bezier wave) */}
      <div
        aria-hidden="true"
        data-slot="liquid-wave-progress-content-submerged"
        className="z-decor pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-3 text-center"
        style={{
          WebkitClipPath: `url(#${clipId}-text-clip)`,
          clipPath: `url(#${clipId}-text-clip)`,
          color: activeTint.onColorVar,
        }}
      >
        {children ?? (
          <>
            {showValue && (
              <BlurProgressCount
                value={clampedValue}
                motionValue={levelPercentMV}
                unit={unit}
                formatValue={formatValue}
                inheritColor
                decorative
                className={config.valueText}
                unitClassName={config.unitText}
              />
            )}
            {label && (
              <Typography<"span">
                as="span"
                variant="caption"
                color="inherit"
                className={cn(
                  "mt-0.5 max-w-full truncate leading-tight opacity-85",
                  config.labelText,
                )}
              >
                {label}
              </Typography>
            )}
          </>
        )}
      </div>
    </div>
  );
}
