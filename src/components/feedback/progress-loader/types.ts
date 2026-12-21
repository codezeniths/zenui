import type * as React from "react";

export type StepStatus = "pending" | "active" | "done" | "error";

export interface ProgressStep {
  id: string;
  label: string;
  detail?: string | undefined;
  description?: string | undefined;
  icon?: React.ReactNode | undefined;
}

export type ProgressLoaderStatus = "loading" | "success" | "error";

export type MultiStepLayoutMode = "list" | "focus" | "stack";

export type ProgressBarVariant = "linear" | "blocks";

export type ProgressBlockSpacing = "tight" | "default" | "loose";

export type ProgressBarAppearance = "solid" | "tinted" | "gradient";

export type ProgressBarSize = "xs" | "sm" | "md" | "lg" | "xl";

export type ProgressLoaderTint =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "destructive"
  | "info"
  | "emerald"
  | "amber"
  | "rose"
  | "teal"
  | "violet"
  | "neutral"
  | "default";

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number | undefined;
  variant?: ProgressBarVariant | undefined;
  /** Visual fill treatment matching Progress and CircularProgress. @defaultValue "solid" */
  appearance?: ProgressBarAppearance | undefined;
  size?: ProgressBarSize | undefined;
  tint?: ProgressLoaderTint | undefined;
  totalBlocks?: number | undefined;
  /** Gap preset between segmented bars. @defaultValue "default" */
  blockSpacing?: ProgressBlockSpacing | undefined;
  blockWidth?: number | undefined;
  blockHeight?: number | undefined;
  gap?: number | undefined;
  showValue?: boolean | undefined;
  indeterminate?: boolean | undefined;
  animationDuration?: number | undefined;
  className?: string | undefined;
}

export interface StepRowProps extends React.HTMLAttributes<HTMLDivElement> {
  step: ProgressStep;
  status: StepStatus;
  stepProgress?: number | undefined;
  tint?: ProgressLoaderTint | undefined;
  appearance?: ProgressBarAppearance | undefined;
  className?: string | undefined;
}

export interface MultiStepLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: ProgressStep[];
  currentStepIndex: number;
  status?: ProgressLoaderStatus | undefined;
  progressPercentage?: number | undefined;
  stepProgress?: number | undefined;
  mode?: MultiStepLayoutMode | undefined;
  variant?: ProgressBarVariant | undefined;
  appearance?: ProgressBarAppearance | undefined;
  tint?: ProgressLoaderTint | undefined;
  totalBlocks?: number | undefined;
  errorMessage?: string | undefined;
  className?: string | undefined;
}
