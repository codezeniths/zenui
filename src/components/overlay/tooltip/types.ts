import type * as React from "react";
import type * as TooltipPrimitive from "@radix-ui/react-tooltip";

export type TooltipVariant =
  | "default"
  | "surface"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "info"
  | "destructive"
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
  | "fuchsia";

export type TooltipAppearance = "surface" | "tint";

export type TooltipArrowVariant = "triangle" | "polygon" | "curved" | "minimal";

export interface TooltipArrowProps extends Omit<
  React.ComponentProps<typeof TooltipPrimitive.Arrow>,
  "children"
> {
  /** Color theme variant of the arrow, matching the tooltip card. */
  variant?: TooltipVariant | undefined;
  /** Surface fill style paired with `TooltipContent`. @defaultValue "surface" */
  appearance?: TooltipAppearance | undefined;
  /** Geometric silhouette of the directional arrow. */
  arrowVariant?: TooltipArrowVariant | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export interface TooltipContentProps extends React.ComponentProps<
  typeof TooltipPrimitive.Content
> {
  variant?: TooltipVariant | undefined;
  /** Surface fill style for colored tooltip variants (`"surface"` or `"tint"`). @defaultValue "surface" */
  appearance?: TooltipAppearance | undefined;
  /** Optional keyboard shortcut badge displayed inside the tooltip. */
  kbd?: string | undefined;
  /** Whether to render the directional arrow automatically. @defaultValue true */
  showArrow?: boolean | undefined;
  /** Geometric silhouette of the directional arrow. @defaultValue "triangle" */
  arrowVariant?: TooltipArrowVariant | undefined;
  /** Optional custom properties passed directly to `TooltipArrow`. */
  arrowProps?: Partial<TooltipArrowProps> | undefined;
  /** Portals content to `document.body` when true. @defaultValue true */
  portal?: boolean | undefined;
}
