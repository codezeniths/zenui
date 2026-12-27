"use client";

import type * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cva } from "class-variance-authority";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  resolveSpinnerAccentVar,
  resolveSpinnerColorVar,
  type SpinnerEffectColor,
} from "./_shared/spinner-colors";

const orbitalVariants = cva(
  "inline-flex items-center justify-center shrink-0",
  {
    variants: {
      messagePlacement: {
        bottom: "flex-col gap-3",
        top: "flex-col-reverse gap-3",
        right: "flex-row gap-3.5",
        left: "flex-row-reverse gap-3.5",
      },
    },
    defaultVariants: {
      messagePlacement: "bottom",
    },
  },
);

export type OrbitalSpinnerMessagePlacement =
  "top" | "bottom" | "left" | "right";

export interface OrbitalSpinnerProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color"
> {
  /**
   * Diameter of the outer orbit in pixels.
   * @defaultValue 56
   */
  size?: number | undefined;
  /**
   * Stroke width of orbital arcs in pixels.
   * @defaultValue 2
   */
  strokeWidth?: number | undefined;
  /**
   * Semantic or categorical color role applied to the outer orbit when `outerColor` is omitted.
   * @defaultValue "primary"
   */
  color?: SpinnerEffectColor | undefined;
  /**
   * Color role for the outer orbit. Defaults to `color`.
   */
  outerColor?: SpinnerEffectColor | undefined;
  /**
   * Color role for the middle counter-rotating orbit. Defaults to `"secondary"`.
   */
  middleColor?: SpinnerEffectColor | undefined;
  /**
   * Color role for the inner orbit. Defaults to `"indigo"`.
   */
  innerColor?: SpinnerEffectColor | undefined;
  /**
   * Optional contextual message rendered alongside the orbital spinner.
   */
  message?: React.ReactNode | undefined;
  /**
   * Position of the message relative to the orbital spinner.
   * @defaultValue "bottom"
   */
  messagePlacement?: OrbitalSpinnerMessagePlacement | undefined;
  /**
   * Base orbital cycle duration in seconds.
   * @defaultValue 1.2
   */
  speed?: number | undefined;
  label?: string | undefined;
}

/**
 * Three-tier concentric planetary orbital arcs with directional message placement.
 *
 * Revolving rings move in alternating directions at harmonic speeds alongside
 * an optional contextual status label.
 */
export function OrbitalSpinner({
  size = 56,
  strokeWidth = 2,
  color = "primary",
  outerColor,
  middleColor,
  innerColor,
  message,
  messagePlacement = "bottom",
  speed = 1.2,
  label = "Loading",
  className,
  style,
  ref,
  ...props
}: OrbitalSpinnerProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const innerInset = Math.round(size * 0.16);
  const coreInset = Math.round(size * 0.32);

  const resolvedOuter = resolveSpinnerColorVar(outerColor ?? color, "primary");
  const resolvedMiddle = middleColor
    ? resolveSpinnerColorVar(middleColor, "secondary")
    : resolveSpinnerAccentVar(color, "secondary");
  const resolvedInner = resolveSpinnerColorVar(innerColor, "indigo");

  return (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      data-slot="spinner"
      data-effect="orbital"
      className={cn(orbitalVariants({ messagePlacement }), className)}
      style={style}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none relative shrink-0"
        style={{ width: size, height: size }}
      >
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            borderWidth: strokeWidth,
            borderStyle: "solid",
            borderColor: "transparent",
            borderTopColor: resolvedOuter,
          }}
          animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: speed, repeat: Infinity, ease: "linear" }
          }
        />

        <motion.div
          className="absolute rounded-full"
          style={{
            inset: innerInset,
            borderWidth: strokeWidth,
            borderStyle: "solid",
            borderColor: "transparent",
            borderTopColor: resolvedMiddle,
          }}
          animate={reduceMotion ? { rotate: 120 } : { rotate: -360 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: speed * 1.5, repeat: Infinity, ease: "linear" }
          }
        />

        <motion.div
          className="absolute rounded-full"
          style={{
            inset: coreInset,
            borderWidth: strokeWidth,
            borderStyle: "solid",
            borderColor: "transparent",
            borderTopColor: resolvedInner,
          }}
          animate={reduceMotion ? { rotate: 240 } : { rotate: 360 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: speed * 0.75, repeat: Infinity, ease: "linear" }
          }
        />
      </div>

      {message && (
        <Typography
          as="span"
          className="text-foreground-muted font-sans text-xs font-medium select-none"
        >
          {message}
        </Typography>
      )}
      <Typography as="span" className="sr-only">
        {label}
      </Typography>
    </div>
  );
}
