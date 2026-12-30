import type * as React from "react";

import type { CircularProgressVariantProps } from "./circular-progress.variants";

export type CircularProgressSize =
  "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";

export type CircularProgressColor =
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

export type CircularProgressVariant = "solid" | "tinted" | "gradient";

export interface CircularProgressProps
  extends
    Omit<React.ComponentProps<"div">, "color">,
    CircularProgressVariantProps {
  /** Visual style treatment of the ring and track. @defaultValue "solid" */
  variant?: CircularProgressVariant | undefined;
  /** Semantic color role of the circular progress stroke. */
  color?: CircularProgressColor | undefined;
  /** Current numeric progress value. @defaultValue 0 */
  value?: number | undefined;
  /** Minimum value bound. @defaultValue 0 */
  min?: number | undefined;
  /** Maximum value bound. @defaultValue 100 */
  max?: number | undefined;
  /** Whether to render the centered percentage/value readout for `md`+ sizes. @defaultValue true */
  showValue?: boolean | undefined;
  /** Custom formatter for the centered value readout. */
  valueFormat?: ((value: number) => React.ReactNode) | undefined;
  /** Custom SVG stroke width override. */
  strokeWidth?: number | undefined;
  /** Custom primary stroke color token or CSS string override. */
  gaugePrimaryColor?: string | undefined;
  /** Custom background track stroke color token or CSS string override. */
  gaugeSecondaryColor?: string | undefined;
  /** Enables indeterminate spinning state. */
  indeterminate?: boolean | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}
