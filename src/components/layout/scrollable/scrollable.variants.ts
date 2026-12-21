import { cva } from "class-variance-authority";

export const scrollBarVariants = cva(
  "flex touch-none select-none transition-colors duration-150 p-0.5 " +
    "data-[orientation=vertical]:w-2.5 data-[orientation=vertical]:h-full data-[orientation=vertical]:border-l data-[orientation=vertical]:border-l-transparent " +
    "data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:w-full data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:border-t data-[orientation=horizontal]:border-t-transparent",
  {
    variants: {
      orientation: {
        vertical: "data-[orientation=vertical]",
        horizontal: "data-[orientation=horizontal]",
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  },
);
