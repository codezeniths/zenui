"use client";

import type * as React from "react";
import { AlertOctagon, Flame, Trash2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type { LoaderColor } from "../types";
import { resolveLoaderColorTokens } from "./_shared/loader-colors";

export type DestructiveLoaderMode = "inline" | "overlay";
export type DestructiveLoaderIcon = "flame" | "trash" | "alert";

export interface DestructiveLoaderProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color" | "title"
> {
  /**
   * Display mode: compact inline indicator or full overlay workflow status.
   * @defaultValue "overlay"
   */
  mode?: DestructiveLoaderMode | undefined;
  /**
   * Primary headline for the purge operation.
   * @defaultValue "Purging Cloud Assets"
   */
  title?: string | undefined;
  /**
   * Array of sequential status steps cycled during overlay mode.
   */
  steps?: readonly string[] | undefined;
  /**
   * Rotation step interval in milliseconds.
   * @defaultValue 1200
   */
  stepInterval?: number | undefined;
  /**
   * Center icon displayed in overlay mode.
   * @defaultValue "flame"
   */
  icon?: DestructiveLoaderIcon | undefined;
  /**
   * Whether to display cycling step strings in overlay mode.
   * @defaultValue true
   */
  showSteps?: boolean | undefined;
  /**
   * Semantic or categorical color role. Defaults to `"destructive"`.
   * @defaultValue "destructive"
   */
  color?: LoaderColor | undefined;
  /**
   * Accessible status label announced to assistive technology.
   * @defaultValue "Destructive purge in progress"
   */
  label?: string | undefined;
}

const PURGE_STEPS: readonly string[] = [
  "Purging database relations...",
  "Revoking sessions & tokens...",
  "Clearing search index & cache...",
  "Wiping cloud storage media...",
  "Finalizing account erasure...",
];

const ICON_MAP = {
  alert: AlertOctagon,
  flame: Flame,
  trash: Trash2,
} as const;

/**
 * DestructiveLoader: High-consequence purge and account erasure loader effect.
 *
 * Uses CSS-driven high-alert laser arcs, ambient glow halos, counter-rotating
 * segmented rings, and AnimatePresence security step confirmations.
 */
export function DestructiveLoader({
  mode = "overlay",
  title = "Purging Cloud Assets",
  icon = "flame",
  steps = PURGE_STEPS,
  stepInterval = 1200,
  showSteps = true,
  color = "destructive",
  label = "Destructive purge in progress",
  className,
  style,
  ref,
  ...props
}: DestructiveLoaderProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [stepIndex, setStepIndex] = useState(0);
  const tokens = resolveLoaderColorTokens(color, "destructive");

  useEffect(() => {
    if (reduceMotion || mode === "inline" || !showSteps || steps.length < 2) {
      return;
    }
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % steps.length);
    }, stepInterval);
    return () => clearInterval(interval);
  }, [reduceMotion, mode, showSteps, steps.length, stepInterval]);

  const IconComp = ICON_MAP[icon];
  const currentStep = steps[stepIndex % Math.max(steps.length, 1)];

  if (mode === "inline") {
    return (
      <div
        ref={ref}
        role="status"
        aria-label={label}
        data-slot="loader"
        data-effect="destructive"
        data-mode="inline"
        data-color={color}
        className={cn(
          "relative inline-flex size-5 shrink-0 items-center justify-center select-none",
          className,
        )}
        style={style}
        {...props}
      >
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 rounded-full border-2 border-transparent opacity-90",
            !reduceMotion && "zen-loader-conic",
          )}
          style={
            {
              "--loader-spin-duration": "1.2s",
              borderTopColor: tokens.base,
              borderRightColor: tokens.ink,
            } as React.CSSProperties
          }
        />
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0.5 rounded-full border-2 border-transparent",
            !reduceMotion && "zen-loader-conic-reverse",
          )}
          style={
            {
              "--loader-spin-duration": "0.8s",
              borderBottomColor: tokens.ink,
              borderLeftColor: tokens.base,
            } as React.CSSProperties
          }
        />
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none size-2 rounded-full",
            !reduceMotion && "zen-loader-core-pulse-sm",
          )}
          style={
            {
              "--loader-pulse-duration": "0.8s",
              backgroundColor: tokens.base,
              boxShadow: `0 0 8px color-mix(in oklab, ${tokens.base} 70%, transparent)`,
            } as React.CSSProperties
          }
        />
        <Typography as="span" className="sr-only">
          {label}
        </Typography>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      data-slot="loader"
      data-effect="destructive"
      data-mode="overlay"
      data-color={color}
      className={cn(
        "flex flex-col items-center justify-center gap-5 px-4 py-6 text-center select-none",
        className,
      )}
      style={style}
      {...props}
    >
      <div className="relative flex size-24 items-center justify-center">
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 rounded-full opacity-40 blur-xl",
            !reduceMotion && "animate-pulse",
          )}
          style={{ backgroundColor: tokens.subtle }}
        />

        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 rounded-full border-2 border-dashed",
            !reduceMotion && "zen-loader-dash",
          )}
          style={
            {
              "--dash-duration": "3.5s",
              borderColor: `color-mix(in oklab, ${tokens.base} 30%, transparent)`,
            } as React.CSSProperties
          }
        />

        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -inset-1 rounded-full border-2 border-transparent",
            !reduceMotion && "zen-loader-conic",
          )}
          style={
            {
              "--loader-spin-duration": "1.2s",
              borderTopColor: tokens.base,
              borderRightColor: tokens.ink,
              boxShadow: `0 0 12px color-mix(in oklab, ${tokens.base} 55%, transparent)`,
            } as React.CSSProperties
          }
        />

        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-2 rounded-full border-2 border-transparent",
            !reduceMotion && "zen-loader-conic-reverse",
          )}
          style={
            {
              "--loader-spin-duration": "1.8s",
              borderBottomColor: tokens.base,
              borderLeftColor: tokens.ink,
            } as React.CSSProperties
          }
        />

        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-3.5 flex items-start justify-center",
            !reduceMotion && "zen-loader-conic",
          )}
          style={{ "--loader-spin-duration": "2.2s" } as React.CSSProperties}
        >
          <div
            className="size-2 rounded-full"
            style={{
              backgroundColor: tokens.base,
              boxShadow: `0 0 8px color-mix(in oklab, ${tokens.base} 70%, transparent)`,
            }}
          />
        </div>

        <div
          aria-hidden="true"
          className={cn(
            "z-raised relative flex size-10 items-center justify-center rounded-full border",
            !reduceMotion && "zen-loader-core-pulse",
          )}
          style={
            {
              "--loader-pulse-duration": "1.2s",
              backgroundColor: `color-mix(in oklab, ${tokens.subtle} 60%, transparent)`,
              borderColor: `color-mix(in oklab, ${tokens.base} 30%, transparent)`,
              color: tokens.ink,
            } as React.CSSProperties
          }
        >
          <IconComp aria-hidden="true" className="size-5" />
        </div>
      </div>

      <div className="max-w-xs space-y-1.5">
        <Typography
          variant="label"
          className="text-foreground-emphasis block text-base font-semibold"
        >
          {title}
        </Typography>

        {showSteps && steps.length > 0 && (
          <div className="flex h-6 items-center justify-center">
            <motion.div
              key={reduceMotion ? 0 : stepIndex}
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.25 }}
            >
              <Typography
                variant="caption"
                className="font-mono text-xs"
                style={{ color: tokens.ink }}
              >
                {reduceMotion ? steps[0] : currentStep}
              </Typography>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
