import { cva } from "class-variance-authority";

export const navigationMenuTriggerVariants = cva(
  "group inline-flex h-9 w-max items-center justify-center rounded-md px-3 py-2 font-sans text-sm font-medium transition-colors " +
    "text-foreground-muted hover:bg-highlight hover:text-foreground-emphasis " +
    "focus:bg-highlight focus:text-foreground-emphasis focus:outline-none " +
    "disabled:pointer-events-none disabled:opacity-50 " +
    "data-[state=open]:bg-highlight data-[state=open]:text-foreground-emphasis",
);

export const navigationMenuViewportVariants = cva(
  "zen-navigation-menu-viewport origin-top relative mt-1.5 overflow-hidden " +
    "rounded-xl border border-line bg-popover text-popover-foreground shadow-float z-dropdown " +
    "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90",
);

export const navigationMenuLinkVariants = cva(
  "group rounded-lg font-sans no-underline outline-none transition-colors " +
    "text-foreground-muted hover:bg-highlight hover:text-foreground-emphasis focus:bg-highlight focus:text-foreground-emphasis",
  {
    variants: {
      variant: {
        trigger:
          "inline-flex h-9 w-max items-center justify-center rounded-md px-3 py-2 text-sm font-medium",
        card: "flex w-full flex-col gap-1 p-3 text-left text-sm leading-normal",
        unstyled: "",
      },
    },
    defaultVariants: {
      variant: "trigger",
    },
  },
);
