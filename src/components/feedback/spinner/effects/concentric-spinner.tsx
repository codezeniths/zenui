"use client";

import type * as React from "react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  resolveSpinnerAccentVar,
  resolveSpinnerColorVar,
  type SpinnerEffectColor,
} from "./_shared/spinner-colors";

export interface ConcentricSpinnerProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color"
> {
  /**
   * Outer diameter in pixels.
   * @defaultValue 48
   */
  size?: number | undefined;
  /**
   * Stroke width of each concentric ring in pixels.
   * @defaultValue 2.5
   */
  strokeWidth?: number | undefined;
  /**
   * Semantic or categorical color role applied to the outer ring when `outerColor` is omitted.
   * @defaultValue "primary"
   */
  color?: SpinnerEffectColor | undefined;
  /**
   * Color role for the outer ring. Defaults to `color`.
   */
  outerColor?: SpinnerEffectColor | undefined;
  /**
   * Color role for the middle counter-rotating ring. Defaults to `"secondary"`.
   */
  middleColor?: SpinnerEffectColor | undefined;
  /**
   * Color role for the innermost ring. Defaults to `"muted"`.
   */
  innerColor?: SpinnerEffectColor | undefined;
  /**
   * Base cycle speed in seconds.
   * @defaultValue 2
   */
  speed?: number | undefined;
  label?: string | undefined;
}

/**
 * Multi-tiered counter-rotating concentric orbital rings.
 *
 * Each ring spins in alternating directions at harmonically tuned velocities,
 * creating a gyro-stabilized loading focal point.
 */
export function ConcentricSpinner({
  size = 48,
  strokeWidth = 2.5,
  color = "primary",
  outerColor,
  middleColor,
  innerColor,
  speed = 2,
  label = "Loading",
  className,
  style,
  ref,
  ...props
}: ConcentricSpinnerProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const outerSize = size;
  const middleSize = Math.round(size * 0.68);
  const innerSize = Math.round(size * 0.38);

  const resolvedOuter = resolveSpinnerColorVar(outerColor ?? color, "primary");
  const resolvedMiddle = middleColor
    ? resolveSpinnerColorVar(middleColor, "secondary")
    : resolveSpinnerAccentVar(color, "secondary");
  const resolvedInner = innerColor
    ? resolveSpinnerColorVar(innerColor, "muted")
    : "var(--line)";

  return (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      data-slot="spinner"
      data-effect="concentric"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className,
      )}
      style={{ width: outerSize, height: outerSize, ...style }}
      {...props}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full border-t-transparent"
        style={{
          width: outerSize,
          height: outerSize,
          borderWidth: strokeWidth,
          borderStyle: "solid",
          borderColor: resolvedOuter,
          borderTopColor: "transparent",
        }}
        animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: speed, repeat: Infinity, ease: "linear" }
        }
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full border-b-transparent"
        style={{
          width: middleSize,
          height: middleSize,
          borderWidth: strokeWidth,
          borderStyle: "solid",
          borderColor: resolvedMiddle,
          borderBottomColor: "transparent",
        }}
        animate={reduceMotion ? { rotate: 0 } : { rotate: -360 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: speed * 0.75, repeat: Infinity, ease: "linear" }
        }
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full border-l-transparent"
        style={{
          width: innerSize,
          height: innerSize,
          borderWidth: strokeWidth,
          borderStyle: "solid",
          borderColor: resolvedInner,
          borderLeftColor: "transparent",
        }}
        animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: speed * 0.5, repeat: Infinity, ease: "linear" }
        }
      />

      <Typography as="span" className="sr-only">
        {label}
      </Typography>
    </div>
  );
}
