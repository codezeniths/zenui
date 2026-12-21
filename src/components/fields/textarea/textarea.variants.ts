import { cva } from "class-variance-authority";

export const textareaVariants = cva(
  "flex w-full min-w-0 transition-colors duration-150 outline-none font-sans " +
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-inset disabled:text-foreground-faint",
  {
    variants: {
      variant: {
        unstyled: "",
        default:
          "border border-control bg-field text-field-foreground placeholder:text-field-foreground-muted focus-visible:border-halo focus-visible:ring-1 focus-visible:ring-halo",
        underlined:
          "border-0 border-b-2 border-control bg-transparent text-foreground rounded-none px-0 placeholder:text-foreground-subtle focus-visible:border-primary focus-visible:ring-0",
        filled:
          "border-0 border-b-2 border-transparent bg-inset text-foreground placeholder:text-foreground-subtle focus-visible:border-primary focus-visible:ring-0",
        glass:
          "glass-panel border border-line text-field-foreground placeholder:text-field-foreground-muted backdrop-blur-md focus-visible:border-primary",
      },
      shape: {
        unstyled: "",
        rounded: "rounded-md",
        square: "rounded-none",
      },
      size: {
        unstyled: "",
        sm: "min-h-16 px-2.5 py-1.5 text-caption",
        md: "min-h-24 px-3.5 py-2.5 text-base",
        lg: "min-h-36 px-4 py-3 text-base",
      },
      resize: {
        none: "resize-none",
        vertical: "resize-y",
        horizontal: "resize-x",
        both: "resize",
      },
    },
    defaultVariants: {
      variant: "default",
      shape: "rounded",
      size: "md",
      resize: "vertical",
    },
  },
);
