import { cva, type VariantProps } from "class-variance-authority";

export const progressBarVariants = cva(
  "relative overflow-hidden select-none transition-all duration-300",
  {
    variants: {
      variant: {
        linear: "w-full rounded-full border border-line bg-inset",
        blocks: "w-full flex items-center justify-between",
      },
      size: {
        xs: "h-1.5 text-xs",
        sm: "h-2 text-xs",
        md: "h-2.5 text-sm",
        lg: "h-3.5 text-sm",
        xl: "h-4 text-base",
      },
      tint: {
        default: "text-foreground-emphasis",
        primary: "text-primary-ink",
        secondary: "text-secondary-ink",
        success: "text-success-ink",
        warning: "text-warning-ink",
        destructive: "text-destructive-ink",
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
        neutral: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "linear",
      size: "md",
      tint: "primary",
    },
  },
);

export type ProgressBarVariantProps = VariantProps<typeof progressBarVariants>;
