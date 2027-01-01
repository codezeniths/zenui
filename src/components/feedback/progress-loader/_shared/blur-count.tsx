"use client";

import type * as React from "react";
import {
  motion,
  type MotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

const MotionTypography = motion.create(Typography);

import type { ProgressLoaderTint } from "../types";
import { TINT_COLOR_MAP } from "./tint-colors";
import { usePrefersReducedMotion } from "../../../_shared/use-prefers-reduced-motion";

export interface BlurProgressCountProps extends Omit<
  React.ComponentProps<"span">,
  "children" | "color"
> {
  /** Target numeric progress value. */
  value: number;
  /** Optional external MotionValue to synchronize with instead of an internal spring. */
  motionValue?: MotionValue<number> | undefined;
  /** Optional unit suffix rendered next to the value. @defaultValue "%" */
  unit?: string | undefined;
  /** Optional formatter for the displayed integer value. */
  formatValue?: ((value: number) => string) | undefined;
  /** Enable velocity-coupled optical blur while interpolating. @defaultValue true */
  blur?: boolean | undefined;
  /** Optional semantic or categorical color tint role. */
  tint?: ProgressLoaderTint | undefined;
  /** Inherit text color from parent instead of using Typography defaults. @defaultValue false */
  inheritColor?: boolean | undefined;
  /** Mark the entire counter as decorative (`aria-hidden="true"`). @defaultValue false */
  decorative?: boolean | undefined;
  /** Additional classes for the unit label. */
  unitClassName?: string | undefined;
}

/**
 * Smoothly interpolated progress counter with a subtle velocity-coupled optical
 * blur effect. Synchronizes with an external `motionValue` when provided or
 * springs smoothly toward `value` on its own.
 */
export function BlurProgressCount({
  ref,
  value,
  motionValue,
  unit = "%",
  formatValue,
  blur = true,
  tint,
  inheritColor = false,
  decorative = false,
  className,
  unitClassName,
  ...props
}: BlurProgressCountProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const safeValue = Number.isFinite(value) ? value : 0;
  const roundedPropValue = Math.round(safeValue);
  const internalSpring = useSpring(safeValue, {
    damping: 20,
    mass: 0.9,
    stiffness: 50,
  });

  useEffect(() => {
    if (!motionValue) {
      if (shouldReduceMotion) {
        internalSpring.jump(safeValue);
      } else {
        internalSpring.set(safeValue);
      }
    }
  }, [internalSpring, motionValue, safeValue, shouldReduceMotion]);

  const activeMV = motionValue ?? internalSpring;
  const velocity = useVelocity(activeMV);
  const blurFilter = useTransform(velocity, (vel) => {
    const px = Math.min(1.6, Math.abs(vel) * 0.012);
    return `blur(${px.toFixed(2)}px)`;
  });

  const [displayNumber, setDisplayNumber] = useState(() => roundedPropValue);

  useMotionValueEvent(activeMV, "change", (latest) => {
    if (shouldReduceMotion) return;
    const rounded = Math.round(latest);
    setDisplayNumber((prev) => (prev === rounded ? prev : rounded));
  });

  const shownValue = shouldReduceMotion ? roundedPropValue : displayNumber;
  const formatted = formatValue ? formatValue(shownValue) : String(shownValue);
  const tintConfig = tint ? TINT_COLOR_MAP[tint] : undefined;
  const valueColor = inheritColor || tintConfig ? "inherit" : "heading";
  const unitColor = inheritColor || tintConfig ? "inherit" : "muted";

  if (!blur || shouldReduceMotion) {
    return (
      <Typography<"span">
        ref={ref}
        as="span"
        variant="data"
        color={valueColor}
        data-slot="blur-progress-count"
        data-effect="blur-progress-count"
        data-tint={tint}
        data-reduced-motion={shouldReduceMotion ? "true" : undefined}
        aria-hidden={decorative ? "true" : undefined}
        className={cn(
          "inline-flex items-baseline justify-center font-semibold tracking-tight tabular-nums select-none",
          !inheritColor && tintConfig?.text,
          className,
        )}
        {...props}
      >
        {formatted}
        {unit && (
          <Typography<"span">
            as="span"
            variant="caption"
            color={unitColor}
            className={cn(
              "ml-0.5 font-mono font-medium",
              (inheritColor || tintConfig) && "opacity-85",
              unitClassName,
            )}
          >
            {unit}
          </Typography>
        )}
      </Typography>
    );
  }

  return (
    <Typography<"span">
      ref={ref}
      as="span"
      variant="data"
      color={valueColor}
      data-slot="blur-progress-count"
      data-effect="blur-progress-count"
      data-tint={tint}
      aria-hidden={decorative ? "true" : undefined}
      className={cn(
        "inline-flex items-baseline justify-center font-semibold tracking-tight tabular-nums select-none",
        !inheritColor && tintConfig?.text,
        className,
      )}
      {...props}
    >
      {!decorative && (
        <Typography<"span"> as="span" variant="unstyled" className="sr-only">
          {formatted + unit}
        </Typography>
      )}
      <motion.span
        aria-hidden="true"
        className="inline-block leading-none"
        initial={{ filter: "blur(6px)", opacity: 0, scale: 0.96 }}
        animate={{ filter: "blur(0px)", opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <MotionTypography
          as="span"
          variant="unstyled"
          className="inline-block leading-none"
          style={{ filter: blurFilter }}
        >
          {formatted}
        </MotionTypography>
      </motion.span>
      {unit && (
        <Typography<"span">
          as="span"
          variant="caption"
          color={unitColor}
          aria-hidden="true"
          className={cn(
            "ml-0.5 font-mono leading-none font-medium",
            (inheritColor || tintConfig) && "opacity-85",
            unitClassName,
          )}
        >
          {unit}
        </Typography>
      )}
    </Typography>
  );
}
