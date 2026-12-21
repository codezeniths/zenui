import { cva } from "class-variance-authority";

export const dialogVariants = cva(
  "zen-dialog-content fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-dialog w-full " +
    "rounded-xl p-6 font-sans outline-none grid gap-4 duration-200 shadow-dialog " +
    "data-[state=open]:animate-in data-[state=closed]:animate-out " +
    "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 " +
    "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
  {
    variants: {
      variant: {
        default: "bg-dialog text-dialog-foreground border border-line",
        tinted: "text-dialog-foreground border",
      },
      size: {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-2xl",
        full: "zen-dialog-size-full",
      },
      scrollMode: {
        standard: "zen-dialog-scroll-standard",
        scrollable: "zen-dialog-scroll-scrollable",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      scrollMode: "standard",
    },
  },
);

export const dialogOverlayVariants = cva(
  "fixed inset-0 z-scrim bg-scrim backdrop-blur-xs duration-200 " +
    "data-[state=open]:animate-in data-[state=closed]:animate-out " +
    "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
);
