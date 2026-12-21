import { cva } from "class-variance-authority";

export const alertDialogVariants = cva(
  "fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-alert w-full " +
    "bg-dialog text-dialog-foreground border border-line rounded-xl p-6 font-sans outline-none shadow-dialog " +
    "grid gap-4 duration-200 " +
    "data-[state=open]:animate-in data-[state=closed]:animate-out " +
    "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 " +
    "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
  {
    variants: {
      size: {
        sm: "max-w-sm",
        default: "max-w-md",
        lg: "max-w-lg",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export const alertDialogOverlayVariants = cva(
  "fixed inset-0 z-alert-scrim bg-scrim backdrop-blur-xs duration-200 " +
    "data-[state=open]:animate-in data-[state=closed]:animate-out " +
    "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
);

export const alertDialogMediaVariants = cva(
  "inline-flex size-12 items-center justify-center rounded-xl mb-1 " +
    "*:[svg:not([class*='size-'])]:size-6 transition-colors border",
  {
    variants: {
      variant: {
        default: "bg-primary-subtle text-primary-ink border-primary",
        success: "bg-success-subtle text-success-ink border-success",
        warning: "bg-warning-subtle text-warning-ink border-warning",
        info: "bg-info-subtle text-info-ink border-info",
        destructive:
          "bg-destructive-subtle text-destructive-ink border-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);
