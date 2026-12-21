import { cva } from "class-variance-authority";

export const navVariants = cva(
  "relative flex items-center transition-all select-none font-sans z-header",
  {
    variants: {
      variant: {
        default: "w-full border-b border-line bg-background text-foreground",
        floating:
          "w-fit mx-auto rounded-2xl border border-line bg-popover text-popover-foreground px-4 my-2",
        bordered: "w-full bg-card border-b border-line text-card-foreground",
        minimal: "w-full bg-transparent border-b border-line text-foreground",
      },
      size: {
        sm: "h-12 px-4 gap-3",
        default: "h-16 px-6 gap-4",
        lg: "h-20 px-8 gap-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export const navBrandVariants = cva(
  "flex items-center gap-2.5 font-sans font-bold text-foreground-emphasis cursor-pointer select-none shrink-0",
);

export const navContentVariants = cva(
  "flex flex-1 items-center justify-center gap-1 md:gap-2",
);

export const navItemVariants = cva(
  "relative inline-flex items-center justify-center transition-colors cursor-pointer select-none font-sans",
  {
    variants: {
      variant: {
        default:
          "rounded-lg px-3 py-1.5 text-sm font-medium text-foreground-muted hover:text-foreground-emphasis hover:bg-highlight data-[active=true]:text-foreground-emphasis data-[active=true]:font-semibold data-[active=true]:bg-inset outline-none focus-visible:ring-2 focus-visible:ring-halo",
        pill: "rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground-muted hover:text-foreground-emphasis hover:bg-highlight data-[active=true]:text-primary-foreground data-[active=true]:bg-primary outline-none focus-visible:ring-2 focus-visible:ring-halo",
        subtle:
          "rounded-md px-2.5 py-1 text-xs font-medium text-foreground-subtle hover:text-foreground hover:bg-highlight data-[active=true]:text-primary-ink data-[active=true]:font-semibold outline-none focus-visible:ring-2 focus-visible:ring-halo",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const navActionsVariants = cva("flex items-center gap-2 shrink-0");
