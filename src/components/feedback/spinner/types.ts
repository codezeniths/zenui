import type * as React from "react";

export type SpinnerSize = "xs" | "sm" | "default" | "md" | "lg" | "xl" | "2xl";
export type SpinnerSpeed = "slow" | "normal" | "fast" | number;
export type SpinnerColor =
  | "current"
  | "primary"
  | "secondary"
  | "destructive"
  | "success"
  | "warning"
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
  | "muted";

export type SpinnerVariant =
  | "loader"
  | "loaderCircle"
  | "loaderPinwheel"
  | "dotShimmer"
  | "dotWave"
  | "pulse"
  | "bars";

export interface BaseSpinnerProps {
  size?: SpinnerSize | undefined;
  color?: SpinnerColor | undefined;
  speed?: SpinnerSpeed | undefined;
  label?: string | undefined;
  className?: string | undefined;
}

export interface DotShimmerSpinnerProps {
  count?: number | undefined;
  innerClassName?: string | undefined;
}

export interface DotWaveSpinnerProps {
  count?: number | undefined;
  innerClassName?: string | undefined;
}

export interface PulseSpinnerProps {
  rings?: number | undefined;
  innerClassName?: string | undefined;
}

export interface BarsSpinnerProps {
  count?: number | undefined;
  innerClassName?: string | undefined;
}

export type VariantSpinnerProps =
  | ({
      variant?: "loader" | "loaderCircle" | "loaderPinwheel" | undefined;
    } & BaseSpinnerProps)
  | ({ variant: "dotShimmer" } & BaseSpinnerProps & DotShimmerSpinnerProps)
  | ({ variant: "dotWave" } & BaseSpinnerProps & DotWaveSpinnerProps)
  | ({ variant: "pulse" } & BaseSpinnerProps & PulseSpinnerProps)
  | ({ variant: "bars" } & BaseSpinnerProps & BarsSpinnerProps);

export type SpinnerProps = VariantSpinnerProps &
  Omit<React.ComponentProps<"span">, keyof BaseSpinnerProps | "children">;
