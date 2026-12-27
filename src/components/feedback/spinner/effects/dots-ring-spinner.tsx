"use client";

import type * as React from "react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  resolveSpinnerColorVar,
  type SpinnerEffectColor,
} from "./_shared/spinner-colors";

export interface DotsRingSpinnerProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color"
> {
  /**
   * Diameter of the orbital ring in pixels.
   * @defaultValue 48
   */
  size?: number | undefined;
  /**
   * Diameter of each orbiting dot in pixels.
   * @defaultValue 6
   */
  dotSize?: number | undefined;
  /**
   * Number of radial dots placed along the circumference.
   * @defaultValue 8
   */
  dotCount?: number | undefined;
  /**
   * Semantic or categorical color role. Defaults to `"current"`.
   * @defaultValue "current"
   */
  color?: SpinnerEffectColor | undefined;
  /**
   * Loop duration in seconds.
   * @defaultValue 1.4
   */
  duration?: number | undefined;
  label?: string | undefined;
}

/**
 * Radial constellation of orbital dots pulsing in sequential harmony.
 *
 * Uses polar origin transforms and staggered scale/opacity keyframes
 * to produce a rhythmic circular wave.
 */
export function DotsRingSpinner({
  size = 48,
  dotSize = 6,
  dotCount = 8,
  color = "current",
  duration = 1.4,
  label = "Loading",
  className,
  style,
  ref,
  ...props
}: DotsRingSpinnerProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const originY = size / 2;
  const originX = dotSize / 2;
  const resolvedColor = resolveSpinnerColorVar(color, "current");

  return (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      data-slot="spinner"
      data-effect="dots-ring"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className,
      )}
      style={{ width: size, height: size, color: resolvedColor, ...style }}
      {...props}
    >
      {Array.from({ length: dotCount }).map((_, i) => {
        const angle = (360 / dotCount) * i;
        const staticOpacity = 0.25 + (0.75 * (i + 1)) / dotCount;
        return (
          <motion.div
            key={i}
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full bg-current"
            style={{
              width: dotSize,
              height: dotSize,
              top: 0,
              left: "50%",
              marginLeft: -originX,
              transformOrigin: `${originX}px ${originY}px`,
              rotate: angle,
            }}
            animate={
              reduceMotion
                ? { scale: 1, opacity: staticOpacity }
                : {
                    scale: [1, 0.4, 1],
                    opacity: [1, 0.25, 1],
                  }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration,
                    repeat: Infinity,
                    delay: (i / dotCount) * duration,
                    ease: "easeInOut",
                  }
            }
          />
        );
      })}
      <Typography as="span" className="sr-only">
        {label}
      </Typography>
    </div>
  );
}
