import { cva, type VariantProps } from "class-variance-authority";

import type { LoaderSize } from "./types";

export const loaderVariants = cva(
  "flex flex-col items-center justify-center p-6 text-center select-none",
  {
    variants: {
      color: {
        primary: "text-primary",
        secondary: "text-secondary-ink",
        success: "text-success",
        warning: "text-warning",
        destructive: "text-destructive",
        info: "text-info",
        rose: "text-rose",
        orange: "text-orange",
        amber: "text-amber",
        gold: "text-gold",
        olive: "text-olive",
        emerald: "text-emerald",
        teal: "text-teal",
        cyan: "text-cyan",
        indigo: "text-indigo",
        violet: "text-violet",
        fuchsia: "text-fuchsia",
        neutral: "text-foreground-muted",
      },
    },
    defaultVariants: {
      color: "primary",
    },
  },
);

export type LoaderVariantProps = VariantProps<typeof loaderVariants>;

export interface LoaderSizeConfig {
  container: string;
  titleClass: string;
  subtitleClass: string;
  spacing: string;
  maxWidth: string;
}

export const loaderSizeConfig: Record<LoaderSize, LoaderSizeConfig> = {
  sm: {
    container: "size-20",
    titleClass: "text-sm font-semibold",
    subtitleClass: "text-xs",
    spacing: "space-y-1.5",
    maxWidth: "max-w-48",
  },
  md: {
    container: "size-32",
    titleClass: "text-base font-semibold",
    subtitleClass: "text-sm",
    spacing: "space-y-2",
    maxWidth: "max-w-64",
  },
  lg: {
    container: "size-40",
    titleClass: "text-lg font-bold",
    subtitleClass: "text-base",
    spacing: "space-y-3",
    maxWidth: "max-w-80",
  },
};
