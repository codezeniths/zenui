import { cva } from "class-variance-authority";

export const popoverVariants = cva(
  "z-popover w-80 rounded-lg p-4 font-sans text-popover-foreground outline-none duration-150 shadow-float " +
    "data-[state=open]:animate-in data-[state=closed]:animate-out " +
    "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 " +
    "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 " +
    "data-[side=bottom]:slide-in-from-top-1.5 " +
    "data-[side=left]:slide-in-from-right-1.5 " +
    "data-[side=right]:slide-in-from-left-1.5 " +
    "data-[side=top]:slide-in-from-bottom-1.5",
  {
    variants: {
      variant: {
        default: "bg-popover border border-line",
        tinted: "border",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);
