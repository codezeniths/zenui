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
        primary: "bg-popover text-popover-foreground border",
        secondary: "bg-popover text-popover-foreground border",
        success: "bg-popover text-popover-foreground border",
        warning: "bg-popover text-popover-foreground border",
        info: "bg-popover text-popover-foreground border",
        destructive: "bg-popover text-popover-foreground border",
        rose: "bg-popover text-popover-foreground border",
        orange: "bg-popover text-popover-foreground border",
        amber: "bg-popover text-popover-foreground border",
        gold: "bg-popover text-popover-foreground border",
        olive: "bg-popover text-popover-foreground border",
        emerald: "bg-popover text-popover-foreground border",
        teal: "bg-popover text-popover-foreground border",
        cyan: "bg-popover text-popover-foreground border",
        indigo: "bg-popover text-popover-foreground border",
        violet: "bg-popover text-popover-foreground border",
        fuchsia: "bg-popover text-popover-foreground border",
      },
      appearance: {
        surface: "",
        tint: "",
      },
    },
    compoundVariants: [
      {
        variant: "primary",
        appearance: "tint",
        className: "bg-primary-subtle text-primary-ink",
      },
      {
        variant: "secondary",
        appearance: "tint",
        className: "bg-secondary-subtle text-secondary-ink",
      },
      {
        variant: "success",
        appearance: "tint",
        className: "bg-success-subtle text-success-ink",
      },
      {
        variant: "warning",
        appearance: "tint",
        className: "bg-warning-subtle text-warning-ink",
      },
      {
        variant: "info",
        appearance: "tint",
        className: "bg-info-subtle text-info-ink",
      },
      {
        variant: "destructive",
        appearance: "tint",
        className: "bg-destructive-subtle text-destructive-ink",
      },
      {
        variant: "rose",
        appearance: "tint",
        className: "bg-rose-subtle text-rose-ink",
      },
      {
        variant: "orange",
        appearance: "tint",
        className: "bg-orange-subtle text-orange-ink",
      },
      {
        variant: "amber",
        appearance: "tint",
        className: "bg-amber-subtle text-amber-ink",
      },
      {
        variant: "gold",
        appearance: "tint",
        className: "bg-gold-subtle text-gold-ink",
      },
      {
        variant: "olive",
        appearance: "tint",
        className: "bg-olive-subtle text-olive-ink",
      },
      {
        variant: "emerald",
        appearance: "tint",
        className: "bg-emerald-subtle text-emerald-ink",
      },
      {
        variant: "teal",
        appearance: "tint",
        className: "bg-teal-subtle text-teal-ink",
      },
      {
        variant: "cyan",
        appearance: "tint",
        className: "bg-cyan-subtle text-cyan-ink",
      },
      {
        variant: "indigo",
        appearance: "tint",
        className: "bg-indigo-subtle text-indigo-ink",
      },
      {
        variant: "violet",
        appearance: "tint",
        className: "bg-violet-subtle text-violet-ink",
      },
      {
        variant: "fuchsia",
        appearance: "tint",
        className: "bg-fuchsia-subtle text-fuchsia-ink",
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
        primary: "fill-popover",
        secondary: "fill-popover",
        success: "fill-popover",
        warning: "fill-popover",
        info: "fill-popover",
        destructive: "fill-popover",
        rose: "fill-popover",
        orange: "fill-popover",
        amber: "fill-popover",
        gold: "fill-popover",
        olive: "fill-popover",
        emerald: "fill-popover",
        teal: "fill-popover",
        cyan: "fill-popover",
        indigo: "fill-popover",
        violet: "fill-popover",
        fuchsia: "fill-popover",
      },
      appearance: {
        surface: "",
        tint: "",
      },
    },
    compoundVariants: [
      {
        variant: "primary",
        appearance: "tint",
        className: "fill-primary-subtle",
      },
      {
        variant: "secondary",
        appearance: "tint",
        className: "fill-secondary-subtle",
      },
      {
        variant: "success",
        appearance: "tint",
        className: "fill-success-subtle",
      },
      {
        variant: "warning",
        appearance: "tint",
        className: "fill-warning-subtle",
      },
      {
        variant: "info",
        appearance: "tint",
        className: "fill-info-subtle",
      },
      {
        variant: "destructive",
        appearance: "tint",
        className: "fill-destructive-subtle",
      },
      {
        variant: "rose",
        appearance: "tint",
        className: "fill-rose-subtle",
      },
      {
        variant: "orange",
        appearance: "tint",
        className: "fill-orange-subtle",
      },
      {
        variant: "amber",
        appearance: "tint",
        className: "fill-amber-subtle",
      },
      {
        variant: "gold",
        appearance: "tint",
        className: "fill-gold-subtle",
      },
      {
        variant: "olive",
        appearance: "tint",
        className: "fill-olive-subtle",
      },
      {
        variant: "emerald",
        appearance: "tint",
        className: "fill-emerald-subtle",
      },
      {
        variant: "teal",
        appearance: "tint",
        className: "fill-teal-subtle",
      },
      {
        variant: "cyan",
        appearance: "tint",
        className: "fill-cyan-subtle",
      },
      {
        variant: "indigo",
        appearance: "tint",
        className: "fill-indigo-subtle",
      },
      {
        variant: "violet",
        appearance: "tint",
        className: "fill-violet-subtle",
      },
      {
        variant: "fuchsia",
        appearance: "tint",
        className: "fill-fuchsia-subtle",
      },
    ],
    defaultVariants: {
      variant: "default",
      appearance: "surface",
    },
  },
);
