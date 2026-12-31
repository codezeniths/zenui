"use client";

import { memo, useEffect, useId, useRef } from "react";
import type { ComponentProps } from "react";

import { cn, COLOR_FAMILIES, type ColorRole } from "#lib/cn";

import { useReducedMotion } from "./_shared/use-reduced-motion";

export const BACKGROUND_BEAMS_NEUTRALS = ["default"] as const;
export type BackgroundBeamsNeutral = (typeof BACKGROUND_BEAMS_NEUTRALS)[number];

export const BACKGROUND_BEAMS_VARIANTS = [
  ...BACKGROUND_BEAMS_NEUTRALS,
  ...COLOR_FAMILIES,
] as const;

export type BackgroundBeamsVariant = BackgroundBeamsNeutral | ColorRole;

interface BeamPalette {
  from: string;
  via: string;
  to: string;
  track: string;
}

const BEAM_PALETTES: Record<BackgroundBeamsVariant, BeamPalette> = {
  default: {
    from: "var(--primary)",
    via: "var(--foreground-muted)",
    to: "var(--primary)",
    track: "var(--control)",
  },
  primary: {
    from: "var(--primary)",
    via: "var(--primary-ink)",
    to: "var(--primary)",
    track: "var(--primary)",
  },
  secondary: {
    from: "var(--foreground-muted)",
    via: "var(--secondary-emphasis)",
    to: "var(--foreground-muted)",
    track: "var(--control)",
  },
  success: {
    from: "var(--success)",
    via: "var(--success-ink)",
    to: "var(--success)",
    track: "var(--success)",
  },
  warning: {
    from: "var(--warning)",
    via: "var(--warning-ink)",
    to: "var(--warning)",
    track: "var(--warning)",
  },
  info: {
    from: "var(--info)",
    via: "var(--info-ink)",
    to: "var(--info)",
    track: "var(--info)",
  },
  destructive: {
    from: "var(--destructive)",
    via: "var(--destructive-ink)",
    to: "var(--destructive)",
    track: "var(--destructive)",
  },
  rose: {
    from: "var(--rose)",
    via: "var(--rose-ink)",
    to: "var(--rose)",
    track: "var(--rose)",
  },
  orange: {
    from: "var(--orange)",
    via: "var(--orange-ink)",
    to: "var(--orange)",
    track: "var(--orange)",
  },
  amber: {
    from: "var(--amber)",
    via: "var(--amber-ink)",
    to: "var(--amber)",
    track: "var(--amber)",
  },
  gold: {
    from: "var(--gold)",
    via: "var(--gold-ink)",
    to: "var(--gold)",
    track: "var(--gold)",
  },
  olive: {
    from: "var(--olive)",
    via: "var(--olive-ink)",
    to: "var(--olive)",
    track: "var(--olive)",
  },
  emerald: {
    from: "var(--emerald)",
    via: "var(--emerald-ink)",
    to: "var(--emerald)",
    track: "var(--emerald)",
  },
  teal: {
    from: "var(--teal)",
    via: "var(--teal-ink)",
    to: "var(--teal)",
    track: "var(--teal)",
  },
  cyan: {
    from: "var(--cyan)",
    via: "var(--cyan-ink)",
    to: "var(--cyan)",
    track: "var(--cyan)",
  },
  indigo: {
    from: "var(--indigo)",
    via: "var(--indigo-ink)",
    to: "var(--indigo)",
    track: "var(--indigo)",
  },
  violet: {
    from: "var(--violet)",
    via: "var(--violet-ink)",
    to: "var(--violet)",
    track: "var(--violet)",
  },
  fuchsia: {
    from: "var(--fuchsia)",
    via: "var(--fuchsia-ink)",
    to: "var(--fuchsia)",
    track: "var(--fuchsia)",
  },
};

export interface BackgroundBeamsProps extends ComponentProps<"div"> {
  className?: string;
  /** Semantic color role preset covering default + all 17 ColorRole values. @defaultValue "default" */
  variant?: BackgroundBeamsVariant;
  /** Beam gradient span relative to each curve bounding box (0.03–0.25). Matches reference at 0.05. @defaultValue 0.05 */
  trailLength?: number;
  /** Travel speed multiplier for animated beams. @defaultValue 1 */
  speed?: number;
  /** Opacity of the static spline tracks behind the beams (0–1). @defaultValue 0.2 */
  pathOpacity?: number;
  /** Optional head/primary glow color override (CSS variable or token). */
  colorFrom?: string | undefined;
  /** Optional mid-stop trail color override (CSS variable or token). */
  colorVia?: string | undefined;
  /** Optional tail-stop fade color override (CSS variable or token). */
  colorTo?: string | undefined;
}

/** Generate parallel splines spanning from the bottom-left corner (-34) past the top-right (+54). */
const PATHS: string[] = Array.from({ length: 89 }, (_, i) => {
  const k = i - 34;
  const dx = k * 7;
  const dy = k * -8;
  return `M${-380 + dx} ${-189 + dy}C${-380 + dx} ${-189 + dy} ${-312 + dx} ${216 + dy} ${152 + dx} ${343 + dy}C${616 + dx} ${470 + dy} ${684 + dx} ${875 + dy} ${684 + dx} ${875 + dy}`;
});

const COMPONENT_PATHS = PATHS.join("");

function pseudoUnit(seed: number): number {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43_758.5453;
  return value - Math.floor(value);
}

const BEAM_TIMINGS = PATHS.map((_, index) => {
  const baseDuration = 10 + pseudoUnit(index + 17) * 10;
  return {
    index,
    baseDuration,
    phase: pseudoUnit(index + 73) * baseDuration,
    yJitter: pseudoUnit(index + 131) * 8,
    staticPos: 22 + pseudoUnit(index + 211) * 62,
  };
});

/**
 * Animated radiant light beams traveling along full-bleed SVG spline paths
 * covering every corner including bottom-left. Replicates the exact reference
 * `<linearGradient>` sweep (`0% -> 100%` vs `0% -> (100 - span)%` with the
 * 0% -> solid -> 35% via -> 100% fade ramp) using native SVG SMIL negative
 * phase delays so beams glide across the entire canvas from frame 0.
 */
export const BackgroundBeams = memo(function BackgroundBeams({
  className,
  variant = "default",
  trailLength = 0.05,
  speed = 1,
  pathOpacity = 0.2,
  colorFrom,
  colorVia,
  colorTo,
  ...props
}: BackgroundBeamsProps) {
  const uid = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion) return;

    let visible = true;
    const sync = () => {
      if (visible && !document.hidden) {
        svg.unpauseAnimations?.();
      } else {
        svg.pauseAnimations?.();
      }
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            visible = Boolean(entry?.isIntersecting);
            sync();
          })
        : null;
    io?.observe(svg);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      io?.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [prefersReducedMotion]);

  const palette = BEAM_PALETTES[variant] ?? BEAM_PALETTES.default;
  const resolvedFrom = colorFrom ?? palette.from;
  const resolvedVia = colorVia ?? palette.via;
  const resolvedTo = colorTo ?? palette.to;

  const clampedSpan = Math.max(0.03, Math.min(0.25, trailLength));
  const spanPct = Math.round(clampedSpan * 100);
  const endX2 = 100 - spanPct;
  const baseEndY2 = endX2 - 2;
  const effectiveSpeed = Math.max(0.1, speed);
  const trackGradientId = `beams-track-${uid}`;

  return (
    <div
      aria-hidden="true"
      data-effect="background-beams"
      className={cn(
        "pointer-events-none absolute inset-0 flex size-full items-center justify-center overflow-hidden",
        className,
      )}
      {...props}
    >
      <svg
        ref={svgRef}
        className="z-base pointer-events-none absolute size-full"
        width="100%"
        height="100%"
        viewBox="-60 -40 820 560"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={COMPONENT_PATHS}
          stroke={`url(#${trackGradientId})`}
          strokeOpacity={pathOpacity}
          strokeWidth="0.5"
        />

        {PATHS.map((path, index) => (
          <path
            key={`beam-path-${index}`}
            d={path}
            stroke={`url(#beams-grad-${uid}-${index})`}
            strokeOpacity="0.68"
            strokeWidth="0.65"
          />
        ))}

        <defs>
          {BEAM_TIMINGS.map(
            ({ index, baseDuration, phase, yJitter, staticPos }) => {
              const gradId = `beams-grad-${uid}-${index}`;
              const y2End = Number((baseEndY2 + yJitter).toFixed(2));
              const duration = baseDuration / effectiveSpeed;
              const beginOffset = `-${(phase / effectiveSpeed).toFixed(2)}s`;

              if (prefersReducedMotion) {
                const startX1 = staticPos;
                const startX2 = Math.max(0, staticPos - spanPct);
                const startY2 = Math.max(
                  0,
                  staticPos - spanPct - (yJitter - 4) * 0.25,
                );
                return (
                  <linearGradient
                    id={gradId}
                    key={`static-${gradId}-${spanPct}`}
                    x1={`${startX1}%`}
                    x2={`${startX2}%`}
                    y1={`${startX1}%`}
                    y2={`${startY2}%`}
                  >
                    <stop stopColor={resolvedFrom} stopOpacity="0" />
                    <stop stopColor={resolvedFrom} />
                    <stop offset="35%" stopColor={resolvedVia} />
                    <stop
                      offset="100%"
                      stopColor={resolvedTo}
                      stopOpacity="0"
                    />
                  </linearGradient>
                );
              }

              return (
                <linearGradient
                  id={gradId}
                  key={`live-${gradId}-${spanPct}-${effectiveSpeed}`}
                  x1="0%"
                  x2="0%"
                  y1="0%"
                  y2="0%"
                >
                  <animate
                    attributeName="x1"
                    values="0%;100%"
                    dur={`${duration.toFixed(2)}s`}
                    begin={beginOffset}
                    calcMode="spline"
                    keySplines="0.42 0 0.58 1"
                    keyTimes="0;1"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="x2"
                    values={`0%;${endX2}%`}
                    dur={`${duration.toFixed(2)}s`}
                    begin={beginOffset}
                    calcMode="spline"
                    keySplines="0.42 0 0.58 1"
                    keyTimes="0;1"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="y1"
                    values="0%;100%"
                    dur={`${duration.toFixed(2)}s`}
                    begin={beginOffset}
                    calcMode="spline"
                    keySplines="0.42 0 0.58 1"
                    keyTimes="0;1"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="y2"
                    values={`0%;${y2End}%`}
                    dur={`${duration.toFixed(2)}s`}
                    begin={beginOffset}
                    calcMode="spline"
                    keySplines="0.42 0 0.58 1"
                    keyTimes="0;1"
                    repeatCount="indefinite"
                  />
                  <stop stopColor={resolvedFrom} stopOpacity="0" />
                  <stop stopColor={resolvedFrom} />
                  <stop offset="35%" stopColor={resolvedVia} />
                  <stop offset="100%" stopColor={resolvedTo} stopOpacity="0" />
                </linearGradient>
              );
            },
          )}

          <radialGradient
            id={trackGradientId}
            cx="50%"
            cy="50%"
            r="75%"
            gradientUnits="objectBoundingBox"
          >
            <stop offset="0%" stopColor={palette.track} stopOpacity="1" />
            <stop offset="65%" stopColor={palette.track} stopOpacity="0.6" />
            <stop offset="100%" stopColor={palette.track} stopOpacity="0.22" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
});
