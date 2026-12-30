import { useId } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  CircularProgressColor,
  CircularProgressProps,
  CircularProgressSize,
} from "./types";
import { circularProgressVariants } from "./circular-progress.variants";

const RADIUS = 42;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const DEFAULT_STROKE_WIDTHS: Record<CircularProgressSize, number> = {
  xs: 4.5,
  sm: 5,
  md: 5.5,
  lg: 6.5,
  xl: 7.5,
  "2xl": 8.5,
  "3xl": 9.5,
};

interface ColorPaletteTokens {
  solid: string;
  tintedStroke: string;
  tintedTrack: string;
  tintedFill: string;
  gradientStart: string;
  gradientEnd: string;
  valueTextClass: string;
}

const COLOR_TOKENS: Record<CircularProgressColor, ColorPaletteTokens> = {
  primary: {
    solid: "var(--primary)",
    tintedStroke: "var(--primary-ink)",
    tintedTrack: "var(--primary-muted)",
    tintedFill: "var(--primary-subtle)",
    gradientStart: "var(--primary)",
    gradientEnd: "var(--indigo)",
    valueTextClass: "text-primary-ink",
  },
  secondary: {
    solid: "var(--secondary-ink)",
    tintedStroke: "var(--secondary-ink)",
    tintedTrack: "var(--secondary-muted)",
    tintedFill: "var(--secondary-subtle)",
    gradientStart: "var(--secondary-ink)",
    gradientEnd: "var(--primary)",
    valueTextClass: "text-secondary-ink",
  },
  success: {
    solid: "var(--success)",
    tintedStroke: "var(--success-ink)",
    tintedTrack: "var(--success-muted)",
    tintedFill: "var(--success-subtle)",
    gradientStart: "var(--success)",
    gradientEnd: "var(--teal)",
    valueTextClass: "text-success-ink",
  },
  warning: {
    solid: "var(--warning)",
    tintedStroke: "var(--warning-ink)",
    tintedTrack: "var(--warning-muted)",
    tintedFill: "var(--warning-subtle)",
    gradientStart: "var(--warning)",
    gradientEnd: "var(--orange)",
    valueTextClass: "text-warning-ink",
  },
  destructive: {
    solid: "var(--destructive)",
    tintedStroke: "var(--destructive-ink)",
    tintedTrack: "var(--destructive-muted)",
    tintedFill: "var(--destructive-subtle)",
    gradientStart: "var(--destructive)",
    gradientEnd: "var(--rose)",
    valueTextClass: "text-destructive-ink",
  },
  info: {
    solid: "var(--info)",
    tintedStroke: "var(--info-ink)",
    tintedTrack: "var(--info-muted)",
    tintedFill: "var(--info-subtle)",
    gradientStart: "var(--info)",
    gradientEnd: "var(--cyan)",
    valueTextClass: "text-info-ink",
  },
  rose: {
    solid: "var(--rose)",
    tintedStroke: "var(--rose-ink)",
    tintedTrack: "var(--rose-muted)",
    tintedFill: "var(--rose-subtle)",
    gradientStart: "var(--rose)",
    gradientEnd: "var(--fuchsia)",
    valueTextClass: "text-rose-ink",
  },
  orange: {
    solid: "var(--orange)",
    tintedStroke: "var(--orange-ink)",
    tintedTrack: "var(--orange-muted)",
    tintedFill: "var(--orange-subtle)",
    gradientStart: "var(--orange)",
    gradientEnd: "var(--amber)",
    valueTextClass: "text-orange-ink",
  },
  amber: {
    solid: "var(--amber)",
    tintedStroke: "var(--amber-ink)",
    tintedTrack: "var(--amber-muted)",
    tintedFill: "var(--amber-subtle)",
    gradientStart: "var(--amber)",
    gradientEnd: "var(--gold)",
    valueTextClass: "text-amber-ink",
  },
  gold: {
    solid: "var(--gold)",
    tintedStroke: "var(--gold-ink)",
    tintedTrack: "var(--gold-muted)",
    tintedFill: "var(--gold-subtle)",
    gradientStart: "var(--gold)",
    gradientEnd: "var(--amber)",
    valueTextClass: "text-gold-ink",
  },
  olive: {
    solid: "var(--olive)",
    tintedStroke: "var(--olive-ink)",
    tintedTrack: "var(--olive-muted)",
    tintedFill: "var(--olive-subtle)",
    gradientStart: "var(--olive)",
    gradientEnd: "var(--emerald)",
    valueTextClass: "text-olive-ink",
  },
  emerald: {
    solid: "var(--emerald)",
    tintedStroke: "var(--emerald-ink)",
    tintedTrack: "var(--emerald-muted)",
    tintedFill: "var(--emerald-subtle)",
    gradientStart: "var(--emerald)",
    gradientEnd: "var(--teal)",
    valueTextClass: "text-emerald-ink",
  },
  teal: {
    solid: "var(--teal)",
    tintedStroke: "var(--teal-ink)",
    tintedTrack: "var(--teal-muted)",
    tintedFill: "var(--teal-subtle)",
    gradientStart: "var(--teal)",
    gradientEnd: "var(--cyan)",
    valueTextClass: "text-teal-ink",
  },
  cyan: {
    solid: "var(--cyan)",
    tintedStroke: "var(--cyan-ink)",
    tintedTrack: "var(--cyan-muted)",
    tintedFill: "var(--cyan-subtle)",
    gradientStart: "var(--cyan)",
    gradientEnd: "var(--indigo)",
    valueTextClass: "text-cyan-ink",
  },
  indigo: {
    solid: "var(--indigo)",
    tintedStroke: "var(--indigo-ink)",
    tintedTrack: "var(--indigo-muted)",
    tintedFill: "var(--indigo-subtle)",
    gradientStart: "var(--indigo)",
    gradientEnd: "var(--violet)",
    valueTextClass: "text-indigo-ink",
  },
  violet: {
    solid: "var(--violet)",
    tintedStroke: "var(--violet-ink)",
    tintedTrack: "var(--violet-muted)",
    tintedFill: "var(--violet-subtle)",
    gradientStart: "var(--violet)",
    gradientEnd: "var(--fuchsia)",
    valueTextClass: "text-violet-ink",
  },
  fuchsia: {
    solid: "var(--fuchsia)",
    tintedStroke: "var(--fuchsia-ink)",
    tintedTrack: "var(--fuchsia-muted)",
    tintedFill: "var(--fuchsia-subtle)",
    gradientStart: "var(--fuchsia)",
    gradientEnd: "var(--rose)",
    valueTextClass: "text-fuchsia-ink",
  },
  neutral: {
    solid: "var(--foreground-muted)",
    tintedStroke: "var(--foreground-emphasis)",
    tintedTrack: "var(--line)",
    tintedFill: "var(--section)",
    gradientStart: "var(--foreground-subtle)",
    gradientEnd: "var(--foreground-emphasis)",
    valueTextClass: "text-foreground-emphasis",
  },
};

/**
 * Circular SVG radial progress gauge supporting bounded percentages,
 * solid/tinted/gradient visual styles, custom formatting, semantic color
 * tokens, and upright-content indeterminate spinning states.
 */
export function CircularProgress({
  value = 0,
  min = 0,
  max = 100,
  size = "md",
  variant = "solid",
  color = "primary",
  strokeWidth,
  gaugePrimaryColor,
  gaugeSecondaryColor,
  showValue = true,
  indeterminate = false,
  valueFormat,
  className,
  children,
  ...props
}: CircularProgressProps) {
  const gradientId = useId();
  const range = max - min;
  const percentage =
    range <= 0
      ? 0
      : Math.min(100, Math.max(0, Math.round(((value - min) / range) * 100)));

  const resolvedSize = size ?? "md";
  const resolvedVariant = variant ?? "solid";
  const resolvedColor = color ?? "primary";
  const tokens = COLOR_TOKENS[resolvedColor];

  const effectiveStrokeWidth =
    strokeWidth ?? DEFAULT_STROKE_WIDTHS[resolvedSize] ?? 5.5;

  const dashOffset = indeterminate
    ? CIRCUMFERENCE * 0.72
    : CIRCUMFERENCE - (percentage / 100) * CIRCUMFERENCE;

  const trackStroke =
    gaugeSecondaryColor ??
    (resolvedVariant === "tinted" ? tokens.tintedTrack : "var(--line)");

  const activeStroke =
    gaugePrimaryColor ??
    (resolvedVariant === "gradient"
      ? `url(#${gradientId})`
      : resolvedVariant === "tinted"
        ? tokens.tintedStroke
        : tokens.solid);

  const shouldRenderValue =
    showValue && resolvedSize !== "xs" && resolvedSize !== "sm";

  const showCenter = indeterminate
    ? Boolean(children)
    : shouldRenderValue || Boolean(children);

  return (
    <div
      data-slot="circular-progress"
      data-variant={resolvedVariant}
      data-indeterminate={indeterminate ? "true" : undefined}
      role="progressbar"
      aria-valuenow={indeterminate ? undefined : percentage}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn(
        circularProgressVariants({
          size: resolvedSize,
          variant: resolvedVariant,
          color: resolvedColor,
          indeterminate,
        }),
        className,
      )}
      {...props}
    >
      <svg
        aria-hidden="true"
        className={cn(
          "size-full -rotate-90 overflow-visible",
          indeterminate && "animate-spin motion-reduce:animate-none",
        )}
        viewBox="0 0 100 100"
        fill="none"
      >
        {resolvedVariant === "gradient" && !gaugePrimaryColor ? (
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={tokens.gradientStart} />
              <stop offset="100%" stopColor={tokens.gradientEnd} />
            </linearGradient>
          </defs>
        ) : null}

        {resolvedVariant === "tinted" ? (
          <circle
            cx="50"
            cy="50"
            r={Math.max(0, RADIUS - effectiveStrokeWidth / 2)}
            style={{ fill: tokens.tintedFill }}
          />
        ) : null}

        <circle
          cx="50"
          cy="50"
          r={RADIUS}
          strokeWidth={effectiveStrokeWidth}
          className="transition-colors duration-200"
          style={{ stroke: trackStroke }}
        />

        <circle
          cx="50"
          cy="50"
          r={RADIUS}
          strokeWidth={effectiveStrokeWidth}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          strokeLinecap={percentage === 0 && !indeterminate ? "butt" : "round"}
          className="transition-all duration-500 ease-out"
          style={{
            stroke: activeStroke,
            opacity: percentage === 0 && !indeterminate ? 0 : 1,
          }}
        />
      </svg>

      {showCenter ? (
        <Typography
          as="span"
          className={cn(
            "absolute inset-0 flex items-center justify-center font-mono leading-none tabular-nums select-none",
            resolvedVariant === "tinted"
              ? tokens.valueTextClass
              : "text-foreground-emphasis",
          )}
        >
          {children ??
            (valueFormat ? valueFormat(percentage) : `${percentage}%`)}
        </Typography>
      ) : null}
    </div>
  );
}
