"use client";

import type * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "#components/panels/collapsible";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  CircularProgressLoader,
  type CircularProgressLoaderVariant,
} from "./circular-progress-loader";
import {
  LiquidWaveProgressLoader,
  type LiquidWaveProgressLoaderShape,
  type LiquidWaveProgressLoaderVariant,
} from "./liquid-wave-progress-loader";
import type {
  MultiStepLayoutMode,
  ProgressBarAppearance,
  ProgressBlockSpacing,
  ProgressCounterMode,
  ProgressIndicatorKind,
  ProgressLoaderStatus,
  ProgressLoaderTint,
  ProgressOverlayMode,
  ProgressStep,
  StepStatus,
} from "../types";
import {
  useStepProgress,
  type UseStepProgressOptions,
} from "../_shared/use-step-progress";
import { BlurProgressCount } from "../_shared/blur-count";
import { ProgressBar } from "../progress-bar";
import { StepRow } from "../_shared/step-row";
import { TINT_COLOR_MAP } from "../_shared/tint-colors";
import { usePrefersReducedMotion } from "../../../_shared/use-prefers-reduced-motion";

export { StepRow, useStepProgress };
export type { UseStepProgressOptions };

export interface MultiStepLoaderProps extends React.ComponentProps<"div"> {
  /** Ordered workflow steps. */
  steps: ProgressStep[];
  /** Zero-based index of the active step. */
  currentStepIndex: number;
  /** Overall execution status. @defaultValue "loading" */
  status?: ProgressLoaderStatus | undefined;
  /** Optional explicit overall progress percentage (0–100). */
  progressPercentage?: number | undefined;
  /** Optional intra-step progress percentage (0–100). */
  stepProgress?: number | undefined;
  /** Layout mode for rendering phases. @defaultValue "list" */
  mode?: MultiStepLayoutMode | undefined;
  /** Interchangeable built-in progress indicator. @defaultValue "linear" */
  indicator?: ProgressIndicatorKind | undefined;
  /** Optional custom indicator renderer replacing the built-in indicator. */
  renderIndicator?: ((percentage: number) => React.ReactNode) | undefined;
  /** Backwards-compatible bar variant shortcut when `indicator` is omitted. */
  variant?: "linear" | "blocks" | undefined;
  /** Visual fill treatment for linear/blocks indicators. @defaultValue "solid" */
  appearance?: ProgressBarAppearance | undefined;
  /** Semantic or categorical tint role. @defaultValue "primary" */
  tint?: ProgressLoaderTint | undefined;
  /** Block count when using the `blocks` indicator. */
  totalBlocks?: number | undefined;
  /** Block gap preset when using the `blocks` indicator. */
  blockSpacing?: ProgressBlockSpacing | undefined;
  /** Ring finish when using the `circular` indicator. @defaultValue "glow" */
  circularVariant?: CircularProgressLoaderVariant | undefined;
  /** Vessel finish when using the `liquid-wave` indicator. @defaultValue "liquid-glass" */
  liquidVariant?: LiquidWaveProgressLoaderVariant | undefined;
  /** Vessel shape when using the `liquid-wave` indicator. @defaultValue "circle" */
  liquidShape?: LiquidWaveProgressLoaderShape | undefined;
  /** Numeric header readout treatment (`static` or optical velocity `blur`). @defaultValue "static" */
  counter?: ProgressCounterMode | undefined;
  /** Optional modal framing wrapping the loader in a container or fullscreen overlay. @defaultValue false */
  overlay?: ProgressOverlayMode | undefined;
  /** Optional dismissal callback fired on Escape key when `overlay="fullscreen"`. */
  onClose?: (() => void) | undefined;
  /** Optional custom class for the ascending viewport stage. */
  stageClassName?: string | undefined;
  /** Optional error headline shown when `status="error"`. */
  errorMessage?: string | undefined;
  /** Additional classes for the inner overlay card when `overlay` is set. */
  overlayContentClassName?: string | undefined;
}

export function getStepStatus(
  index: number,
  currentStepIndex: number,
  status: ProgressLoaderStatus,
): StepStatus {
  if (status === "success") return "done";
  if (status === "error" && index === currentStepIndex) return "error";
  if (index < currentStepIndex) return "done";
  if (index === currentStepIndex) return "active";
  return "pending";
}

// Critically-damped spring for smooth non-jittery ascension and stacking.
const ASCEND_ENTER_SPRING = {
  damping: 28,
  mass: 0.9,
  stiffness: 260,
  type: "spring" as const,
};

const ASCEND_EXIT_TRANSITION = {
  duration: 0.22,
  ease: [0.32, 0, 0.67, 0] as const,
};

const STACK_SPRING = {
  damping: 28,
  mass: 0.85,
  stiffness: 280,
  type: "spring" as const,
};

/**
 * Unified multi-step workflow progress loader with 4 interchangeable layout
 * modes (`list`, `drawer`, `stack`, `ascending`), 4 built-in progress
 * indicators (`linear`, `blocks`, `circular`, `liquid-wave`) plus custom
 * `renderIndicator` support, optional optical blur counter, and optional
 * container/fullscreen modal overlay framing.
 */
export function MultiStepLoader({
  ref,
  steps,
  currentStepIndex,
  status = "loading",
  progressPercentage,
  stepProgress,
  mode = "list",
  indicator,
  renderIndicator,
  variant = "linear",
  appearance = "solid",
  tint = "primary",
  totalBlocks,
  blockSpacing,
  circularVariant = "glow",
  liquidVariant = "liquid-glass",
  liquidShape = "circle",
  counter = "static",
  overlay = false,
  onClose,
  stageClassName,
  errorMessage,
  overlayContentClassName,
  className,
  style,
  ...props
}: MultiStepLoaderProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [historyExpanded, setHistoryExpanded] = useState(false);
  const historyListRef = useRef<HTMLDivElement>(null);

  const isFullscreenOverlay = overlay === "fullscreen";

  useEffect(() => {
    if (!isFullscreenOverlay || !onClose) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreenOverlay, onClose]);

  const totalSteps = steps.length;
  const safeStepIndex =
    totalSteps === 0
      ? 0
      : Math.min(Math.max(0, currentStepIndex), totalSteps - 1);
  const activeStep = steps[safeStepIndex];
  const activeTint =
    TINT_COLOR_MAP[tint ?? "primary"] ?? TINT_COLOR_MAP.primary;

  const resolvedIndicator: ProgressIndicatorKind | "custom" = renderIndicator
    ? "custom"
    : (indicator ?? variant);

  const isRadialHeader =
    resolvedIndicator === "circular" ||
    resolvedIndicator === "liquid-wave" ||
    resolvedIndicator === "custom";

  const computedPercentage = useMemo(() => {
    if (progressPercentage !== undefined) {
      return Math.min(100, Math.max(0, Math.round(progressPercentage)));
    }
    if (totalSteps === 0) return 0;
    if (status === "success") return 100;
    const intra = stepProgress !== undefined ? stepProgress / 100 : 0.4;
    const raw =
      status === "error"
        ? (safeStepIndex / totalSteps) * 100
        : ((safeStepIndex + intra) / totalSteps) * 100;
    return Math.min(100, Math.max(0, Math.round(raw)));
  }, [progressPercentage, totalSteps, status, safeStepIndex, stepProgress]);

  const headerTitle = useMemo(() => {
    if (status === "error") {
      return errorMessage ?? `${activeStep?.label ?? "Process"} failed`;
    }
    if (status === "success") {
      return "Process Complete";
    }
    return activeStep?.label ? `${activeStep.label}...` : "Working...";
  }, [status, errorMessage, activeStep]);

  const headerSubtitle = useMemo(() => {
    if (status === "error") {
      return `Stopped on step ${Math.min(safeStepIndex + 1, totalSteps)} of ${totalSteps}`;
    }
    if (status === "success") {
      return `All ${totalSteps} phases completed`;
    }
    if (totalSteps === 0) return undefined;
    return `Step ${safeStepIndex + 1} of ${totalSteps}`;
  }, [status, safeStepIndex, totalSteps]);

  const renderPercentage = () => {
    if (counter === "blur") {
      return (
        <BlurProgressCount
          value={computedPercentage}
          unit="%"
          tint={appearance === "tinted" ? tint : undefined}
          className="shrink-0 font-mono text-xs font-bold"
          unitClassName="text-xs"
        />
      );
    }
    return (
      <Typography<"span">
        as="span"
        className="text-foreground-muted shrink-0 font-mono text-xs font-bold tabular-nums"
      >
        {computedPercentage}%
      </Typography>
    );
  };

  const renderHeaderIndicator = () => {
    if (renderIndicator) {
      return renderIndicator(computedPercentage);
    }
    if (resolvedIndicator === "custom") {
      return null;
    }
    if (resolvedIndicator === "circular") {
      return (
        <CircularProgressLoader
          value={computedPercentage}
          size="sm"
          tint={tint}
          variant={circularVariant}
          showValue
          aria-label={headerTitle}
        />
      );
    }
    if (resolvedIndicator === "liquid-wave") {
      return (
        <LiquidWaveProgressLoader
          value={computedPercentage}
          size="sm"
          tint={tint}
          variant={liquidVariant}
          shape={liquidShape}
          showValue
          aria-label={headerTitle}
        />
      );
    }
    return (
      <ProgressBar
        value={computedPercentage}
        variant={resolvedIndicator}
        appearance={appearance}
        tint={tint}
        totalBlocks={totalBlocks}
        blockSpacing={blockSpacing}
        aria-label={headerTitle}
      />
    );
  };

  const completedSteps =
    status === "success" ? steps : steps.slice(0, safeStepIndex);
  const showHistoryToggle =
    completedSteps.length > 3 ||
    (status === "success" && completedSteps.length > 0);
  const isHistoryOpen = historyExpanded && showHistoryToggle;

  useEffect(() => {
    if (mode !== "ascending" || isHistoryOpen) return;
    const el = historyListRef.current;
    if (!el) return;
    if (typeof el.scrollTo === "function") {
      el.scrollTo({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        top: el.scrollHeight,
      });
    } else {
      el.scrollTop = el.scrollHeight;
    }
  }, [completedSteps.length, isHistoryOpen, mode, shouldReduceMotion]);

  const content = (
    <div
      ref={ref}
      data-slot="multi-step-loader"
      data-mode={mode}
      data-indicator={resolvedIndicator}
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
      {/* ── Synchronized Header & Interchangeable Indicator ── */}
      {isRadialHeader ? (
        <div className="mb-4 flex w-full items-center gap-4">
          <div className="shrink-0">{renderHeaderIndicator()}</div>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <Typography<"span">
              as="span"
              className="text-foreground-emphasis truncate text-sm font-semibold tracking-tight"
            >
              {headerTitle}
            </Typography>
            {headerSubtitle ? (
              <Typography<"span">
                as="span"
                className="text-foreground-muted text-xs"
              >
                {headerSubtitle}
              </Typography>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="mb-3.5 flex w-full flex-col gap-2.5">
          <div className="flex items-center justify-between gap-3">
            <Typography<"span">
              as="span"
              className="text-foreground-emphasis truncate text-sm font-semibold tracking-tight"
            >
              {headerTitle}
            </Typography>
            {renderPercentage()}
          </div>
          {renderHeaderIndicator()}
        </div>
      )}

      {/* ── Mode 1: List ── */}
      {mode === "list" && (
        <div className="divide-line flex w-full flex-col gap-0.5 divide-y">
          {steps.map((step, idx) => (
            <StepRow
              key={step.id}
              step={step}
              status={getStepStatus(idx, safeStepIndex, status)}
              stepProgress={idx === safeStepIndex ? stepProgress : undefined}
              tint={tint}
              appearance={appearance}
            />
          ))}
        </div>
      )}

      {/* ── Mode 2: Drawer (Focused Active Card + Collapsible Completed History) ── */}
      {mode === "drawer" && (
        <div className="bg-section text-section-foreground border-line flex w-full flex-col overflow-hidden rounded-xl border">
          {status === "success" ? (
            <div className="p-4">
              <div className="text-emerald-ink flex items-center gap-2.5">
                <CheckCircle2
                  aria-hidden="true"
                  className="size-5"
                  strokeWidth={2}
                />
                <Typography<"span">
                  as="span"
                  className="text-section-foreground text-sm font-semibold"
                >
                  All {totalSteps} phases completed
                </Typography>
              </div>
            </div>
          ) : activeStep ? (
            <div className="p-3.5">
              <StepRow
                step={activeStep}
                status={status === "error" ? "error" : "active"}
                stepProgress={stepProgress}
                tint={tint}
                appearance={appearance}
              />
            </div>
          ) : null}

          {completedSteps.length > 0 && (
            <Collapsible
              open={drawerOpen}
              onOpenChange={setDrawerOpen}
              className="border-line border-t"
            >
              <CollapsibleTrigger asChild>
                <Button
                  variant="unstyled"
                  size="unstyled"
                  type="button"
                  className="group text-section-foreground-muted hover:bg-highlight focus-visible:outline-halo flex w-full cursor-pointer items-center justify-between px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2"
                >
                  <Typography<"span"> as="span">
                    {completedSteps.length} completed step
                    {completedSteps.length > 1 ? "s" : ""}
                  </Typography>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "size-3.5 transition-transform duration-200",
                      drawerOpen && "rotate-180",
                    )}
                  />
                </Button>
              </CollapsibleTrigger>

              <CollapsibleContent className="overflow-hidden px-3.5 pb-2.5">
                <div className="divide-line flex flex-col divide-y pt-1">
                  {completedSteps.map((prevStep) => (
                    <StepRow
                      key={prevStep.id}
                      step={prevStep}
                      status="done"
                      tint={tint}
                      appearance={appearance}
                    />
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>
          )}
        </div>
      )}

      {/* ── Mode 3: Stack (Smooth Progressive Reveal) ── */}
      {mode === "stack" && (
        <div className="bg-section text-section-foreground border-line flex w-full flex-col gap-1 rounded-xl border p-3">
          {steps.map((step, idx) => {
            const isVisible = status === "success" || idx <= safeStepIndex;
            if (!isVisible) return null;

            return (
              <motion.div
                key={step.id}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, scale: 0.98, y: 12 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={shouldReduceMotion ? { duration: 0 } : STACK_SPRING}
                className="w-full"
              >
                <StepRow
                  step={step}
                  status={getStepStatus(idx, safeStepIndex, status)}
                  stepProgress={
                    idx === safeStepIndex ? stepProgress : undefined
                  }
                  tint={tint}
                  appearance={appearance}
                />
              </motion.div>
            );
          })}
        </div>
      )}

      {/* ── Mode 4: Ascending (Two-Zone Non-Overlapping History Deck + Elevated Active Card) ── */}
      {mode === "ascending" && (
        <div
          data-slot="ascending-step-stage"
          className={cn(
            "bg-section border-line flex min-h-72 w-full flex-col justify-between gap-4 overflow-hidden rounded-2xl border p-4",
            stageClassName,
          )}
        >
          {/* Zone 1: Completed History Deck (scrollable & expandable, never drops completed steps) */}
          <div
            data-slot="history-deck"
            className="flex min-h-0 flex-1 flex-col justify-end gap-2"
          >
            {showHistoryToggle ? (
              <Button
                variant="unstyled"
                size="unstyled"
                type="button"
                aria-expanded={isHistoryOpen}
                onClick={() => setHistoryExpanded((prev) => !prev)}
                className="text-section-foreground-muted hover:text-foreground-emphasis focus-visible:outline-halo flex w-full cursor-pointer items-center justify-between rounded-md px-1.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2"
              >
                <Typography<"span"> as="span">
                  {isHistoryOpen
                    ? "Collapse completed steps"
                    : `${completedSteps.length} completed step${completedSteps.length > 1 ? "s" : ""}`}
                </Typography>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-3.5 transition-transform duration-200",
                    isHistoryOpen && "rotate-180",
                  )}
                />
              </Button>
            ) : null}

            <div
              ref={historyListRef}
              className={cn(
                "flex flex-col gap-1.5",
                isHistoryOpen ? "overflow-visible" : "max-h-32 overflow-y-auto",
              )}
            >
              <AnimatePresence initial={false}>
                {completedSteps.map((prevStep, pIdx, arr) => {
                  const depth = arr.length - 1 - pIdx;
                  const targetOpacity = isHistoryOpen
                    ? 1
                    : depth === 0
                      ? 0.92
                      : depth === 1
                        ? 0.72
                        : 0.56;
                  const targetScale = isHistoryOpen
                    ? 1
                    : depth === 0
                      ? 1
                      : depth === 1
                        ? 0.98
                        : 0.96;

                  return (
                    <motion.div
                      key={prevStep.id}
                      data-slot="history-step-card"
                      data-depth={depth}
                      initial={
                        shouldReduceMotion
                          ? false
                          : { opacity: 0, scale: 0.94, y: 16 }
                      }
                      animate={{
                        opacity: targetOpacity,
                        scale: targetScale,
                        y: 0,
                      }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : {
                              opacity: 0,
                              scale: 0.92,
                              transition: ASCEND_EXIT_TRANSITION,
                              y: -12,
                            }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : ASCEND_ENTER_SPRING
                      }
                      style={{ transformOrigin: "center bottom" }}
                      className={cn(
                        "bg-card border-line text-card-foreground-muted flex shrink-0 rounded-lg border px-3 text-xs will-change-transform",
                        isHistoryOpen ? "py-2" : "h-9 items-center gap-2.5",
                      )}
                    >
                      {isHistoryOpen ? (
                        <StepRow
                          step={prevStep}
                          status="done"
                          tint={tint}
                          appearance={appearance}
                          className="py-0"
                        />
                      ) : (
                        <>
                          <CheckCircle2
                            aria-hidden="true"
                            className={cn(
                              "size-3.5 shrink-0",
                              status === "success"
                                ? "text-emerald-ink"
                                : activeTint.text,
                            )}
                          />
                          <Typography<"span"> as="span" className="truncate">
                            {prevStep.label}
                          </Typography>
                        </>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Zone 2: Dedicated Opaque Active Step Card Slot (zero overlap with history deck) */}
          <div className="z-raised relative shrink-0 overflow-hidden rounded-xl">
            <AnimatePresence mode="popLayout" initial={false}>
              {status === "success" ? (
                <motion.div
                  key="ascending-success-card"
                  data-slot="active-step-card"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, scale: 0.95, y: 26 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.9,
                          transition: ASCEND_EXIT_TRANSITION,
                          y: -28,
                        }
                  }
                  transition={
                    shouldReduceMotion ? { duration: 0 } : ASCEND_ENTER_SPRING
                  }
                  className="bg-card border-emerald shadow-float w-full rounded-xl border p-4 will-change-transform"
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
                      : { opacity: 0, scale: 0.95, y: 26 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.9,
                          transition: ASCEND_EXIT_TRANSITION,
                          y: -28,
                        }
                  }
                  transition={
                    shouldReduceMotion ? { duration: 0 } : ASCEND_ENTER_SPRING
                  }
                  className="bg-card border-control shadow-float w-full rounded-xl border p-4 will-change-transform"
                >
                  <StepRow
                    step={activeStep}
                    status={getStepStatus(safeStepIndex, safeStepIndex, status)}
                    stepProgress={stepProgress}
                    tint={tint}
                    appearance={appearance}
                    className="py-0"
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );

  if (overlay === "container" || overlay === "fullscreen") {
    return (
      <div
        role={isFullscreenOverlay ? "dialog" : "status"}
        aria-modal={isFullscreenOverlay ? true : undefined}
        aria-label={headerTitle}
        data-slot="progress-overlay"
        data-scope={overlay}
        data-reduced-motion={shouldReduceMotion ? "true" : undefined}
        className={cn(
          "bg-scrim flex items-center justify-center p-4 transition-colors duration-200",
          isFullscreenOverlay
            ? "z-dialog fixed inset-0 backdrop-blur-md"
            : "z-surface absolute inset-0 backdrop-blur-sm",
        )}
        style={isFullscreenOverlay ? undefined : { borderRadius: "inherit" }}
      >
        {shouldReduceMotion ? (
          <div
            data-slot="progress-overlay-content"
            className={cn(
              "border-line bg-card text-card-foreground shadow-dialog w-full max-w-md rounded-2xl border p-6",
              overlayContentClassName,
            )}
          >
            {content}
          </div>
        ) : (
          <motion.div
            data-slot="progress-overlay-content"
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "border-line bg-card text-card-foreground shadow-dialog w-full max-w-md rounded-2xl border p-6",
              overlayContentClassName,
            )}
          >
            {content}
          </motion.div>
        )}
      </div>
    );
  }

  return content;
}
