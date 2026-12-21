import { cva } from "class-variance-authority";

export const markingMenuSurfaceVariants = cva(
  "relative h-110 w-full touch-none select-none overflow-hidden rounded-2xl border border-line bg-card text-card-foreground transition-colors",
  {
    variants: {
      open: {
        true: "cursor-default",
        false: "cursor-crosshair",
      },
    },
    defaultVariants: {
      open: false,
    },
  },
);

export const markingMenuTriggerVariants = cva(
  "absolute top-4 right-4 rounded-lg border border-line bg-card px-2.5 py-1.5 font-medium text-xs text-card-foreground-muted transition-colors duration-150 ease-out hover:text-card-foreground hover:bg-highlight focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2 cursor-pointer",
);

export const markingMenuDiscVariants = cva(
  "absolute inset-0 rounded-full border border-line bg-popover shadow-float",
);

export const markingMenuHubVariants = cva(
  "absolute top-1/2 left-1/2 flex items-center justify-center rounded-full border border-line bg-card",
);
