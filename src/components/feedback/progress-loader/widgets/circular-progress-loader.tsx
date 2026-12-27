"use client";

import type * as React from "react";
import { motion, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import { BlurProgressCount } from "../effects/blur-progress-count";
import { usePrefersReducedMotion } from "../../../_shared/use-prefers-reduced-motion";

export const CIRCULAR_PROGRESS_COLOR_ROLES = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
  "rose",
  "orange",
  "amber",
  "gold",
  "olive",
  "emerald",
  "teal",
  "cyan",
  "indigo",
  "violet",
  "fuchsia",
] as const;

export type CircularProgressLoaderTint =
  (typeof CIRCULAR_PROGRESS_COLOR_ROLES)[number] | "neutral" | "default";

const CIRCULAR_TINT_VAR_MAP: Record<CircularProgressLoaderTint, string> = {
  primary: "var(--primary)",
  secondary: "var(--secondary-ink)",
  success: "var(--success)",
  warning: "var(--warning)",
  info: "var(--info)",
  destructive: "var(--destructive)",
  rose: "var(--rose)",
  orange: "var(--orange)",
  amber: "var(--amber)",
  gold: "var(--gold)",
  olive: "var(--olive)",
  emerald: "var(--emerald)",
  teal: "var(--teal)",
  cyan: "var(--cyan)",
  indigo: "var(--indigo)",
  violet: "var(--violet)",
  fuchsia: "var(--fuchsia)",
  neutral: "var(--foreground-muted)",
  default: "var(--primary)",
};

export type CircularProgressLoaderSize = "sm" | "md" | "lg" | "xl";

export type CircularProgressLoaderVariant = "default" | "glass" | "glow";

export interface CircularProgressLoaderProps extends Omit<
  React.ComponentProps<"div">,
  "color"
> {
  /** Progress percentage from 0 to 100. @defaultValue 0 */
  value?: number | undefined;
  /** Dimensional scale preset. @defaultValue "md" */
  size?: CircularProgressLoaderSize | undefined;
  /** Semantic or categorical color tint role. @defaultValue "primary" */
  tint?: CircularProgressLoaderTint | undefined;
  /** Ring surface treatment. @defaultValue "default" */
  variant?: CircularProgressLoaderVariant | undefined;
  /** Optional SVG stroke width override. */
  strokeWidth?: number | undefined;
  /** Whether to render the centered blur counter. @defaultValue true */
  showValue?: boolean | undefined;
  /** Unit suffix appended to the numeric readout. @defaultValue "%" */
  unit?: string | undefined;
  /** Optional label displayed beneath the counter and used as aria-label. */
  label?: string | undefined;
  /** Optional formatter for the displayed integer value. */
  formatValue?: ((value: number) => string) | undefined;
  /** Show the polar-locked leading tip dot while progressing. @defaultValue true */
  showTipGlow?: boolean | undefined;
  /** Render an indeterminate spinning arc instead of a determinate value. @defaultValue false */
  indeterminate?: boolean | undefined;
}

const RADIUS = 42;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const SIZE_CONFIG: Record<
  CircularProgressLoaderSize,
  {
    box: string;
    labelText: string;
    stroke: number;
    unitText: string;
    valueText: string;
  }
> = {
  sm: {
    box: "size-20",
    labelText: "text-xs",
    stroke: 5,
    unitText: "text-xs",
    valueText: "text-base",
  },
  md: {
    box: "size-28",
    labelText: "text-xs",
    stroke: 5.5,
    unitText: "text-xs",
    valueText: "text-xl",
  },
  lg: {
    box: "size-36",
    labelText: "text-xs",
    stroke: 6,
    unitText: "text-sm",
    valueText: "text-2xl",
  },
  xl: {
    box: "size-44",
    labelText: "text-xs",
    stroke: 6.5,
    unitText: "text-base",
    valueText: "text-3xl",
  },
};

/**
 * Circular animated progress loader with critically-damped spring physics
 * driving the SVG arc, luminous under-glow, polar-locked tip dot, and
 * centered optical-blur progress counter in lockstep.
 */
export function CircularProgressLoader({
  ref,
  value = 0,
  size = "md",
  tint = "primary",
  variant = "default",
  strokeWidth,
  showValue = true,
  unit = "%",
  label,
  formatValue,
  showTipGlow = true,
  indeterminate = false,
  className,
  children,
  ...props
}: CircularProgressLoaderProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const clampedValue = Number.isFinite(value)
    ? Math.min(100, Math.max(0, Math.round(value)))
    : 0;
  const isDone = clampedValue >= 100;

  const config = SIZE_CONFIG[size] ?? SIZE_CONFIG.md;
  const activeColorVar =
    CIRCULAR_TINT_VAR_MAP[tint ?? "primary"] ?? CIRCULAR_TINT_VAR_MAP.primary;
  const effectiveStroke = strokeWidth ?? config.stroke;

  const targetValue = indeterminate ? 28 : clampedValue;
  const progressSpring = useSpring(targetValue, {
    damping: 18,
    mass: 1,
    stiffness: 45,
  });

  useEffect(() => {
    if (shouldReduceMotion) {
      progressSpring.jump(targetValue);
    } else {
      progressSpring.set(targetValue);
    }
  }, [progressSpring, shouldReduceMotion, targetValue]);

  const dashOffset = useTransform(progressSpring, (v) => {
    const pct = Math.min(100, Math.max(0, v));
    return CIRCUMFERENCE - (pct / 100) * CIRCUMFERENCE;
  });

  const arcOpacity = useTransform(progressSpring, (v) =>
    v <= 0.25 && !indeterminate ? 0 : 1,
  );

  const glowArcOpacity = useTransform(progressSpring, (v) =>
    v <= 0.25 && !indeterminate ? 0 : 0.3,
  );

  const tipRotate = useTransform(progressSpring, (v) => {
    const pct = Math.min(100, Math.max(0, v));
    return (pct / 100) * 360;
  });

  const tipOpacity = useTransform(progressSpring, (v) =>
    !indeterminate && v > 0.5 && v < 99.5 ? 1 : 0,
  );

  return (
    <div
      ref={ref}
      data-slot="circular-progress-loader"
      data-variant={variant}
      data-tint={tint}
      data-size={size}
      data-complete={isDone ? "true" : undefined}
      data-reduced-motion={shouldReduceMotion ? "true" : undefined}
      role="progressbar"
      aria-valuenow={indeterminate ? undefined : clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? "Circular progress"}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center font-sans select-none",
        config.box,
        className,
      )}
      {...props}
    >
      {/* Subtle Ambient Radial Luminescence Halo */}
      {(variant === "glow" || isDone) &&
        (shouldReduceMotion ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1 rounded-full blur-xl"
            style={{ backgroundColor: activeColorVar, opacity: 0.28 }}
          />
        ) : (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1 rounded-full blur-xl"
            style={{ backgroundColor: activeColorVar }}
            animate={{
              opacity: isDone ? [0.24, 0.42, 0.24] : [0.14, 0.26, 0.14],
              scale: [0.97, 1.03, 0.97],
            }}
            transition={{ duration: 3.4, ease: "easeInOut", repeat: Infinity }}
          />
        ))}

      {/* Optional Glass Disc Backing */}
      {variant === "glass" && (
        <div
          aria-hidden="true"
          className="glass-panel pointer-events-none absolute inset-2 rounded-full"
        />
      )}

      {/* Multi-Layered SVG Ring */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        fill="none"
        className={cn(
          "z-raised relative size-full overflow-visible",
          !indeterminate && "-rotate-90",
        )}
        {...(indeterminate && !shouldReduceMotion
          ? {
              animate: { rotate: 360 },
              transition: {
                duration: 1.5,
                ease: "linear" as const,
                repeat: Infinity,
              },
            }
          : {})}
      >
        {/* Outer Hairline Accent */}
        <circle
          cx="50"
          cy="50"
          r={RADIUS + effectiveStroke * 0.72}
          strokeWidth={0.6}
          className="stroke-line"
        />

        {/* Background Track */}
        <circle
          cx="50"
          cy="50"
          r={RADIUS}
          strokeWidth={effectiveStroke}
          className="stroke-inset"
        />

        {/* Soft Luminous Glow Under-Arc */}
        <motion.circle
          cx="50"
          cy="50"
          r={RADIUS}
          strokeWidth={effectiveStroke + 2}
          strokeDasharray={CIRCUMFERENCE}
          strokeLinecap="round"
          style={{
            filter: "blur(3.5px)",
            opacity: glowArcOpacity,
            stroke: activeColorVar,
            strokeDashoffset: dashOffset,
          }}
        />

        {/* Primary Unified Spring Progress Arc */}
        <motion.circle
          cx="50"
          cy="50"
          r={RADIUS}
          strokeWidth={effectiveStroke}
          strokeDasharray={CIRCUMFERENCE}
          strokeLinecap="round"
          style={{
            opacity: arcOpacity,
            stroke: activeColorVar,
            strokeDashoffset: dashOffset,
          }}
        />

        {/* Polar-Locked Leading-Edge Tip Dot */}
        {showTipGlow && !indeterminate && (
          <motion.g
            style={{
              opacity: tipOpacity,
              rotate: tipRotate,
              transformOrigin: "50px 50px",
            }}
          >
            <circle
              cx={50 + RADIUS}
              cy={50}
              r={effectiveStroke * 0.42}
              className="fill-card"
              style={{
                filter: `drop-shadow(0 0 3px ${activeColorVar})`,
              }}
            />
          </motion.g>
        )}
      </motion.svg>

      {/* Centered Unified Blur Progress Count & Optional Sub-Label */}
      <div
        data-slot="circular-progress-content"
        className="z-decor pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-3 text-center"
      >
        {children ?? (
          <>
            {showValue && !indeterminate && (
              <BlurProgressCount
                value={clampedValue}
                motionValue={progressSpring}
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
    </div>
  );
}
