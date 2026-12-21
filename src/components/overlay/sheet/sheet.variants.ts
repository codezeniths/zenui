import { cva } from "class-variance-authority";

export const sheetVariants = cva(
  "fixed z-dialog flex flex-col font-sans transition ease-in-out duration-300 outline-none " +
    "data-[state=open]:animate-in data-[state=closed]:animate-out max-w-full",
  {
    variants: {
      variant: {
        default: "bg-dialog border-line text-dialog-foreground",
        tinted: "text-dialog-foreground",
      },
      side: {
        top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
        bottom:
          "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
        left: "inset-y-0 left-0 h-full border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left",
        right:
          "inset-y-0 right-0 h-full border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right",
      },
      size: {
        sm: "w-full max-w-sm",
        md: "w-full max-w-md",
        lg: "w-full max-w-xl",
        xl: "w-full max-w-2xl",
        full: "w-full max-w-full",
      },
    },
    defaultVariants: {
      variant: "default",
      side: "right",
      size: "md",
    },
  },
);

export const sheetOverlayVariants = cva(
  "fixed inset-0 z-scrim bg-scrim backdrop-blur-xs duration-300 " +
    "data-[state=open]:animate-in data-[state=closed]:animate-out " +
    "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
);
