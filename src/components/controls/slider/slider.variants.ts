import { cva } from "class-variance-authority";

export const sliderTrackVariants = cva(
  "relative grow overflow-hidden rounded-full bg-inset border border-line " +
    "data-[orientation=horizontal]:h-2 data-[orientation=horizontal]:w-full " +
    "data-[orientation=vertical]:w-2 data-[orientation=vertical]:h-full",
);

export const sliderRangeVariants = cva(
  "absolute bg-primary rounded-full " +
    "data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
);

export const sliderThumbVariants = cva(
  "block size-4.5 rounded-full border-2 border-primary bg-card transition-transform duration-100 " +
    "hover:scale-110 active:scale-95 " +
    "focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2 " +
    "disabled:pointer-events-none disabled:opacity-50",
);
