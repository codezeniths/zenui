import { cva } from "class-variance-authority";

export const switchVariants = cva(
  "peer inline-flex shrink-0 cursor-pointer items-center rounded-full border border-control transition-colors duration-200 outline-none " +
    "bg-inset focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2 " +
    "disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-4 w-7",
        md: "h-6 w-11",
        lg: "h-7 w-14",
      },
      color: {
        primary:
          "data-[state=checked]:bg-primary data-[state=checked]:border-primary",
        secondary:
          "data-[state=checked]:bg-secondary data-[state=checked]:border-secondary",
        success:
          "data-[state=checked]:bg-success data-[state=checked]:border-success",
        warning:
          "data-[state=checked]:bg-warning data-[state=checked]:border-warning",
        info: "data-[state=checked]:bg-info data-[state=checked]:border-info",
        destructive:
          "data-[state=checked]:bg-destructive data-[state=checked]:border-destructive",
        rose: "data-[state=checked]:bg-rose data-[state=checked]:border-rose",
        orange:
          "data-[state=checked]:bg-orange data-[state=checked]:border-orange",
        amber:
          "data-[state=checked]:bg-amber data-[state=checked]:border-amber",
        gold: "data-[state=checked]:bg-gold data-[state=checked]:border-gold",
        olive:
          "data-[state=checked]:bg-olive data-[state=checked]:border-olive",
        emerald:
          "data-[state=checked]:bg-emerald data-[state=checked]:border-emerald",
        teal: "data-[state=checked]:bg-teal data-[state=checked]:border-teal",
        cyan: "data-[state=checked]:bg-cyan data-[state=checked]:border-cyan",
        indigo:
          "data-[state=checked]:bg-indigo data-[state=checked]:border-indigo",
        violet:
          "data-[state=checked]:bg-violet data-[state=checked]:border-violet",
        fuchsia:
          "data-[state=checked]:bg-fuchsia data-[state=checked]:border-fuchsia",
      },
    },
    defaultVariants: {
      size: "md",
      color: "primary",
    },
  },
);

export const switchThumbVariants = cva(
  "pointer-events-none flex items-center justify-center rounded-full bg-card border border-line transition-transform duration-200 text-card-foreground data-[state=checked]:border-transparent",
  {
    variants: {
      size: {
        sm: "size-3 data-[state=checked]:translate-x-3 data-[state=unchecked]:translate-x-0 [&>svg]:size-2",
        md: "size-5 data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0 [&>svg]:size-3",
        lg: "size-6 data-[state=checked]:translate-x-7 data-[state=unchecked]:translate-x-0 [&>svg]:size-3.5",
      },
      color: {
        primary:
          "data-[state=checked]:bg-primary-foreground data-[state=checked]:text-primary",
        secondary:
          "data-[state=checked]:bg-secondary-foreground data-[state=checked]:text-secondary",
        success:
          "data-[state=checked]:bg-success-foreground data-[state=checked]:text-success",
        warning:
          "data-[state=checked]:bg-warning-foreground data-[state=checked]:text-warning",
        info: "data-[state=checked]:bg-info-foreground data-[state=checked]:text-info",
        destructive:
          "data-[state=checked]:bg-destructive-foreground data-[state=checked]:text-destructive",
        rose: "data-[state=checked]:bg-rose-foreground data-[state=checked]:text-rose",
        orange:
          "data-[state=checked]:bg-orange-foreground data-[state=checked]:text-orange",
        amber:
          "data-[state=checked]:bg-amber-foreground data-[state=checked]:text-amber",
        gold: "data-[state=checked]:bg-gold-foreground data-[state=checked]:text-gold",
        olive:
          "data-[state=checked]:bg-olive-foreground data-[state=checked]:text-olive",
        emerald:
          "data-[state=checked]:bg-emerald-foreground data-[state=checked]:text-emerald",
        teal: "data-[state=checked]:bg-teal-foreground data-[state=checked]:text-teal",
        cyan: "data-[state=checked]:bg-cyan-foreground data-[state=checked]:text-cyan",
        indigo:
          "data-[state=checked]:bg-indigo-foreground data-[state=checked]:text-indigo",
        violet:
          "data-[state=checked]:bg-violet-foreground data-[state=checked]:text-violet",
        fuchsia:
          "data-[state=checked]:bg-fuchsia-foreground data-[state=checked]:text-fuchsia",
      },
    },
    defaultVariants: {
      size: "md",
      color: "primary",
    },
  },
);
