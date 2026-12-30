import { cva, type VariantProps } from "class-variance-authority";

export const circularProgressVariants = cva(
  "relative inline-flex items-center justify-center select-none font-sans font-semibold shrink-0",
  {
    variants: {
      size: {
        xs: "size-6 text-fineprint",
        sm: "size-8 text-xs",
        md: "size-12 text-xs",
        lg: "size-16 text-sm",
        xl: "size-24 text-lg",
        "2xl": "size-32 text-2xl",
        "3xl": "size-40 text-3xl",
      },
      variant: {
        solid: "",
        tinted: "",
        gradient: "",
      },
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
      indeterminate: {
        true: "",
        false: "",
      },
    },
    defaultVariants: {
      size: "md",
      variant: "solid",
      color: "primary",
      indeterminate: false,
    },
  },
);

export type CircularProgressVariantProps = VariantProps<
  typeof circularProgressVariants
>;
