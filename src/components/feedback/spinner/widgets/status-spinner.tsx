"use client";

import type * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

export type StatusSpinnerState = "loading" | "success" | "error" | "warning";
export type StatusSpinnerVariant =
  "morph" | "pathDraw" | "elasticPop" | "flipStamp";

export interface StatusSpinnerProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color"
> {
  /**
   * Current reactive status state.
   * @defaultValue "loading"
   */
  status?: StatusSpinnerState | undefined;
  /**
   * Motion transition variant.
   * @defaultValue "morph"
   */
  variant?: StatusSpinnerVariant | undefined;
  /**
   * Optical dimensions in pixels.
   * @defaultValue 18
   */
  size?: number | undefined;
  /**
   * Custom semantic token override (for example `"var(--primary)"`).
   * Defaults to the status semantic token.
   */
  color?: string | undefined;
  /**
   * Accessible text announcement for screen readers.
   */
  label?: string | undefined;
  /**
   * Normalized countdown progress between `1.0` (full) and `0.0` (drained).
   * When provided on terminal states, drains the perimeter ring as a visual timer.
   */
  countdownProgress?: number | undefined;
}

const DEFAULT_THEME_COLORS: Record<StatusSpinnerState, string> = {
  loading: "var(--primary)",
  success: "var(--success)",
  error: "var(--destructive)",
  warning: "var(--warning)",
};

const DEFAULT_LABELS: Record<StatusSpinnerState, string> = {
  loading: "Operation in progress...",
  success: "Operation succeeded",
  error: "Operation failed",
  warning: "Action warning",
};

// Circumference of SVG circle with radius r = 9: 2 * pi * 9 ~= 56.548
const CIRCUMFERENCE = 56.55;

function resolveContainerMotion(
  status: StatusSpinnerState,
  variant: StatusSpinnerVariant,
  reduceMotion: boolean,
) {
  if (reduceMotion || status === "loading") {
    return {
      animate: { scale: 1, x: 0, rotateY: 0 },
      transition: { duration: 0 },
    };
  }

  if (variant === "flipStamp") {
    return {
      animate: { rotateY: [90, 0], scale: [0.9, 1.08, 1], x: 0 },
      transition: { duration: 0.36, ease: "easeOut" as const },
    };
  }

  if (variant === "elasticPop") {
    return {
      animate:
        status === "error"
          ? { scale: [0.72, 1.2, 0.94, 1], x: [0, -2.5, 2.5, 0], rotateY: 0 }
          : { scale: [0.68, 1.24, 0.92, 1], x: 0, rotateY: 0 },
      transition: { duration: 0.42, ease: "easeOut" as const },
    };
  }

  if (variant === "pathDraw") {
    return {
      animate: { scale: 1, x: 0, rotateY: 0 },
      transition: { duration: 0.2, ease: "easeOut" as const },
    };
  }

  // Default "morph"
  if (status === "success") {
    return {
      animate: { scale: [0.92, 1.12, 1], x: 0, rotateY: 0 },
      transition: { duration: 0.32, ease: "easeOut" as const },
    };
  }
  if (status === "error") {
    return {
      animate: {
        x: [0, -2, 2, -1.5, 1.5, 0],
        scale: [0.94, 1.06, 1],
        rotateY: 0,
      },
      transition: { duration: 0.32, ease: "easeOut" as const },
    };
  }
  return {
    animate: { scale: [0.94, 1.08, 1], x: 0, rotateY: 0 },
    transition: { duration: 0.32, ease: "easeOut" as const },
  };
}

/**
 * Reactive morphing status indicator for async actions and feedback states.
 *
 * Transitions a spinning arc into a closed perimeter ring (or optional draining
 * countdown timer) while animating outcome glyphs for success, error, and warning.
 */
export function StatusSpinner({
  status = "loading",
  variant = "morph",
  size = 18,
  color,
  label,
  countdownProgress,
  className,
  style,
  ref,
  ...props
}: StatusSpinnerProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const activeColor = color ?? DEFAULT_THEME_COLORS[status];
  const activeLabel = label ?? DEFAULT_LABELS[status];
  const isLoading = status === "loading";

  const hasCountdown =
    !isLoading &&
    typeof countdownProgress === "number" &&
    countdownProgress >= 0 &&
    countdownProgress <= 1;

  const timerDashoffset = hasCountdown
    ? CIRCUMFERENCE * (1 - countdownProgress)
    : 0;

  const containerMotion = resolveContainerMotion(status, variant, reduceMotion);
  const drawDuration = variant === "pathDraw" ? 0.38 : 0.24;

  return (
    <div
      ref={ref}
      role="status"
      aria-label={activeLabel}
      data-slot="status-spinner"
      data-status={status}
      data-variant={variant}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden select-none",
        className,
      )}
      style={{
        width: size,
        height: size,
        color: activeColor,
        ...style,
      }}
      {...props}
    >
      <motion.div
        key={`${status}-${variant}`}
        className="relative flex h-full w-full items-center justify-center"
        animate={containerMotion.animate}
        transition={containerMotion.transition}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex origin-center items-center justify-center"
          animate={
            isLoading
              ? reduceMotion
                ? { rotate: 0 }
                : { rotate: 360 }
              : { rotate: 0 }
          }
          transition={
            isLoading
              ? reduceMotion
                ? { duration: 0 }
                : { duration: 0.9, repeat: Infinity, ease: "linear" }
              : { duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }
          }
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="block h-full w-full -rotate-90"
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke={activeColor}
              strokeOpacity={isLoading ? 0.2 : 0.25}
              className="transition-opacity duration-300"
            />

            <motion.circle
              data-slot="status-spinner-ring"
              cx="12"
              cy="12"
              r="9"
              stroke={activeColor}
              strokeDasharray={
                isLoading
                  ? "20 36.55"
                  : hasCountdown
                    ? `${CIRCUMFERENCE}`
                    : `${CIRCUMFERENCE} 0`
              }
              strokeDashoffset={hasCountdown ? timerDashoffset : 0}
              initial={false}
              animate={{
                stroke: activeColor,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
                ease: "easeOut",
              }}
              className={hasCountdown ? "zen-status-spinner-timer" : undefined}
            />
          </svg>
        </motion.div>

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="z-raised pointer-events-none relative h-full w-full"
        >
          <AnimatePresence mode="wait">
            {status === "success" && (
              <motion.path
                key="success-glyph"
                d="M7.5 12.5l3.2 3.2 6.8-7.2"
                stroke={activeColor}
                initial={
                  reduceMotion
                    ? { pathLength: 1, opacity: 1 }
                    : { pathLength: 0, opacity: 0 }
                }
                animate={{ pathLength: 1, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : drawDuration,
                  ease: "easeOut",
                  delay: reduceMotion ? 0 : 0.04,
                }}
              />
            )}

            {status === "error" && (
              <motion.g
                key="error-glyph"
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.18 }}
              >
                <motion.path
                  d="M8.5 8.5l7 7"
                  stroke={activeColor}
                  initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: reduceMotion ? 0 : drawDuration * 0.8,
                    ease: "easeOut",
                    delay: reduceMotion ? 0 : 0.04,
                  }}
                />
                <motion.path
                  d="M15.5 8.5l-7 7"
                  stroke={activeColor}
                  initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: reduceMotion ? 0 : drawDuration * 0.8,
                    ease: "easeOut",
                    delay: reduceMotion ? 0 : 0.1,
                  }}
                />
              </motion.g>
            )}

            {status === "warning" && (
              <motion.g
                key="warning-glyph"
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.18 }}
              >
                <motion.path
                  d="M12 7.5v5"
                  stroke={activeColor}
                  initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: reduceMotion ? 0 : drawDuration * 0.8,
                    ease: "easeOut",
                    delay: reduceMotion ? 0 : 0.04,
                  }}
                />
                <motion.circle
                  cx="12"
                  cy="16.5"
                  r="1"
                  fill={activeColor}
                  stroke="none"
                  initial={reduceMotion ? { scale: 1 } : { scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.18,
                    delay: reduceMotion ? 0 : 0.12,
                  }}
                />
              </motion.g>
            )}
          </AnimatePresence>
        </svg>
      </motion.div>

      <Typography as="span" className="sr-only">
        {activeLabel}
      </Typography>
    </div>
  );
}
