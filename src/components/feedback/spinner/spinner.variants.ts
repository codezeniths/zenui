import { cva } from "class-variance-authority";

import type { SpinnerColor, SpinnerSize, SpinnerSpeed } from "./types";

export const iconSizeMap: Record<SpinnerSize, string> = {
  xs: "size-3",
  sm: "size-4",
  default: "size-5",
  md: "size-5",
  lg: "size-7",
  xl: "size-9",
  "2xl": "size-12",
};

export const pxSizeMap: Record<SpinnerSize, number> = {
  xs: 12,
  sm: 16,
  default: 20,
  md: 20,
  lg: 28,
  xl: 36,
  "2xl": 48,
};

export function resolveSpeedDuration(speed: SpinnerSpeed | undefined): number {
  if (typeof speed === "number") return speed;
  if (speed === "slow") return 1.8;
  if (speed === "fast") return 0.5;
  return 1;
}

export const colorVariants: Record<SpinnerColor, string> = {
  current: "text-current",
  primary: "text-primary-ink",
  secondary: "text-secondary-ink",
  destructive: "text-destructive-ink",
  success: "text-success-ink",
  warning: "text-warning-ink",
  info: "text-info-ink",
  rose: "text-rose-ink",
  orange: "text-orange-ink",
  amber: "text-amber-ink",
  gold: "text-gold-ink",
  olive: "text-olive-ink",
  emerald: "text-emerald-ink",
  teal: "text-teal-ink",
  cyan: "text-cyan-ink",
  indigo: "text-indigo-ink",
  violet: "text-violet-ink",
  fuchsia: "text-fuchsia-ink",
  muted: "text-foreground-muted",
};

export const iconSpinnerVariants = cva(
  "shrink-0 inline-block transition-colors",
  {
    variants: {
      variant: {
        loader: "zen-spinner-circle",
        loaderCircle: "zen-spinner-circle",
        loaderPinwheel: "zen-spinner-pinwheel",
      },
      size: iconSizeMap,
      color: colorVariants,
    },
    defaultVariants: {
      variant: "loaderCircle",
      size: "default",
      color: "current",
    },
  },
);

export const dotVariants = cva("rounded-full shrink-0", {
  variants: {
    size: {
      xs: "size-1",
      sm: "size-1.5",
      default: "size-2",
      md: "size-2",
      lg: "size-2.5",
      xl: "size-3.5",
      "2xl": "size-4.5",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export const barVariants = cva("rounded-full shrink-0 origin-bottom", {
  variants: {
    size: {
      xs: "w-0.5 h-2",
      sm: "w-0.5 h-3",
      default: "w-1 h-4",
      md: "w-1 h-4",
      lg: "w-1 h-5",
      xl: "w-1.5 h-6",
      "2xl": "w-2 h-8",
    },
  },
  defaultVariants: {
    size: "default",
  },
});
