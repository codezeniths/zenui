"use client";

import type * as React from "react";
import { Database, Shield, Zap } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type { LoaderColor } from "../types";
import { resolveLoaderColorTokens } from "./_shared/loader-colors";

export type MigrationLoaderMode = "inline" | "overlay";
export type MigrationLoaderIcon = "database" | "zap" | "shield";

export interface MigrationLoaderProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color" | "title"
> {
  /**
   * Display mode: compact inline indicator or full overlay workflow status.
   * @defaultValue "overlay"
   */
  mode?: MigrationLoaderMode | undefined;
  /**
   * Primary headline for the database schema migration.
   * @defaultValue "Migrating Database"
   */
  title?: string | undefined;
  /**
   * Small caution notice rendered under the status steps.
   * @defaultValue "Keep this tab open until it finishes"
   */
  hint?: string | undefined;
  /**
   * Array of sequential migration steps cycled during overlay mode.
   */
  steps?: readonly string[] | undefined;
  /**
   * Rotation step interval in milliseconds.
   * @defaultValue 1200
   */
  stepInterval?: number | undefined;
  /**
   * Center icon displayed in overlay mode.
   * @defaultValue "database"
   */
  icon?: MigrationLoaderIcon | undefined;
  /**
   * Whether to display cycling step strings in overlay mode.
   * @defaultValue true
   */
  showSteps?: boolean | undefined;
  /**
   * Semantic or categorical color role. Defaults to `"warning"`.
   * @defaultValue "warning"
   */
  color?: LoaderColor | undefined;
  /**
   * Accessible status label announced to assistive technology.
   * @defaultValue "Database migration in progress"
   */
  label?: string | undefined;
}

const MIGRATION_STEPS: readonly string[] = [
  "Locking write access...",
  "Backing up current schema...",
  "Applying migrations...",
  "Verifying data integrity...",
  "Releasing locks...",
];

const ICON_MAP = {
  database: Database,
  shield: Shield,
  zap: Zap,
} as const;

/**
 * MigrationLoader: Database schema migration and maintenance hazard loader effect.
 *
 * Uses CSS-driven radar sweep, hazard dashed orbits, counter-rotating arcs,
 * AnimatePresence status step cycling, and caution notices.
 */
export function MigrationLoader({
  mode = "overlay",
  title = "Migrating Database",
  hint = "Keep this tab open until it finishes",
  icon = "database",
  steps = MIGRATION_STEPS,
  stepInterval = 1200,
  showSteps = true,
  color = "warning",
  label = "Database migration in progress",
  className,
  style,
  ref,
  ...props
}: MigrationLoaderProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [stepIndex, setStepIndex] = useState(0);
  const tokens = resolveLoaderColorTokens(color, "warning");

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
        data-effect="migration"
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
              "--loader-pulse-duration": "0.7s",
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
      data-effect="migration"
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

        {/* Rotating SVG radar sweep (layered wedges avoid conic-gradient literal) */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 overflow-hidden rounded-full",
            !reduceMotion && "zen-loader-radar",
          )}
          style={
            {
              "--radar-duration": "2.4s",
              color: tokens.base,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 100 100" className="size-full">
            <path
              d="M50 50 L50 0 A50 50 0 0 0 3 31 Z"
              fill="currentColor"
              opacity="0.08"
            />
            <path
              d="M50 50 L50 0 A50 50 0 0 0 15 15 Z"
              fill="currentColor"
              opacity="0.14"
            />
            <path
              d="M50 50 L50 0 A50 50 0 0 0 32 3 Z"
              fill="currentColor"
              opacity="0.22"
            />
          </svg>
        </div>

        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 rounded-full border-2 border-dashed",
            !reduceMotion && "zen-loader-dash",
          )}
          style={
            {
              "--dash-duration": "6s",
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

        {hint && (
          <Typography
            variant="caption"
            className="text-foreground-subtle mt-1 block text-xs"
          >
            {hint}
          </Typography>
        )}
      </div>
    </div>
  );
}
