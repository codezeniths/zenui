"use client";

import * as ProgressPrimitive from "@radix-ui/react-progress";
import * as React from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type { ProgressColor, ProgressProps } from "./types";
import {
  progressIndicatorVariants,
  progressRootVariants,
} from "./progress.variants";

interface ColorVisualTokens {
  tintedTrackClass: string;
  tintedValueClass: string;
  gradientStart: string;
  gradientEnd: string;
}

const COLOR_TOKENS: Record<ProgressColor, ColorVisualTokens> = {
  primary: {
    tintedTrackClass: "bg-primary-subtle border border-line",
    tintedValueClass: "text-primary-ink",
    gradientStart: "var(--primary)",
    gradientEnd: "var(--indigo)",
  },
  secondary: {
    tintedTrackClass: "bg-secondary-subtle border border-line",
    tintedValueClass: "text-secondary-ink",
    gradientStart: "var(--secondary-ink)",
    gradientEnd: "var(--primary)",
  },
  success: {
    tintedTrackClass: "bg-success-subtle border border-line",
    tintedValueClass: "text-success-ink",
    gradientStart: "var(--success)",
    gradientEnd: "var(--teal)",
  },
  warning: {
    tintedTrackClass: "bg-warning-subtle border border-line",
    tintedValueClass: "text-warning-ink",
    gradientStart: "var(--warning)",
    gradientEnd: "var(--orange)",
  },
  destructive: {
    tintedTrackClass: "bg-destructive-subtle border border-line",
    tintedValueClass: "text-destructive-ink",
    gradientStart: "var(--destructive)",
    gradientEnd: "var(--rose)",
  },
  info: {
    tintedTrackClass: "bg-info-subtle border border-line",
    tintedValueClass: "text-info-ink",
    gradientStart: "var(--info)",
    gradientEnd: "var(--cyan)",
  },
  rose: {
    tintedTrackClass: "bg-rose-subtle border border-line",
    tintedValueClass: "text-rose-ink",
    gradientStart: "var(--rose)",
    gradientEnd: "var(--fuchsia)",
  },
  orange: {
    tintedTrackClass: "bg-orange-subtle border border-line",
    tintedValueClass: "text-orange-ink",
    gradientStart: "var(--orange)",
    gradientEnd: "var(--amber)",
  },
  amber: {
    tintedTrackClass: "bg-amber-subtle border border-line",
    tintedValueClass: "text-amber-ink",
    gradientStart: "var(--amber)",
    gradientEnd: "var(--gold)",
  },
  gold: {
    tintedTrackClass: "bg-gold-subtle border border-line",
    tintedValueClass: "text-gold-ink",
    gradientStart: "var(--gold)",
    gradientEnd: "var(--amber)",
  },
  olive: {
    tintedTrackClass: "bg-olive-subtle border border-line",
    tintedValueClass: "text-olive-ink",
    gradientStart: "var(--olive)",
    gradientEnd: "var(--emerald)",
  },
  emerald: {
    tintedTrackClass: "bg-emerald-subtle border border-line",
    tintedValueClass: "text-emerald-ink",
    gradientStart: "var(--emerald)",
    gradientEnd: "var(--teal)",
  },
  teal: {
    tintedTrackClass: "bg-teal-subtle border border-line",
    tintedValueClass: "text-teal-ink",
    gradientStart: "var(--teal)",
    gradientEnd: "var(--cyan)",
  },
  cyan: {
    tintedTrackClass: "bg-cyan-subtle border border-line",
    tintedValueClass: "text-cyan-ink",
    gradientStart: "var(--cyan)",
    gradientEnd: "var(--indigo)",
  },
  indigo: {
    tintedTrackClass: "bg-indigo-subtle border border-line",
    tintedValueClass: "text-indigo-ink",
    gradientStart: "var(--indigo)",
    gradientEnd: "var(--violet)",
  },
  violet: {
    tintedTrackClass: "bg-violet-subtle border border-line",
    tintedValueClass: "text-violet-ink",
    gradientStart: "var(--violet)",
    gradientEnd: "var(--fuchsia)",
  },
  fuchsia: {
    tintedTrackClass: "bg-fuchsia-subtle border border-line",
    tintedValueClass: "text-fuchsia-ink",
    gradientStart: "var(--fuchsia)",
    gradientEnd: "var(--rose)",
  },
  neutral: {
    tintedTrackClass: "bg-section border border-line",
    tintedValueClass: "text-foreground-emphasis",
    gradientStart: "var(--foreground-subtle)",
    gradientEnd: "var(--foreground-emphasis)",
  },
};

/**
 * Accessible horizontal progress indicator built on Radix UI Progress with
 * solid/tinted/gradient styles, determinate value clamping, reduced-motion
 * indeterminate animation, and semantic color tokens.
 */
export function Progress({
  value,
  min = 0,
  max = 100,
  size = "md",
  variant = "solid",
  color = "primary",
  trackVariant = "default",
  indeterminate = false,
  showValue = false,
  label,
  valueFormat,
  indicatorClassName,
  className,
  ...props
}: ProgressProps) {
  const labelId = React.useId();
  const gradientId = React.useId();
  const isIndeterminate = indeterminate || value === undefined;
  const resolvedVariant = variant ?? "solid";
  const resolvedColor = color ?? "primary";
  const tokens = COLOR_TOKENS[resolvedColor];

  const range = max - min;
  const percentage =
    range <= 0
      ? 0
      : Math.min(
          100,
          Math.max(0, Math.round((((value ?? 0) - min) / range) * 100)),
        );

  const formattedValue = valueFormat
    ? valueFormat(percentage)
    : `${percentage}%`;

  const labelledBy =
    props["aria-labelledby"] ??
    (label && !props["aria-label"] ? labelId : undefined);

  return (
    <div
      data-slot="progress"
      data-variant={resolvedVariant}
      className={cn("w-full space-y-1.5", className)}
    >
      {label || showValue ? (
        <div className="text-subtext flex items-center justify-between gap-2 select-none">
          {label ? (
            <Typography
              id={labelId}
              as="span"
              className="text-foreground-emphasis font-sans font-medium"
            >
              {label}
            </Typography>
          ) : null}
          {showValue && !isIndeterminate ? (
            <Typography
              as="span"
              className={cn(
                "ml-auto font-mono text-xs tabular-nums",
                resolvedVariant === "tinted"
                  ? tokens.tintedValueClass
                  : "text-foreground-muted",
              )}
            >
              {formattedValue}
            </Typography>
          ) : null}
        </div>
      ) : null}

      <ProgressPrimitive.Root
        data-slot="progress-root"
        data-variant={resolvedVariant}
        data-indeterminate={isIndeterminate ? "true" : undefined}
        value={isIndeterminate ? undefined : percentage}
        max={100}
        aria-labelledby={labelledBy}
        className={cn(
          progressRootVariants({ size, trackVariant }),
          resolvedVariant === "tinted" && tokens.tintedTrackClass,
        )}
        {...props}
      >
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className={cn(
            progressIndicatorVariants({
              color: resolvedColor,
              variant: resolvedVariant,
              indeterminate: isIndeterminate,
            }),
            indicatorClassName,
          )}
          style={
            isIndeterminate
              ? undefined
              : { transform: `translateX(-${100 - percentage}%)` }
          }
        >
          {resolvedVariant === "gradient" ? (
            <svg
              aria-hidden="true"
              focusable="false"
              preserveAspectRatio="none"
              className="block size-full"
            >
              <defs>
                <linearGradient
                  id={gradientId}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor={tokens.gradientStart} />
                  <stop offset="100%" stopColor={tokens.gradientEnd} />
                </linearGradient>
              </defs>
              <rect width="100%" height="100%" fill={`url(#${gradientId})`} />
            </svg>
          ) : null}
        </ProgressPrimitive.Indicator>
      </ProgressPrimitive.Root>
    </div>
  );
}
