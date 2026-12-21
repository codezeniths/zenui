import { cva, type VariantProps } from "class-variance-authority";

export const stepIndicatorVariants = cva(
  "relative z-raised flex items-center justify-center font-sans font-medium select-none transition-colors duration-200 shrink-0",
  {
    variants: {
      status: {
        upcoming: "bg-inset text-foreground-muted border border-line",
        active:
          "bg-primary text-primary-foreground border border-primary ring-2 ring-halo",
        completed: "bg-primary-subtle text-primary-ink border border-primary",
      },
      size: {
        sm: "size-7 text-xs rounded-full",
        md: "size-9 text-sm rounded-full",
        lg: "size-11 text-base rounded-full",
      },
      variant: {
        default: "",
        inline: "size-7 text-xs rounded-full",
        segmented: "sr-only",
        cards: "size-8 text-xs rounded-lg",
        pills: "size-6 text-xs rounded-full",
        timeline: "size-8 text-xs rounded-full",
        dots: "size-2.5 p-0 rounded-full",
      },
    },
    compoundVariants: [
      {
        variant: "dots",
        status: "active",
        className: "ring-4 ring-halo",
      },
    ],
    defaultVariants: {
      status: "upcoming",
      size: "md",
      variant: "default",
    },
  },
);

export const stepConnectorVariants = cva(
  "transition-colors duration-300 rounded-full overflow-hidden",
  {
    variants: {
      orientation: {
        horizontal: "h-0.75 flex-1 min-w-8 self-center mx-2",
        vertical: "w-0.75 flex-1 min-h-8 mx-auto my-1",
      },
      filled: {
        true: "bg-primary",
        false: "bg-inset",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
      filled: false,
    },
  },
);

export type StepIndicatorVariantProps = VariantProps<
  typeof stepIndicatorVariants
>;
export type StepConnectorVariantProps = VariantProps<
  typeof stepConnectorVariants
>;
