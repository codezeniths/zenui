import type * as React from "react";

export type BadgeVariant =
  "tint" | "solid" | "muted" | "outline" | "surface" | "glass";

export type BadgeColor =
  | "primary"
  | "secondary"
  | "gold"
  | "cyan"
  | "indigo"
  | "violet"
  | "success"
  | "warning"
  | "destructive"
  | "info"
  | "amber"
  | "emerald"
  | "fuchsia"
  | "rose"
  | "orange"
  | "olive"
  | "teal"
  | "neutral";

export type BadgeSize = "xs" | "sm" | "md" | "lg";

export type BadgeShape = "pill" | "rounded" | "square";

export interface BadgeProps extends React.ComponentProps<"span"> {
  variant?: BadgeVariant | undefined;
  color?: BadgeColor | undefined;
  size?: BadgeSize | undefined;
  shape?: BadgeShape | undefined;
  asChild?: boolean | undefined;
  dot?: boolean | undefined;
  pulse?: boolean | undefined;
  leftIcon?: React.ReactNode | undefined;
  rightIcon?: React.ReactNode | undefined;
  removable?: boolean | undefined;
  onRemove?: (() => void) | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export interface BadgeDotProps extends React.ComponentProps<"span"> {
  color?: BadgeColor | undefined;
  pulse?: boolean | undefined;
  className?: string | undefined;
}

export interface TopicBadgeProps extends Omit<BadgeProps, "children"> {
  label: string;
  count: number | string;
  countClassName?: string | undefined;
}
