import { cva, type VariantProps } from "class-variance-authority";

export const toastVariants = cva(
  "zen-toast group rounded-md py-3.5 pr-4 pl-4 gap-3 font-sans text-subtext select-none " +
    "flex items-start w-full overflow-visible",
  {
    variants: {
      variant: {
        subtle: "zen-toast-variant-subtle bg-popover text-popover-foreground",
        tint: "zen-toast-variant-tint bg-popover text-popover-foreground",
        glass:
          "zen-toast-variant-glass glass-panel text-foreground border border-line",
        "left-accent":
          "zen-toast-variant-left-accent bg-popover text-popover-foreground border border-line border-l-4",
        solid: "zen-toast-variant-solid",
      },
      color: {
        neutral: "zen-toast-color-neutral",
        primary: "zen-toast-color-primary",
        secondary: "zen-toast-color-secondary",
        success: "zen-toast-color-success",
        warning: "zen-toast-color-warning",
        destructive: "zen-toast-color-destructive",
        info: "zen-toast-color-info",
        violet: "zen-toast-color-violet",
      },
    },
    compoundVariants: [
      {
        variant: "solid",
        color: "neutral",
        className: "bg-section text-section-foreground border border-line",
      },
      {
        variant: "solid",
        color: "primary",
        className: "bg-primary text-primary-foreground",
      },
      {
        variant: "solid",
        color: "secondary",
        className: "bg-secondary text-secondary-foreground border border-line",
      },
      {
        variant: "solid",
        color: "success",
        className: "bg-success text-success-foreground",
      },
      {
        variant: "solid",
        color: "warning",
        className: "bg-warning text-warning-foreground",
      },
      {
        variant: "solid",
        color: "destructive",
        className: "bg-destructive text-destructive-foreground",
      },
      {
        variant: "solid",
        color: "info",
        className: "bg-info text-info-foreground",
      },
      {
        variant: "solid",
        color: "violet",
        className: "bg-violet text-violet-foreground",
      },
      {
        variant: "left-accent",
        color: "neutral",
        className: "border-l-control",
      },
      {
        variant: "left-accent",
        color: "primary",
        className: "border-l-primary",
      },
      {
        variant: "left-accent",
        color: "secondary",
        className: "border-l-control",
      },
      {
        variant: "left-accent",
        color: "success",
        className: "border-l-success",
      },
      {
        variant: "left-accent",
        color: "warning",
        className: "border-l-warning",
      },
      {
        variant: "left-accent",
        color: "destructive",
        className: "border-l-destructive",
      },
      {
        variant: "left-accent",
        color: "info",
        className: "border-l-info",
      },
      {
        variant: "left-accent",
        color: "violet",
        className: "border-l-violet",
      },
    ],
    defaultVariants: {
      variant: "tint",
      color: "neutral",
    },
  },
);

export type ToastVariantProps = VariantProps<typeof toastVariants>;
