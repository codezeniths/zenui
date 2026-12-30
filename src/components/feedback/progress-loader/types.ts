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

/** Layout modes supported by `MultiStepLoader`. */
export type MultiStepLayoutMode = "list" | "drawer" | "stack" | "ascending";

/** Built-in visual progress indicator kinds. */
export type ProgressIndicatorKind =
  "linear" | "blocks" | "circular" | "liquid-wave";

/** Numeric readout treatment for progress indicators and headers. */
export type ProgressCounterMode = "static" | "blur";

/** Framing mode for `MultiStepLoader`. */
export type ProgressOverlayMode = false | "container" | "fullscreen";

export type ProgressBarVariant = "linear" | "blocks";

export type ProgressBlockSpacing = "tight" | "default" | "loose";

export type ProgressBarAppearance = "solid" | "tinted" | "gradient";

export type ProgressBarSize = "xs" | "sm" | "md" | "lg" | "xl";

export type ProgressGaugeSize = "sm" | "md" | "lg" | "xl";

export type ProgressLoaderTint =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "destructive"
  | "info"
  | "rose"
  | "orange"
  | "amber"
  | "gold"
  | "olive"
  | "emerald"
  | "teal"
  | "cyan"
  | "indigo"
  | "violet"
  | "fuchsia"
  | "neutral"
  | "default";

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement> | undefined;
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
  /** Optional custom numeric readout renderer (keeps base decoupled from effects). */
  renderValue?: ((value: number) => React.ReactNode) | undefined;
  indeterminate?: boolean | undefined;
  animationDuration?: number | undefined;
  className?: string | undefined;
}
