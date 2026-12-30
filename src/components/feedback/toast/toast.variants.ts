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
        rose: "zen-toast-color-rose",
        orange: "zen-toast-color-orange",
        amber: "zen-toast-color-amber",
        gold: "zen-toast-color-gold",
        olive: "zen-toast-color-olive",
        emerald: "zen-toast-color-emerald",
        teal: "zen-toast-color-teal",
        cyan: "zen-toast-color-cyan",
        indigo: "zen-toast-color-indigo",
        violet: "zen-toast-color-violet",
        fuchsia: "zen-toast-color-fuchsia",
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
        variant: "solid",
        color: "rose",
        className: "bg-rose text-rose-foreground",
      },
      {
        variant: "solid",
        color: "orange",
        className: "bg-orange text-orange-foreground",
      },
      {
        variant: "solid",
        color: "amber",
        className: "bg-amber text-amber-foreground",
      },
      {
        variant: "solid",
        color: "gold",
        className: "bg-gold text-gold-foreground",
      },
      {
        variant: "solid",
        color: "olive",
        className: "bg-olive text-olive-foreground",
      },
      {
        variant: "solid",
        color: "emerald",
        className: "bg-emerald text-emerald-foreground",
      },
      {
        variant: "solid",
        color: "teal",
        className: "bg-teal text-teal-foreground",
      },
      {
        variant: "solid",
        color: "cyan",
        className: "bg-cyan text-cyan-foreground",
      },
      {
        variant: "solid",
        color: "indigo",
        className: "bg-indigo text-indigo-foreground",
      },
      {
        variant: "solid",
        color: "fuchsia",
        className: "bg-fuchsia text-fuchsia-foreground",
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
      {
        variant: "left-accent",
        color: "rose",
        className: "border-l-rose",
      },
      {
        variant: "left-accent",
        color: "orange",
        className: "border-l-orange",
      },
      {
        variant: "left-accent",
        color: "amber",
        className: "border-l-amber",
      },
      {
        variant: "left-accent",
        color: "gold",
        className: "border-l-gold",
      },
      {
        variant: "left-accent",
        color: "olive",
        className: "border-l-olive",
      },
      {
        variant: "left-accent",
        color: "emerald",
        className: "border-l-emerald",
      },
      {
        variant: "left-accent",
        color: "teal",
        className: "border-l-teal",
      },
      {
        variant: "left-accent",
        color: "cyan",
        className: "border-l-cyan",
      },
      {
        variant: "left-accent",
        color: "indigo",
        className: "border-l-indigo",
      },
      {
        variant: "left-accent",
        color: "fuchsia",
        className: "border-l-fuchsia",
      },
    ],
    defaultVariants: {
      variant: "tint",
      color: "neutral",
    },
  },
);

export type ToastVariantProps = VariantProps<typeof toastVariants>;
