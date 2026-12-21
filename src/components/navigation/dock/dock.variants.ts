import { cva } from "class-variance-authority";

export const dockRootVariants = cva(
  "relative flex items-center justify-center p-2 rounded-2xl bg-popover text-popover-foreground border border-line shadow-float select-none transition-all duration-200",
  {
    variants: {
      orientation: {
        horizontal: "flex-row h-14 w-auto gap-2",
        vertical: "flex-col w-14 h-auto gap-2",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  },
);

export const dockItemVariants = cva(
  "relative flex items-center justify-center rounded-full p-2 transition-colors cursor-pointer " +
    "text-popover-foreground-muted hover:text-popover-foreground hover:bg-highlight",
  {
    variants: {
      active: {
        true: "bg-primary text-primary-foreground rounded-full",
        false: "",
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);
