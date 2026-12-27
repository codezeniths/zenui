"use client";

import type * as React from "react";
import { Check, Rocket, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type { LoaderColor } from "../types";
import { resolveLoaderColorTokens } from "./_shared/loader-colors";

export type DeployLoaderMode = "inline" | "overlay";
export type DeployLoaderIcon = "rocket" | "check" | "sparkles";

export interface DeployLoaderProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color" | "title"
> {
  /**
   * Display mode: compact inline indicator or full overlay workflow status.
   * @defaultValue "overlay"
   */
  mode?: DeployLoaderMode | undefined;
  /**
   * Primary headline for the deployment workflow.
   * @defaultValue "Deploying Project"
   */
  title?: string | undefined;
  /**
   * Array of sequential deployment steps cycled during overlay mode.
   */
  steps?: readonly string[] | undefined;
  /**
   * Rotation step interval in milliseconds.
   * @defaultValue 1200
   */
  stepInterval?: number | undefined;
  /**
   * Center icon displayed in overlay mode.
   * @defaultValue "rocket"
   */
  icon?: DeployLoaderIcon | undefined;
  /**
   * Whether to display cycling step strings in overlay mode.
   * @defaultValue true
   */
  showSteps?: boolean | undefined;
  /**
   * Semantic or categorical color role. Defaults to `"success"`.
   * @defaultValue "success"
   */
  color?: LoaderColor | undefined;
  /**
   * Accessible status label announced to assistive technology.
   * @defaultValue "Deployment in progress"
   */
  label?: string | undefined;
}

const DEPLOY_STEPS: readonly string[] = [
  "Building production bundle...",
  "Running health checks...",
  "Provisioning edge infrastructure...",
  "Propagating to CDN network...",
  "Finalizing deployment...",
];

const ICON_MAP = {
  check: Check,
  rocket: Rocket,
  sparkles: Sparkles,
} as const;

/**
 * DeployLoader: Production deployment workflow loader effect.
 *
 * Uses CSS-driven counter-rotating laser arcs, ambient glow halos,
 * orbiting telemetry particles, and AnimatePresence status step cycling.
 */
export function DeployLoader({
  mode = "overlay",
  title = "Deploying Project",
  icon = "rocket",
  steps = DEPLOY_STEPS,
  stepInterval = 1200,
  showSteps = true,
  color = "success",
  label = "Deployment in progress",
  className,
  style,
  ref,
  ...props
}: DeployLoaderProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [stepIndex, setStepIndex] = useState(0);
  const tokens = resolveLoaderColorTokens(color, "success");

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
        data-effect="deploy"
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
      data-effect="deploy"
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
            !reduceMotion && "zen-loader-dash-reverse",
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
