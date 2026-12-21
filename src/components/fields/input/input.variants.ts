import { cva } from "class-variance-authority";

export const inputVariants = cva(
  "flex w-full min-w-0 transition-colors duration-150 outline-none font-sans " +
    "file:inline-flex file:border-0 file:bg-transparent file:text-field-foreground file:font-medium " +
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-inset disabled:text-foreground-faint",
  {
    variants: {
      variant: {
        default:
          "border border-control bg-field text-field-foreground placeholder:text-field-foreground-muted focus-visible:border-halo focus-visible:ring-1 focus-visible:ring-halo",
        filled:
          "border-0 border-b-2 border-transparent bg-inset text-foreground placeholder:text-foreground-subtle focus-visible:border-primary focus-visible:ring-0",
        underlined:
          "border-0 border-b-2 border-control bg-transparent text-foreground rounded-none px-0 placeholder:text-foreground-subtle focus-visible:border-primary focus-visible:ring-0",
        flush:
          "border-0 bg-transparent text-foreground px-0 placeholder:text-foreground-subtle focus-visible:ring-0",
      },
      shape: {
        rounded: "rounded-md",
        pill: "rounded-full",
        square: "rounded-none",
      },
      size: {
        sm: "h-8 px-2.5 text-caption",
        md: "h-10 px-3.5 text-base",
        lg: "h-12 px-4 text-base",
      },
    },
    compoundVariants: [
      {
        variant: ["default", "filled"],
        shape: "pill",
        class: "px-5",
      },
      {
        variant: ["underlined", "flush"],
        size: ["sm", "md", "lg"],
        class: "px-0 rounded-none",
      },
    ],
    defaultVariants: {
      variant: "default",
      shape: "rounded",
      size: "md",
    },
  },
);
