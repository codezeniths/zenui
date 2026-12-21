import { cva } from "class-variance-authority";

export const inputGroupVariants = cva(
  "group/input-group relative flex w-full min-w-0 items-center overflow-hidden border border-line bg-field text-field-foreground " +
    "transition-colors duration-150 focus-within:border-control focus-within:ring-1 focus-within:ring-halo " +
    "has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-destructive " +
    "has-disabled:cursor-not-allowed has-disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-8 text-caption",
        md: "h-10 text-base",
        lg: "h-12 text-base",
      },
      shape: {
        rounded: "rounded-md",
        pill: "rounded-full px-1",
        square: "rounded-none",
      },
    },
    defaultVariants: {
      size: "md",
      shape: "rounded",
    },
  },
);

export const inputGroupAddonVariants = cva(
  "flex h-full shrink-0 select-none items-center justify-center bg-section px-3 text-caption font-medium text-section-foreground-muted",
  {
    variants: {
      align: {
        start: "border-r border-line order-first",
        end: "border-l border-line order-last",
      },
    },
    defaultVariants: {
      align: "start",
    },
  },
);
