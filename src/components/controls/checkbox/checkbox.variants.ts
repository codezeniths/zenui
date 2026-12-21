import { cva } from "class-variance-authority";

export const checkboxVariants = cva(
  "peer relative flex shrink-0 items-center justify-center outline-none transition-colors duration-150 " +
    "border bg-field " +
    "focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2 " +
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-inset",
  {
    variants: {
      shape: {
        minimal: "rounded-2xs",
        circle: "rounded-full",
      },
      size: {
        sm: "size-3.5",
        md: "size-4",
        lg: "size-5",
      },
      variant: {
        solid:
          "data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=checked]:text-primary-foreground " +
          "data-[state=indeterminate]:bg-primary data-[state=indeterminate]:border-primary data-[state=indeterminate]:text-primary-foreground",
        tint:
          "data-[state=checked]:bg-primary-subtle data-[state=checked]:text-primary-ink " +
          "data-[state=indeterminate]:bg-primary-subtle data-[state=indeterminate]:text-primary-ink",
        secondary:
          "data-[state=checked]:bg-secondary data-[state=checked]:border-control data-[state=checked]:text-secondary-foreground " +
          "data-[state=indeterminate]:bg-secondary data-[state=indeterminate]:border-control data-[state=indeterminate]:text-secondary-foreground",
        "secondary-tint":
          "data-[state=checked]:bg-secondary-subtle data-[state=checked]:text-secondary-ink " +
          "data-[state=indeterminate]:bg-secondary-subtle data-[state=indeterminate]:text-secondary-ink",
        success:
          "data-[state=checked]:bg-success data-[state=checked]:border-success data-[state=checked]:text-success-foreground " +
          "data-[state=indeterminate]:bg-success data-[state=indeterminate]:border-success data-[state=indeterminate]:text-success-foreground",
        "success-tint":
          "data-[state=checked]:bg-success-subtle data-[state=checked]:text-success-ink " +
          "data-[state=indeterminate]:bg-success-subtle data-[state=indeterminate]:text-success-ink",
        warning:
          "data-[state=checked]:bg-warning data-[state=checked]:border-warning data-[state=checked]:text-warning-foreground " +
          "data-[state=indeterminate]:bg-warning data-[state=indeterminate]:border-warning data-[state=indeterminate]:text-warning-foreground",
        "warning-tint":
          "data-[state=checked]:bg-warning-subtle data-[state=checked]:text-warning-ink " +
          "data-[state=indeterminate]:bg-warning-subtle data-[state=indeterminate]:text-warning-ink",
        info:
          "data-[state=checked]:bg-info data-[state=checked]:border-info data-[state=checked]:text-info-foreground " +
          "data-[state=indeterminate]:bg-info data-[state=indeterminate]:border-info data-[state=indeterminate]:text-info-foreground",
        "info-tint":
          "data-[state=checked]:bg-info-subtle data-[state=checked]:text-info-ink " +
          "data-[state=indeterminate]:bg-info-subtle data-[state=indeterminate]:text-info-ink",
        destructive:
          "data-[state=checked]:bg-destructive data-[state=checked]:border-destructive data-[state=checked]:text-destructive-foreground " +
          "data-[state=indeterminate]:bg-destructive data-[state=indeterminate]:border-destructive data-[state=indeterminate]:text-destructive-foreground",
        "destructive-tint":
          "data-[state=checked]:bg-destructive-subtle data-[state=checked]:text-destructive-ink " +
          "data-[state=indeterminate]:bg-destructive-subtle data-[state=indeterminate]:text-destructive-ink",
        rose:
          "data-[state=checked]:bg-rose data-[state=checked]:border-rose data-[state=checked]:text-rose-foreground " +
          "data-[state=indeterminate]:bg-rose data-[state=indeterminate]:border-rose data-[state=indeterminate]:text-rose-foreground",
        "rose-tint":
          "data-[state=checked]:bg-rose-subtle data-[state=checked]:text-rose-ink " +
          "data-[state=indeterminate]:bg-rose-subtle data-[state=indeterminate]:text-rose-ink",
        orange:
          "data-[state=checked]:bg-orange data-[state=checked]:border-orange data-[state=checked]:text-orange-foreground " +
          "data-[state=indeterminate]:bg-orange data-[state=indeterminate]:border-orange data-[state=indeterminate]:text-orange-foreground",
        "orange-tint":
          "data-[state=checked]:bg-orange-subtle data-[state=checked]:text-orange-ink " +
          "data-[state=indeterminate]:bg-orange-subtle data-[state=indeterminate]:text-orange-ink",
        amber:
          "data-[state=checked]:bg-amber data-[state=checked]:border-amber data-[state=checked]:text-amber-foreground " +
          "data-[state=indeterminate]:bg-amber data-[state=indeterminate]:border-amber data-[state=indeterminate]:text-amber-foreground",
        "amber-tint":
          "data-[state=checked]:bg-amber-subtle data-[state=checked]:text-amber-ink " +
          "data-[state=indeterminate]:bg-amber-subtle data-[state=indeterminate]:text-amber-ink",
        gold:
          "data-[state=checked]:bg-gold data-[state=checked]:border-gold data-[state=checked]:text-gold-foreground " +
          "data-[state=indeterminate]:bg-gold data-[state=indeterminate]:border-gold data-[state=indeterminate]:text-gold-foreground",
        "gold-tint":
          "data-[state=checked]:bg-gold-subtle data-[state=checked]:text-gold-ink " +
          "data-[state=indeterminate]:bg-gold-subtle data-[state=indeterminate]:text-gold-ink",
        olive:
          "data-[state=checked]:bg-olive data-[state=checked]:border-olive data-[state=checked]:text-olive-foreground " +
          "data-[state=indeterminate]:bg-olive data-[state=indeterminate]:border-olive data-[state=indeterminate]:text-olive-foreground",
        "olive-tint":
          "data-[state=checked]:bg-olive-subtle data-[state=checked]:text-olive-ink " +
          "data-[state=indeterminate]:bg-olive-subtle data-[state=indeterminate]:text-olive-ink",
        emerald:
          "data-[state=checked]:bg-emerald data-[state=checked]:border-emerald data-[state=checked]:text-emerald-foreground " +
          "data-[state=indeterminate]:bg-emerald data-[state=indeterminate]:border-emerald data-[state=indeterminate]:text-emerald-foreground",
        "emerald-tint":
          "data-[state=checked]:bg-emerald-subtle data-[state=checked]:text-emerald-ink " +
          "data-[state=indeterminate]:bg-emerald-subtle data-[state=indeterminate]:text-emerald-ink",
        teal:
          "data-[state=checked]:bg-teal data-[state=checked]:border-teal data-[state=checked]:text-teal-foreground " +
          "data-[state=indeterminate]:bg-teal data-[state=indeterminate]:border-teal data-[state=indeterminate]:text-teal-foreground",
        "teal-tint":
          "data-[state=checked]:bg-teal-subtle data-[state=checked]:text-teal-ink " +
          "data-[state=indeterminate]:bg-teal-subtle data-[state=indeterminate]:text-teal-ink",
        cyan:
          "data-[state=checked]:bg-cyan data-[state=checked]:border-cyan data-[state=checked]:text-cyan-foreground " +
          "data-[state=indeterminate]:bg-cyan data-[state=indeterminate]:border-cyan data-[state=indeterminate]:text-cyan-foreground",
        "cyan-tint":
          "data-[state=checked]:bg-cyan-subtle data-[state=checked]:text-cyan-ink " +
          "data-[state=indeterminate]:bg-cyan-subtle data-[state=indeterminate]:text-cyan-ink",
        indigo:
          "data-[state=checked]:bg-indigo data-[state=checked]:border-indigo data-[state=checked]:text-indigo-foreground " +
          "data-[state=indeterminate]:bg-indigo data-[state=indeterminate]:border-indigo data-[state=indeterminate]:text-indigo-foreground",
        "indigo-tint":
          "data-[state=checked]:bg-indigo-subtle data-[state=checked]:text-indigo-ink " +
          "data-[state=indeterminate]:bg-indigo-subtle data-[state=indeterminate]:text-indigo-ink",
        violet:
          "data-[state=checked]:bg-violet data-[state=checked]:border-violet data-[state=checked]:text-violet-foreground " +
          "data-[state=indeterminate]:bg-violet data-[state=indeterminate]:border-violet data-[state=indeterminate]:text-violet-foreground",
        "violet-tint":
          "data-[state=checked]:bg-violet-subtle data-[state=checked]:text-violet-ink " +
          "data-[state=indeterminate]:bg-violet-subtle data-[state=indeterminate]:text-violet-ink",
        fuchsia:
          "data-[state=checked]:bg-fuchsia data-[state=checked]:border-fuchsia data-[state=checked]:text-fuchsia-foreground " +
          "data-[state=indeterminate]:bg-fuchsia data-[state=indeterminate]:border-fuchsia data-[state=indeterminate]:text-fuchsia-foreground",
        "fuchsia-tint":
          "data-[state=checked]:bg-fuchsia-subtle data-[state=checked]:text-fuchsia-ink " +
          "data-[state=indeterminate]:bg-fuchsia-subtle data-[state=indeterminate]:text-fuchsia-ink",
      },
    },
    defaultVariants: {
      shape: "minimal",
      size: "md",
      variant: "solid",
    },
  },
);
