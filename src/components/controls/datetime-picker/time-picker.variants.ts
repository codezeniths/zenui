import { cva } from "class-variance-authority";

export const timePickerVariants = cva(
  "inline-flex items-center gap-1.5 rounded-lg border border-line bg-field p-1 text-field-foreground",
  {
    variants: {
      size: {
        sm: "h-8 text-xs",
        md: "h-10 text-sm",
        lg: "h-12 text-base",
      },
      variant: {
        default: "border-line bg-field text-field-foreground",
        subtle: "border-line bg-section text-section-foreground",
        ghost: "border-transparent bg-transparent text-foreground",
      },
    },
    defaultVariants: {
      size: "md",
      variant: "default",
    },
  },
);
