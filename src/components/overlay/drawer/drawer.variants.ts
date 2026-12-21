import { cva } from "class-variance-authority";

export const drawerContentVariants = cva(
  "fixed z-dialog flex flex-col font-sans outline-none transition-transform duration-300 ease-out",
  {
    variants: {
      variant: {
        default: "bg-dialog border-line text-dialog-foreground",
        tinted: "text-dialog-foreground",
      },
      direction: {
        bottom: "inset-x-0 bottom-0 rounded-t-2xl border-t",
        top: "inset-x-0 top-0 rounded-b-2xl border-b",
        left: "inset-y-0 left-0 w-3/4 sm:max-w-sm rounded-r-2xl border-r h-full",
        right:
          "inset-y-0 right-0 w-3/4 sm:max-w-sm rounded-l-2xl border-l h-full",
      },
    },
    defaultVariants: {
      variant: "default",
      direction: "bottom",
    },
  },
);

export const drawerOverlayVariants = cva(
  "fixed inset-0 z-scrim bg-scrim backdrop-blur-xs duration-200",
);

export const drawerHandleVariants = cva(
  "mx-auto my-3 h-1.5 w-12 rounded-full bg-control hover:bg-foreground-muted transition-all duration-200 shrink-0 cursor-grab active:cursor-grabbing hover:w-16",
);
