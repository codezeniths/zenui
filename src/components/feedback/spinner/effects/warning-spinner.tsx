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

export interface WarningSpinnerProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color"
> {
  /**
   * Diameter in pixels.
   * @defaultValue 20
   */
  size?: number | undefined;
  /**
   * Primary arc color role. Defaults to `"warning"`.
   * @defaultValue "warning"
   */
  color?: SpinnerEffectColor | undefined;
  /**
   * Secondary counter-rotating arc color role. Defaults to the ink token of `color`.
   */
  accentColor?: SpinnerEffectColor | undefined;
  /**
   * Animation rotation speed in seconds.
   * @defaultValue 1.2
   */
  speed?: number | undefined;
  label?: string | undefined;
}

/**
 * Hazard alert dual-arc status micro-spinner.
 *
 * Renders counter-rotating segmented arcs and a pulsing core bound to semantic
 * warning palette tokens by default.
 */
export function WarningSpinner({
  size = 20,
  color = "warning",
  accentColor,
  speed = 1.2,
  label = "Warning operation in progress",
  className,
  style,
  ref,
  ...props
}: WarningSpinnerProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const innerDuration = speed * 0.67;
  const coreDuration = speed * 0.58;
  const coreSize = Math.max(4, Math.round(size * 0.35));
  const haloSize = Math.max(8, Math.round(size * 0.65));

  const resolvedColor = resolveSpinnerColorVar(color, "warning");
  const resolvedAccent = accentColor
    ? resolveSpinnerColorVar(accentColor, "warning")
    : resolveSpinnerAccentVar(color, "warning");

  return (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      data-slot="spinner"
      data-effect="warning"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center select-none",
        className,
      )}
      style={{
        width: size,
        height: size,
        ...style,
      }}
      {...props}
    >
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: speed, repeat: Infinity, ease: "linear" }
        }
        className="pointer-events-none absolute inset-0 rounded-full border-2 border-transparent opacity-90"
        style={{
          borderTopColor: resolvedColor,
          borderRightColor: resolvedAccent,
        }}
      />

      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? { rotate: 0 } : { rotate: -360 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: innerDuration, repeat: Infinity, ease: "linear" }
        }
        className="pointer-events-none absolute inset-0.5 rounded-full border-2 border-transparent"
        style={{
          borderBottomColor: resolvedColor,
          borderLeftColor: resolvedAccent,
        }}
      />

      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? { scale: 1, opacity: 0.3 }
            : { scale: [0.85, 1.3, 0.85], opacity: [0.16, 0.42, 0.16] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: coreDuration, repeat: Infinity, ease: "easeInOut" }
        }
        className="pointer-events-none absolute rounded-full blur-xs"
        style={{
          width: haloSize,
          height: haloSize,
          backgroundColor: resolvedColor,
        }}
      />

      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? { scale: 1, opacity: 1 }
            : { scale: [0.75, 1.25, 0.75], opacity: [0.5, 1, 0.5] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: coreDuration, repeat: Infinity, ease: "easeInOut" }
        }
        className="pointer-events-none relative rounded-full"
        style={{
          width: coreSize,
          height: coreSize,
          backgroundColor: resolvedColor,
        }}
      />

      <Typography as="span" className="sr-only">
        {label}
      </Typography>
    </div>
  );
}
