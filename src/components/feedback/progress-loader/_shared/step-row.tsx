"use client";

import { AlertCircle, CheckCircle2, CircleDashed, Loader2 } from "lucide-react";
import { motion, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  ProgressBarAppearance,
  ProgressLoaderTint,
  ProgressStep,
  StepStatus,
} from "../types";
import { TINT_COLOR_MAP } from "./tint-colors";
import { usePrefersReducedMotion } from "../../../_shared/use-prefers-reduced-motion";

export interface StepRowProps extends React.HTMLAttributes<HTMLDivElement> {
  step: ProgressStep;
  status: StepStatus;
  stepProgress?: number | undefined;
  tint?: ProgressLoaderTint | undefined;
  appearance?: ProgressBarAppearance | undefined;
  compact?: boolean | undefined;
  className?: string | undefined;
}

const MICRO_SPRING_CONFIG = {
  damping: 18,
  mass: 1,
  stiffness: 45,
};

export function StepRow({
  step,
  status,
  stepProgress,
  tint = "primary",
  appearance = "solid",
  compact = false,
  className,
  ...props
}: StepRowProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const activeTint =
    TINT_COLOR_MAP[tint ?? "primary"] ?? TINT_COLOR_MAP.primary;
  const clampedStepProgress =
    stepProgress !== undefined
      ? Math.min(100, Math.max(0, Math.round(stepProgress)))
      : undefined;

  const microSpring = useSpring(clampedStepProgress ?? 0, MICRO_SPRING_CONFIG);
  const microScaleX = useTransform(microSpring, (v) =>
    Math.max(0, Math.min(1, v / 100)),
  );

  useEffect(() => {
    if (clampedStepProgress === undefined) return;
    if (shouldReduceMotion) {
      microSpring.jump(clampedStepProgress);
    } else {
      microSpring.set(clampedStepProgress);
    }
  }, [clampedStepProgress, microSpring, shouldReduceMotion]);

  const secondaryCopy = step.detail ?? step.description;
  const microFillClass =
    appearance === "tinted" ? activeTint.tintedFillClass : activeTint.fillClass;

  const renderIcon = () => {
    if (step.icon) return step.icon;

    switch (status) {
      case "active":
        return (
          <Loader2
            aria-hidden="true"
            data-slot="step-icon-active"
            strokeWidth={2}
            className={cn(
              "size-4.5 animate-spin motion-reduce:animate-none",
              activeTint.text,
            )}
          />
        );
      case "done":
        return (
          <CheckCircle2
            aria-hidden="true"
            data-slot="step-icon-done"
            strokeWidth={2}
            className="text-emerald-ink size-4.5"
          />
        );
      case "error":
        return (
          <AlertCircle
            aria-hidden="true"
            data-slot="step-icon-error"
            strokeWidth={2}
            className="text-destructive-ink size-4.5"
          />
        );
      case "pending":
      default:
        return (
          <CircleDashed
            aria-hidden="true"
            data-slot="step-icon-pending"
            strokeWidth={1.75}
            className="text-foreground-faint size-4.5"
          />
        );
    }
  };

  return (
    <div
      data-slot="step-row"
      data-status={status}
      className={cn(
        "flex w-full items-start gap-3 font-sans transition-opacity duration-300 select-none",
        compact ? "py-1.5" : "py-2",
        status === "pending" && "opacity-55",
        className,
      )}
      {...props}
    >
      <div className="mt-0.5 shrink-0">{renderIcon()}</div>

      <div className="flex min-w-0 flex-1 flex-col">
        <Typography<"span">
          as="span"
          className={cn(
            "text-sm tracking-tight transition-colors duration-200",
            status === "active" && "text-foreground-emphasis font-semibold",
            status === "done" &&
              "text-foreground-muted decoration-line line-through",
            status === "error" && "text-destructive-ink font-semibold",
            status === "pending" && "text-foreground-subtle",
          )}
        >
          {step.label}
        </Typography>

        {!compact && secondaryCopy ? (
          <Typography<"span">
            as="span"
            className="text-foreground-muted mt-0.5 truncate text-xs"
          >
            {secondaryCopy}
          </Typography>
        ) : null}

        {!compact &&
        status === "active" &&
        clampedStepProgress !== undefined ? (
          <div
            data-slot="step-micro-progress"
            className={cn(
              "border-line mt-2 h-1 w-full overflow-hidden rounded-full border",
              appearance === "tinted" ? activeTint.tintedTrack : "bg-inset",
            )}
          >
            <motion.div
              className={cn(
                "h-full w-full origin-left rounded-full will-change-transform",
                microFillClass,
              )}
              style={{ scaleX: microScaleX }}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
