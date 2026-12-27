"use client";

import type * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { useMemo } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  ProgressBarVariant,
  ProgressLoaderStatus,
  ProgressLoaderTint,
  ProgressStep,
} from "../types";
import { getStepStatus } from "../multi-step-loader";
import { ProgressBar } from "../progress-bar";
import { StepRow } from "../step-row";
import { usePrefersReducedMotion } from "../../../_shared/use-prefers-reduced-motion";

export interface AscendingStepLoaderProps extends React.ComponentProps<"div"> {
  /** Ordered workflow steps. */
  steps: ProgressStep[];
  /** Zero-based index of the currently active step. */
  currentStepIndex: number;
  /** Overall execution status. @defaultValue "loading" */
  status?: ProgressLoaderStatus | undefined;
  /** Optional explicit overall progress percentage (0–100). */
  progressPercentage?: number | undefined;
  /** Optional intra-step progress percentage (0–100). */
  stepProgress?: number | undefined;
  /** Progress bar treatment. @defaultValue "linear" */
  variant?: ProgressBarVariant | undefined;
  /** Semantic or categorical tint role. @defaultValue "primary" */
  tint?: ProgressLoaderTint | undefined;
  /** Optional block count when `variant="blocks"`. */
  totalBlocks?: number | undefined;
  /** Optional error headline shown when `status="error"`. */
  errorMessage?: string | undefined;
  /** Additional classes for the ascending stage container. */
  stageClassName?: string | undefined;
}

/**
 * Multi-step ascending checklist stage that stacks completed steps into a
 * faded history deck above the elevated active step card.
 */
export function AscendingStepLoader({
  ref,
  steps,
  currentStepIndex,
  status = "loading",
  progressPercentage,
  stepProgress,
  variant = "linear",
  tint = "primary",
  totalBlocks,
  errorMessage,
  className,
  stageClassName,
  style,
  ...props
}: AscendingStepLoaderProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const activeStep = steps[currentStepIndex];
  const totalSteps = steps.length;
  const completedSteps = steps.slice(0, currentStepIndex);

  const computedPercentage = useMemo(() => {
    if (progressPercentage !== undefined) {
      return Math.min(100, Math.max(0, Math.round(progressPercentage)));
    }
    if (totalSteps === 0) return 0;
    if (status === "success") return 100;
    const intra = stepProgress !== undefined ? stepProgress / 100 : 0.4;
    const raw =
      status === "error"
        ? (currentStepIndex / totalSteps) * 100
        : ((currentStepIndex + intra) / totalSteps) * 100;
    return Math.min(100, Math.max(0, Math.round(raw)));
  }, [progressPercentage, totalSteps, status, currentStepIndex, stepProgress]);

  const headerTitle = useMemo(() => {
    if (status === "error") {
      return errorMessage ?? `${activeStep?.label ?? "Process"} failed`;
    }
    if (status === "success") {
      return "Process Complete";
    }
    return activeStep?.label ? `${activeStep.label}...` : "Working...";
  }, [status, errorMessage, activeStep]);

  return (
    <div
      ref={ref}
      data-slot="ascending-step-stage"
      data-status={status}
      data-tint={tint}
      data-reduced-motion={shouldReduceMotion ? "true" : undefined}
      className={cn(
        "text-foreground flex w-full max-w-md flex-col font-sans select-none",
        className,
      )}
      style={style}
      {...props}
    >
      {/* Top Synchronized Progress Header */}
      <div className="mb-4 flex w-full flex-col gap-2.5">
        <div className="flex items-center justify-between gap-3">
          <Typography<"span">
            as="span"
            className="text-foreground-emphasis truncate text-sm font-semibold tracking-tight"
          >
            {headerTitle}
          </Typography>
          <Typography<"span">
            as="span"
            className="text-foreground-muted shrink-0 font-mono text-xs font-bold tabular-nums"
          >
            {computedPercentage}%
          </Typography>
        </div>

        <ProgressBar
          value={computedPercentage}
          variant={variant}
          tint={tint}
          totalBlocks={totalBlocks}
          aria-label={headerTitle}
        />
      </div>

      {/* Ascending Card Stage Canvas */}
      <div
        className={cn(
          "bg-section border-line relative flex min-h-60 w-full flex-col justify-end gap-3 overflow-hidden rounded-2xl border p-4",
          stageClassName,
        )}
      >
        {/* Upper History Deck (faded completed steps) */}
        <div
          data-slot="history-deck"
          className="mb-auto flex w-full flex-col gap-2 transition-opacity duration-300"
        >
          {completedSteps.length > 0 && (
            <div className="flex w-full flex-col gap-1.5">
              {completedSteps.slice(-3).map((prevStep, pIdx, arr) => {
                const depth = arr.length - 1 - pIdx;
                const opacityClass =
                  depth === 0
                    ? "opacity-75"
                    : depth === 1
                      ? "opacity-55"
                      : "opacity-35";

                return (
                  <motion.div
                    key={prevStep.id}
                    layout={!shouldReduceMotion}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.35, ease: "easeOut" }
                    }
                    className={cn(
                      "bg-card border-line text-card-foreground-muted pointer-events-none flex items-center gap-2.5 rounded-lg border px-3 py-2 text-xs transition-all",
                      opacityClass,
                    )}
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="text-emerald-ink size-3.5 shrink-0"
                    />
                    <Typography<"span"> as="span" className="truncate">
                      {prevStep.label}
                    </Typography>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* Elevated Active Step Card or Terminal Success State */}
        <div className="relative w-full">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="ascending-success-card"
                data-slot="active-step-card"
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, scale: 0.96, y: 24 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96, y: -24 }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { damping: 24, stiffness: 260, type: "spring" }
                }
                className="bg-card border-emerald relative w-full overflow-hidden rounded-xl border p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-emerald-subtle text-emerald-ink shrink-0 rounded-full p-2">
                    <CheckCircle2 aria-hidden="true" className="size-5" />
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <Typography<"span">
                      as="span"
                      className="text-foreground-emphasis text-sm font-semibold"
                    >
                      Workflow Succeeded
                    </Typography>
                    <Typography<"span">
                      as="span"
                      className="text-foreground-muted mt-0.5 text-xs"
                    >
                      All {totalSteps} phases executed cleanly.
                    </Typography>
                  </div>
                </div>
              </motion.div>
            ) : activeStep ? (
              <motion.div
                key={activeStep.id}
                data-slot="active-step-card"
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, scale: 0.95, y: 36 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0.4, scale: 0.96, y: -48 }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { damping: 24, stiffness: 260, type: "spring" }
                }
                className="bg-card border-control z-surface relative w-full overflow-hidden rounded-xl border p-4"
              >
                <StepRow
                  step={activeStep}
                  status={getStepStatus(
                    currentStepIndex,
                    currentStepIndex,
                    status,
                  )}
                  stepProgress={stepProgress}
                  tint={tint}
                />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
