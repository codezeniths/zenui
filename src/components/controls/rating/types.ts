import type * as React from "react";
import type { LucideIcon } from "lucide-react";

export type RatingSize = "xs" | "sm" | "md" | "lg" | "xl";
export type RatingColor =
  | "amber"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "info"
  | "destructive"
  | "rose"
  | "orange"
  | "gold"
  | "olive"
  | "emerald"
  | "teal"
  | "cyan"
  | "indigo"
  | "violet"
  | "fuchsia";
export type RatingVariant = "solid" | "outline" | "tinted";
export type RatingPrecision = 1 | 0.5;

export interface RatingProps {
  value?: number | undefined;
  defaultValue?: number | undefined;
  onChange?: ((value: number) => void) | undefined;
  onHover?: ((value: number | null) => void) | undefined;
  max?: number | undefined;
  precision?: RatingPrecision | undefined;
  size?: RatingSize | undefined;
  color?: RatingColor | undefined;
  variant?: RatingVariant | undefined;
  icon?: LucideIcon | React.ComponentType<{ className?: string }> | undefined;
  emptyIcon?:
    LucideIcon | React.ComponentType<{ className?: string }> | undefined;
  readOnly?: boolean | undefined;
  disabled?: boolean | undefined;
  name?: string | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export interface RatingItemProps {
  index: number;
  value: number;
  max?: number | undefined;
  filled: boolean;
  half: boolean;
  size: RatingSize;
  color: RatingColor;
  variant?: RatingVariant | undefined;
  readOnly: boolean;
  disabled: boolean;
  icon?: LucideIcon | React.ComponentType<{ className?: string }> | undefined;
  emptyIcon?:
    LucideIcon | React.ComponentType<{ className?: string }> | undefined;
  onClick?:
    | ((event: React.MouseEvent<HTMLButtonElement>, value: number) => void)
    | undefined;
  onPointerMove?:
    | ((event: React.PointerEvent<HTMLButtonElement>, index: number) => void)
    | undefined;
  className?: string | undefined;
}

export interface RatingValueProps {
  value?: number | undefined;
  max?: number | undefined;
  showMax?: boolean | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export interface RatingLabelProps {
  className?: string | undefined;
  children?: React.ReactNode | undefined;
  htmlFor?: string | undefined;
}
