import { cva, type VariantProps } from "class-variance-authority";

export const progressRootVariants = cva(
  "relative w-full overflow-hidden select-none transition-all",
  {
    variants: {
      size: {
        xs: "h-1 rounded-full",
        sm: "h-1.5 rounded-full",
        md: "h-2 rounded-full",
        lg: "h-3 rounded-full",
        xl: "h-4 rounded-full",
      },
      trackVariant: {
        default: "bg-inset",
        well: "bg-inset border border-line",
        subtle: "bg-section",
      },
    },
    defaultVariants: {
      size: "md",
      trackVariant: "default",
    },
  },
);

export const progressIndicatorVariants = cva(
  "h-full w-full flex-1 overflow-hidden transition-transform duration-300 ease-out rounded-full",
  {
    variants: {
      color: {
        primary: "bg-primary",
        secondary: "bg-secondary-ink",
        success: "bg-success",
        warning: "bg-warning",
        destructive: "bg-destructive",
        info: "bg-info",
        rose: "bg-rose",
        orange: "bg-orange",
        amber: "bg-amber",
        gold: "bg-gold",
        olive: "bg-olive",
        emerald: "bg-emerald",
        teal: "bg-teal",
        cyan: "bg-cyan",
        indigo: "bg-indigo",
        violet: "bg-violet",
        fuchsia: "bg-fuchsia",
        neutral: "bg-foreground-muted",
      },
      variant: {
        solid: "",
        tinted: "",
        gradient: "bg-transparent",
      },
      indeterminate: {
        true: "w-1/3 animate-indeterminate-progress motion-reduce:animate-none origin-left",
        false: "",
      },
    },
    compoundVariants: [
      { variant: "tinted", color: "primary", className: "bg-primary-ink" },
      { variant: "tinted", color: "secondary", className: "bg-secondary-ink" },
      { variant: "tinted", color: "success", className: "bg-success-ink" },
      { variant: "tinted", color: "warning", className: "bg-warning-ink" },
      {
        variant: "tinted",
        color: "destructive",
        className: "bg-destructive-ink",
      },
      { variant: "tinted", color: "info", className: "bg-info-ink" },
      { variant: "tinted", color: "rose", className: "bg-rose-ink" },
      { variant: "tinted", color: "orange", className: "bg-orange-ink" },
      { variant: "tinted", color: "amber", className: "bg-amber-ink" },
      { variant: "tinted", color: "gold", className: "bg-gold-ink" },
      { variant: "tinted", color: "olive", className: "bg-olive-ink" },
      { variant: "tinted", color: "emerald", className: "bg-emerald-ink" },
      { variant: "tinted", color: "teal", className: "bg-teal-ink" },
      { variant: "tinted", color: "cyan", className: "bg-cyan-ink" },
      { variant: "tinted", color: "indigo", className: "bg-indigo-ink" },
      { variant: "tinted", color: "violet", className: "bg-violet-ink" },
      { variant: "tinted", color: "fuchsia", className: "bg-fuchsia-ink" },
      {
        variant: "tinted",
        color: "neutral",
        className: "bg-foreground-emphasis",
      },
    ],
    defaultVariants: {
      color: "primary",
      variant: "solid",
      indeterminate: false,
    },
  },
);

export type ProgressRootVariantProps = VariantProps<
  typeof progressRootVariants
>;
export type ProgressIndicatorVariantProps = VariantProps<
  typeof progressIndicatorVariants
>;
