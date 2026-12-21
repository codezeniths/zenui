import { cva } from "class-variance-authority";

export const paginationLinkVariants = cva(
  "inline-flex items-center justify-center font-sans font-medium whitespace-nowrap transition-colors select-none " +
    "focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2 " +
    "disabled:pointer-events-none disabled:opacity-40 disabled:text-foreground-faint cursor-pointer rounded-lg",
  {
    variants: {
      isActive: {
        true: "bg-primary text-primary-foreground border border-primary font-semibold",
        false:
          "border border-line bg-section text-section-foreground hover:bg-highlight hover:text-foreground-emphasis",
      },
      size: {
        default: "h-9 min-w-9 px-3 text-sm",
        sm: "h-8 min-w-8 px-2.5 text-xs",
        md: "h-9 min-w-9 px-3 text-sm",
        lg: "h-10 min-w-10 px-3.5 text-base",
        icon: "size-9 p-0",
      },
    },
    defaultVariants: {
      isActive: false,
      size: "default",
    },
  },
);
