import { cva } from "class-variance-authority";

export const tooltipVariants = cva(
  "z-tooltip inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-caption outline-none select-none duration-150 " +
    "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 " +
    "data-[side=bottom]:slide-in-from-top-1 data-[side=left]:slide-in-from-right-1 " +
    "data-[side=right]:slide-in-from-left-1 data-[side=top]:slide-in-from-bottom-1",
  {
    variants: {
      variant: {
        default: "bg-tooltip text-tooltip-foreground border border-line",
        surface: "bg-popover text-popover-foreground border border-line",
        amber: "bg-popover text-popover-foreground border",
        primary: "bg-popover text-popover-foreground border",
        success: "bg-popover text-popover-foreground border",
        destructive: "bg-popover text-popover-foreground border",
      },
      appearance: {
        surface: "",
        tint: "",
      },
    },
    compoundVariants: [
      {
        variant: "amber",
        appearance: "tint",
        className: "bg-amber-subtle text-amber-ink",
      },
      {
        variant: "primary",
        appearance: "tint",
        className: "bg-primary-subtle text-primary-ink",
      },
      {
        variant: "success",
        appearance: "tint",
        className: "bg-success-subtle text-success-ink",
      },
      {
        variant: "destructive",
        appearance: "tint",
        className: "bg-destructive-subtle text-destructive-ink",
      },
    ],
    defaultVariants: {
      variant: "default",
      appearance: "surface",
    },
  },
);

export const tooltipArrowVariants = cva(
  "overflow-visible block relative z-raised pointer-events-none",
  {
    variants: {
      variant: {
        default: "fill-tooltip stroke-line",
        surface: "fill-popover stroke-line",
        amber: "fill-popover",
        primary: "fill-popover",
        success: "fill-popover",
        destructive: "fill-popover",
      },
      appearance: {
        surface: "",
        tint: "",
      },
    },
    compoundVariants: [
      {
        variant: "amber",
        appearance: "tint",
        className: "fill-amber-subtle",
      },
      {
        variant: "primary",
        appearance: "tint",
        className: "fill-primary-subtle",
      },
      {
        variant: "success",
        appearance: "tint",
        className: "fill-success-subtle",
      },
      {
        variant: "destructive",
        appearance: "tint",
        className: "fill-destructive-subtle",
      },
    ],
    defaultVariants: {
      variant: "default",
      appearance: "surface",
    },
  },
);
