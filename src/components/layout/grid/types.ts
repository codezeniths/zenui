import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type { gridItemVariants, gridVariants } from "./grid.variants";

export type GridCols = 1 | 2 | 3 | 4 | 5 | 6 | 12 | "none";
export type GridGap = "none" | "xs" | "sm" | "md" | "lg" | "xl";
export type BentoVariant = "default" | "wide" | "tall" | "featured";

export interface GridProps
  extends React.ComponentProps<"div">, VariantProps<typeof gridVariants> {
  /** Auto-fits columns using `repeat(auto-fit, minmax(minItemWidth, 1fr))`. */
  autoFit?: boolean | undefined;
  /** Minimum track width used when `autoFit` is enabled. @defaultValue "260px" */
  minItemWidth?: string | undefined;
}

export interface GridItemProps
  extends React.ComponentProps<"div">, VariantProps<typeof gridItemVariants> {}

export type GridBentoProps = GridProps;

export interface BentoCardProps extends Omit<
  React.ComponentProps<"div">,
  "title"
> {
  bento?: BentoVariant | undefined;
  title?: React.ReactNode | undefined;
  description?: React.ReactNode | undefined;
  graphic?: React.ReactNode | undefined;
  action?: React.ReactNode | undefined;
}
