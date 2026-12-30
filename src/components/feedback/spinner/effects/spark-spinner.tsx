"use client";

import type * as React from "react";
import { useReducedMotion } from "motion/react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  resolveSpinnerColorVar,
  type SpinnerEffectColor,
} from "./_shared/spinner-colors";

export type SparkPlayState = "running" | "paused";

export interface SparkSpinnerProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color"
> {
  /**
   * Width and height in pixels.
   * @defaultValue 24
   */
  size?: number | undefined;
  /**
   * Semantic or categorical color role. Defaults to `"current"`.
   * @defaultValue "current"
   */
  color?: SpinnerEffectColor | undefined;
  /**
   * Length of one loop in milliseconds.
   * @defaultValue 1400
   */
  duration?: number | undefined;
  /**
   * Pauses or resumes the animation.
   * @defaultValue "running"
   */
  playState?: SparkPlayState | undefined;
  label?: string | undefined;
}

const DEFAULT_SIZE = 24;
const DEFAULT_DURATION = 1400;

/*
 * 8 alternating petals flaring between long and short lengths to create
 * a harmonic starwave while rotating.
 */
const PETAL_LENGTHS = [5.66, 3.54, 5.66, 3.54, 5.66, 3.54, 5.66, 3.54] as const;

/**
 * Eight petals flaring in a rhythmic harmonic wave while rotating.
 *
 * Uses CSS custom properties and semantic palette tokens with automatic
 * reduced-motion pause handling.
 */
export function SparkSpinner({
  size = DEFAULT_SIZE,
  color = "current",
  duration = DEFAULT_DURATION,
  playState = "running",
  label = "Loading",
  className,
  style,
  ref,
  ...props
}: SparkSpinnerProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const resolvedColor = resolveSpinnerColorVar(color, "current");
  const effectivePlayState: SparkPlayState = reduceMotion
    ? "paused"
    : playState;

  return (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      data-slot="spinner"
      data-effect="spark"
      className={cn("zen-spinner-spark", className)}
      style={
        {
          "--spinner-size": `${size}px`,
          "--spinner-speed": `${duration}ms`,
          "--spinner-play-state": effectivePlayState,
          color: resolvedColor,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      <div
        aria-hidden="true"
        className="zen-spinner-spark-turn pointer-events-none"
      >
        {PETAL_LENGTHS.map((length, i) => (
          <div
            key={i}
            className="zen-spinner-spark-arm"
            style={{ "--arm-index": i } as React.CSSProperties}
          >
            <div
              className="zen-spinner-spark-petal"
              style={{ "--length": length } as React.CSSProperties}
            />
          </div>
        ))}
      </div>
      <Typography as="span" className="sr-only">
        {label}
      </Typography>
    </div>
  );
}
