import { cva } from "class-variance-authority";

export const datePickerTriggerVariants = cva(
  [
    "inline-flex items-center justify-between gap-2.5 rounded-lg border border-line bg-field font-sans text-field-foreground transition-colors duration-150",
    "hover:border-control hover:bg-section hover:text-section-foreground",
    "focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2",
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-inset",
  ],
  {
    variants: {
      size: {
        sm: "h-8 px-2.5 text-xs",
        md: "h-10 px-3.5 text-sm",
        lg: "h-12 px-4 text-base",
      },
      variant: {
        default: "border-line bg-field text-field-foreground",
        subtle: "border-line bg-section text-section-foreground",
        ghost:
          "border-transparent bg-transparent text-foreground hover:bg-section",
      },
    },
    defaultVariants: {
      size: "md",
      variant: "default",
    },
  },
);
