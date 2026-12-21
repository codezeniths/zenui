"use client";

import { AlertCircle, CheckCircle2, CircleDashed, Loader2 } from "lucide-react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type { StepRowProps } from "./types";
import { TINT_COLOR_MAP } from "./constants";

export function StepRow({
  step,
  status,
  stepProgress,
  tint = "primary",
  className,
  ...props
}: StepRowProps) {
  const activeTint =
    TINT_COLOR_MAP[tint ?? "primary"] ?? TINT_COLOR_MAP.primary;
  const clampedStepProgress =
    stepProgress !== undefined
      ? Math.min(100, Math.max(0, Math.round(stepProgress)))
      : undefined;

  const renderIcon = () => {
    if (step.icon) return step.icon;

    switch (status) {
      case "active":
        return (
          <Loader2
            data-slot="step-icon-active"
            strokeWidth={2}
            className={cn("size-4.5 animate-spin", activeTint.text)}
          />
        );
      case "done":
        return (
          <CheckCircle2
            data-slot="step-icon-done"
            strokeWidth={2}
            className="text-emerald-ink size-4.5"
          />
        );
      case "error":
        return (
          <AlertCircle
            data-slot="step-icon-error"
            strokeWidth={2}
            className="text-destructive-ink size-4.5"
          />
        );
      case "pending":
      default:
        return (
          <CircleDashed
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
        "flex w-full items-start gap-3 py-2 font-sans transition-opacity duration-300 select-none",
        status === "pending" && "opacity-50",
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

        {step.detail && (
          <Typography<"span">
            as="span"
            className="text-foreground-muted mt-0.5 truncate text-xs"
          >
            {step.detail}
          </Typography>
        )}

        {status === "active" && clampedStepProgress !== undefined && (
          <div
            data-slot="step-micro-progress"
            className="bg-inset border-line mt-2 h-1 w-full overflow-hidden rounded-full border"
          >
            <div
              className={cn(
                "h-full rounded-full transition-all duration-300",
                activeTint.fillClass,
              )}
              style={{ width: `${clampedStepProgress}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
