import { cva } from "class-variance-authority";

export const resizableHandleVariants = cva(
  "relative flex w-px items-center justify-center bg-line " +
    "hover:bg-primary transition-colors duration-150 " +
    "focus-visible:outline-halo focus-visible:outline-1 outline-none " +
    "after:absolute after:inset-y-0 after:left-1/2 after:w-2 after:-translate-x-1/2 " +
    "aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full " +
    "aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:top-1/2 " +
    "aria-[orientation=horizontal]:after:h-2 aria-[orientation=horizontal]:after:w-full " +
    "aria-[orientation=horizontal]:after:-translate-y-1/2 aria-[orientation=horizontal]:after:translate-x-0",
);
