"use client";

import type * as React from "react";
import { AlertOctagon, Flame, Trash2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

export type DestructiveSpinnerMode = "inline" | "overlay";
export type DestructiveSpinnerIcon = "flame" | "trash" | "alert";

export interface DestructiveSpinnerProps extends Omit<
  React.ComponentProps<"div">,
  "children"
> {
  /**
   * Rendering layout mode: compact `"inline"` or expansive `"overlay"`.
   * @defaultValue "inline"
   */
  mode?: DestructiveSpinnerMode | undefined;
  /**
   * Center icon for overlay mode.
   * @defaultValue "flame"
   */
  icon?: DestructiveSpinnerIcon | undefined;
  /**
   * Optional status progress messages cycled during overlay operations.
   */
  steps?: readonly string[] | undefined;
  /**
   * Step rotation interval in milliseconds.
   * @defaultValue 1400
   */
  stepInterval?: number | undefined;
  /**
   * Whether to display cycling step messages in overlay mode.
   * @defaultValue true
   */
  showSteps?: boolean | undefined;
  label?: string | undefined;
}

const DEFAULT_PURGE_STEPS: readonly string[] = [
  "Revoking active sessions...",
  "Removing relational records...",
  "Clearing replicated storage blobs...",
  "Invalidating edge cache partitions...",
  "Finalizing cryptographic erasure...",
];

const ICON_MAP = {
  flame: Flame,
  trash: Trash2,
  alert: AlertOctagon,
} as const;

/**
 * High-consequence purge and record erasure loading indicator.
 *
 * Uses counter-rotating segmented arcs and pulsing semantic destructive tokens
 * with optional cycling sequence messages in overlay mode.
 */
export function DestructiveSpinner({
  mode = "inline",
  icon = "flame",
  steps = DEFAULT_PURGE_STEPS,
  stepInterval = 1400,
  showSteps = true,
  label = "Destructive operation in progress",
  className,
  ref,
  ...props
}: DestructiveSpinnerProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (mode !== "overlay" || !showSteps || !steps.length) return;
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % steps.length);
    }, stepInterval);
    return () => clearInterval(interval);
  }, [mode, showSteps, steps.length, stepInterval]);

  if (mode === "inline") {
    return (
      <div
        ref={ref}
        role="status"
        aria-label={label}
        data-slot="spinner"
        data-effect="destructive"
        data-mode="inline"
        className={cn(
          "relative inline-flex size-5 shrink-0 items-center justify-center",
          className,
        )}
        {...props}
      >
        <motion.div
          aria-hidden="true"
          animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 1.2, repeat: Infinity, ease: "linear" }
          }
          className="border-t-destructive-ink border-r-destructive pointer-events-none absolute inset-0 rounded-full border-2 border-transparent"
        />
        <motion.div
          aria-hidden="true"
          animate={reduceMotion ? { rotate: 0 } : { rotate: -360 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.8, repeat: Infinity, ease: "linear" }
          }
          className="border-b-destructive border-l-destructive-ink pointer-events-none absolute inset-0.5 rounded-full border-2 border-transparent opacity-80"
        />
        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? { scale: 1, opacity: 0.3 }
              : { scale: [0.85, 1.35, 0.85], opacity: [0.2, 0.45, 0.2] }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.8, repeat: Infinity, ease: "easeInOut" }
          }
          className="bg-destructive pointer-events-none absolute size-3 rounded-full blur-xs"
        />
        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? { scale: 1, opacity: 1 }
              : { scale: [0.75, 1.2, 0.75], opacity: [0.7, 1, 0.7] }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.8, repeat: Infinity, ease: "easeInOut" }
          }
          className="bg-destructive pointer-events-none relative size-2 rounded-full"
        />
        <Typography as="span" className="sr-only">
          {label}
        </Typography>
      </div>
    );
  }

  const IconComponent = ICON_MAP[icon];

  return (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      data-slot="spinner"
      data-effect="destructive"
      data-mode="overlay"
      className={cn(
        "flex flex-col items-center justify-center gap-5 px-4 py-6 text-center select-none",
        className,
      )}
      {...props}
    >
      <div className="relative flex size-24 items-center justify-center">
        <div
          aria-hidden="true"
          className={cn(
            "bg-destructive-subtle pointer-events-none absolute inset-0 rounded-full blur-xl",
            !reduceMotion && "animate-pulse",
          )}
        />

        <motion.div
          aria-hidden="true"
          animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 4, repeat: Infinity, ease: "linear" }
          }
          className="border-destructive pointer-events-none absolute inset-0 rounded-full border-2 border-dashed opacity-50"
        />

        <motion.div
          aria-hidden="true"
          animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 1.2, repeat: Infinity, ease: "linear" }
          }
          className="border-t-destructive border-r-destructive-ink pointer-events-none absolute -inset-1 rounded-full border-2 border-transparent"
        />

        <motion.div
          aria-hidden="true"
          animate={reduceMotion ? { rotate: 0 } : { rotate: -360 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 1.8, repeat: Infinity, ease: "linear" }
          }
          className="border-b-destructive-ink border-l-destructive pointer-events-none absolute inset-2 rounded-full border-2 border-transparent opacity-80"
        />

        <motion.div
          aria-hidden="true"
          animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 2.2, repeat: Infinity, ease: "linear" }
          }
          className="pointer-events-none absolute inset-3.5 flex items-start justify-center"
        >
          <div className="bg-destructive-ink size-2 rounded-full" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? { scale: 1, opacity: 1 }
              : { scale: [0.92, 1.08, 0.92], opacity: [0.85, 1, 0.85] }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
          }
          className="z-raised bg-destructive-subtle border-destructive text-destructive-ink relative flex size-10 items-center justify-center rounded-full border"
        >
          <IconComponent aria-hidden="true" className="size-5" />
        </motion.div>
      </div>

      {showSteps && steps.length > 0 && (
        <div className="flex max-w-xs flex-col items-center gap-1">
          <Typography
            as="span"
            className="text-destructive-ink font-mono text-xs font-semibold tracking-wider uppercase"
          >
            Purge sequence in progress
          </Typography>
          <Typography
            as="span"
            className="text-foreground-muted flex h-5 items-center text-xs"
          >
            {steps[stepIndex % steps.length]}
          </Typography>
        </div>
      )}

      <Typography as="span" className="sr-only">
        {label}
      </Typography>
    </div>
  );
}
