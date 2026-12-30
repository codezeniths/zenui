import type * as ProgressPrimitive from "@radix-ui/react-progress";
import type * as React from "react";

import type {
  ProgressIndicatorVariantProps,
  ProgressRootVariantProps,
} from "./progress.variants";

export type ProgressSize = "xs" | "sm" | "md" | "lg" | "xl";

export type ProgressVariant = "solid" | "tinted" | "gradient";

export type ProgressColor =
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
  | "neutral";

export type ProgressTrackVariant = "default" | "well" | "subtle";

export interface ProgressProps
  extends
    Omit<
      React.ComponentProps<typeof ProgressPrimitive.Root>,
      "value" | "color"
    >,
    ProgressRootVariantProps,
    ProgressIndicatorVariantProps {
  /** Visual style treatment of the progress indicator and track. @defaultValue "solid" */
  variant?: ProgressVariant | undefined;
  /** Semantic color role of the progress indicator. */
  color?: ProgressColor | undefined;
  /** Completion value between `min` and `max`. Renders indeterminate when omitted. */
  value?: number | undefined;
  /** Maximum value bound. @defaultValue 100 */
  max?: number | undefined;
  /** Minimum value bound. @defaultValue 0 */
  min?: number | undefined;
  /** Enables continuous indeterminate animation. */
  indeterminate?: boolean | undefined;
  /** Displays percentage or formatted value alongside the label. */
  showValue?: boolean | undefined;
  /** Accessible label displayed above the progress bar. */
  label?: React.ReactNode | undefined;
  /** Custom formatter for the displayed value readout. */
  valueFormat?: ((value: number) => React.ReactNode) | undefined;
  /** Additional custom classes applied to the inner indicator element. */
  indicatorClassName?: string | undefined;
}
