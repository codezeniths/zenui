"use client";

import { CheckCircle2, ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "#components/panels/collapsible";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  MultiStepLoaderProps,
  ProgressLoaderStatus,
  StepStatus,
} from "./types";
import { ProgressBar } from "./progress-bar";
import { StepRow } from "./step-row";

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

export function MultiStepLoader({
  steps,
  currentStepIndex,
  status = "loading",
  progressPercentage,
  stepProgress,
  mode = "list",
  variant = "linear",
  appearance = "solid",
  tint = "primary",
  totalBlocks,
  errorMessage,
  className,
  style,
  ...props
}: MultiStepLoaderProps) {
  const [collapsibleOpen, setCollapsibleOpen] = useState(false);
  const activeStep = steps[currentStepIndex];
  const totalSteps = steps.length;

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
      data-slot="multi-step-loader"
      data-mode={mode}
      data-status={status}
      className={cn(
        "text-foreground flex w-full max-w-md flex-col font-sans select-none",
        className,
      )}
      style={style}
      {...props}
    >
      <div className="mb-3 flex w-full flex-col gap-2.5">
        <div className="flex items-center justify-between gap-3">
          <Typography<"span">
            as="span"
            className="text-foreground-emphasis truncate text-sm font-semibold tracking-tight"
          >
            {headerTitle}
          </Typography>
          <Typography<"span">
            as="span"
            className="text-foreground-muted shrink-0 font-mono text-xs font-bold"
          >
            {computedPercentage}%
          </Typography>
        </div>

        <ProgressBar
          value={computedPercentage}
          variant={variant}
          appearance={appearance}
          tint={tint}
          totalBlocks={totalBlocks}
          aria-label={headerTitle}
        />
      </div>

      {mode === "list" && (
        <div className="divide-line flex w-full flex-col gap-0.5 divide-y">
          {steps.map((step, idx) => (
            <StepRow
              key={step.id}
              step={step}
              status={getStepStatus(idx, currentStepIndex, status)}
              stepProgress={idx === currentStepIndex ? stepProgress : undefined}
              tint={tint}
            />
          ))}
        </div>
      )}

      {mode === "stack" && (
        <div className="bg-section text-section-foreground border-line flex w-full flex-col gap-1 rounded-xl border p-3">
          {steps.map((step, idx) => {
            const isVisible = status === "success" || idx <= currentStepIndex;
            if (!isVisible) return null;

            return (
              <div key={step.id} className="w-full transition-all duration-300">
                <StepRow
                  step={step}
                  status={getStepStatus(idx, currentStepIndex, status)}
                  stepProgress={
                    idx === currentStepIndex ? stepProgress : undefined
                  }
                  tint={tint}
                />
              </div>
            );
          })}
        </div>
      )}

      {mode === "focus" && (
        <div className="bg-section text-section-foreground border-line flex w-full flex-col overflow-hidden rounded-xl border">
          {status === "success" ? (
            <div className="p-4">
              <div className="text-emerald-ink flex items-center gap-2.5">
                <CheckCircle2 className="size-5" strokeWidth={2} />
                <Typography<"span">
                  as="span"
                  className="text-section-foreground text-sm font-semibold"
                >
                  All {totalSteps} phases completed
                </Typography>
              </div>
            </div>
          ) : activeStep ? (
            <div className="p-3">
              <StepRow
                step={activeStep}
                status={status === "error" ? "error" : "active"}
                stepProgress={stepProgress}
                tint={tint}
              />
            </div>
          ) : null}

          {currentStepIndex > 0 && status !== "success" && (
            <Collapsible
              open={collapsibleOpen}
              onOpenChange={setCollapsibleOpen}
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
                    {currentStepIndex} completed step
                    {currentStepIndex > 1 ? "s" : ""}
                  </Typography>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "size-3.5 transition-transform duration-200",
                      collapsibleOpen && "rotate-180",
                    )}
                  />
                </Button>
              </CollapsibleTrigger>

              <CollapsibleContent className="overflow-hidden px-3.5 pb-2.5">
                <div className="flex flex-col gap-1 pt-1">
                  {steps.slice(0, currentStepIndex).map((prevStep) => (
                    <StepRow
                      key={prevStep.id}
                      step={prevStep}
                      status="done"
                      tint={tint}
                    />
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>
          )}
        </div>
      )}
    </div>
  );
}
