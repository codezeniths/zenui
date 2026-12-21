import { cva } from "class-variance-authority";

export const phoneInputContainerVariants = cva(
  "group/phone-input relative flex w-full min-w-0 items-center overflow-hidden transition-all duration-150 " +
    "has-disabled:cursor-not-allowed has-disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-8 text-xs",
        md: "h-10 text-sm",
        lg: "h-12 text-base",
      },
      shape: {
        rounded: "rounded-md",
        pill: "rounded-full px-1",
        square: "rounded-none",
      },
      variant: {
        default:
          "border border-line bg-field text-field-foreground focus-within:border-primary focus-within:ring-2 focus-within:ring-halo",
        subtle:
          "border border-line bg-section text-section-foreground focus-within:border-primary focus-within:ring-2 focus-within:ring-halo",
        underlined:
          "border-0 border-b border-line bg-transparent rounded-none shadow-none focus-within:border-b-2 focus-within:border-primary focus-within:ring-0",
      },
    },
    compoundVariants: [
      {
        variant: "underlined",
        class: "rounded-none px-0",
      },
    ],
    defaultVariants: {
      size: "md",
      shape: "rounded",
      variant: "default",
    },
  },
);
