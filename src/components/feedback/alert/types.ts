import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type { CollapsibleProps } from "#components/panels/collapsible";

import type { alertVariants } from "./alert.variants";

export type AlertColor =
  | "neutral"
  | "info"
  | "success"
  | "warning"
  | "destructive"
  | "primary"
  | "secondary"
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

export type AlertVariant =
  "tint" | "subtle" | "luminous" | "solid" | "outline" | "left-accent";

export type AlertSize = "sm" | "md" | "lg";

export type AlertLayout = "stacked" | "inline";

export type AlertVariantProps = VariantProps<typeof alertVariants>;

export interface AlertContextValue {
  color: AlertColor;
  variant: AlertVariant;
  size: AlertSize;
  layout: AlertLayout;
  dismissible: boolean;
  onDismiss?: (() => void) | undefined;
}

export interface AlertOwnProps extends AlertVariantProps {
  /** Semantic status or palette color token. @defaultValue "neutral" */
  color?: AlertColor | undefined;
  /** Surface presentation style. @defaultValue "tint" */
  variant?: AlertVariant | undefined;
  /** Size scale for padding and typography. @defaultValue "md" */
  size?: AlertSize | undefined;
  /** Stacked multi-line layout or single-line inline strip. @defaultValue "stacked" */
  layout?: AlertLayout | undefined;
  /** Displays an accessible frosted circular close button. @defaultValue false */
  dismissible?: boolean | undefined;
  /** Callback fired on dismiss click or auto-dismiss timer expiry. */
  onDismiss?: (() => void) | undefined;
  /** Auto-dismiss countdown timer in milliseconds. */
  duration?: number | undefined;
  /** Deterministic progress bar percentage (`0` - `100`). */
  progress?: number | undefined;
  /** Pauses countdown timer and animation while hovered. @defaultValue true */
  pauseOnHover?: boolean | undefined;
  /** Custom leading icon node, or boolean toggling default icon. @defaultValue true */
  icon?: React.ReactNode | undefined;
  /** Delegates rendering to the immediate child via Radix UI Slot. @defaultValue false */
  asChild?: boolean | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export type AlertProps = AlertOwnProps &
  Omit<React.ComponentProps<"div">, keyof AlertOwnProps>;

export interface AlertTitleProps extends React.ComponentProps<"div"> {
  asChild?: boolean | undefined;
}

export interface AlertDescriptionProps extends React.ComponentProps<"div"> {
  asChild?: boolean | undefined;
}

export interface AlertActionProps extends React.ComponentProps<"div"> {
  asChild?: boolean | undefined;
  color?: AlertColor | undefined;
}

export interface AlertCloseProps extends React.ComponentProps<"button"> {
  asChild?: boolean | undefined;
  color?: AlertColor | undefined;
}

export interface AlertDetailsProps extends CollapsibleProps {
  summary?: React.ReactNode | undefined;
}

export interface AlertProgressProps extends React.ComponentProps<"div"> {
  color?: AlertColor | undefined;
  value?: number | undefined;
  duration?: number | undefined;
  isPaused?: boolean | undefined;
}
