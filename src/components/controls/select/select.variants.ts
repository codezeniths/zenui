import { cva } from "class-variance-authority";

export const selectTriggerVariants = cva(
  "flex w-full items-center justify-between rounded-md font-sans text-field-foreground outline-none transition-colors duration-150 " +
    "hover:border-control " +
    "focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2 " +
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-inset " +
    "data-placeholder:text-field-foreground-muted [&>span]:line-clamp-1",
  {
    variants: {
      size: {
        sm: "h-8 px-2.5 text-xs",
        md: "h-10 px-3.5 text-sm",
        lg: "h-12 px-4 text-base",
      },
      shape: {
        rounded: "rounded-md",
        pill: "rounded-full px-5",
        square: "rounded-none",
      },
      variant: {
        default: "border border-control bg-field",
        subtle: "border border-line bg-inset hover:bg-highlight",
        ghost: "border-0 bg-transparent hover:bg-highlight",
      },
    },
    defaultVariants: {
      size: "md",
      shape: "rounded",
      variant: "default",
    },
  },
);
