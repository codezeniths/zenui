import { cva } from "class-variance-authority";

export const locationInputVariants = cva(
  "group/location relative flex w-full items-center outline-none transition-all duration-200",
  {
    variants: {
      variant: {
        default:
          "border border-control bg-field text-field-foreground placeholder:text-field-foreground-muted focus-within:border-halo focus-within:ring-2 focus-within:ring-halo",
        filled:
          "border border-transparent bg-inset text-foreground placeholder:text-foreground-subtle focus-within:border-control focus-within:bg-field focus-within:text-field-foreground focus-within:ring-2 focus-within:ring-halo",
        ghost:
          "rounded-none border-0 border-b border-line bg-transparent px-0 text-foreground focus-within:border-primary focus-within:ring-0",
      },
      size: {
        sm: "h-8 gap-1.5 px-2.5 text-xs",
        md: "h-10 gap-2 px-3 text-sm",
        lg: "h-12 gap-2.5 px-3.5 text-base",
      },
      shape: {
        rounded: "rounded-lg",
        pill: "rounded-full",
        sharp: "rounded-none",
      },
    },
    compoundVariants: [
      {
        variant: "ghost",
        class: "rounded-none px-0",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "md",
      shape: "rounded",
    },
  },
);

export const locationDropdownVariants = cva(
  "zen-location-dropdown z-popover overflow-hidden rounded-xl border border-line bg-popover p-1.5 text-popover-foreground focus:outline-none animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
);

export const locationItemVariants = cva(
  "group/item relative flex w-full cursor-pointer select-none items-center justify-between rounded-lg px-2.5 py-2 text-left outline-none transition-colors",
  {
    variants: {
      isActive: {
        true: "bg-highlight text-foreground-emphasis",
        false: "text-popover-foreground hover:bg-highlight",
      },
      isSelected: {
        true: "bg-popover-inset font-medium",
        false: "",
      },
    },
    defaultVariants: {
      isActive: false,
      isSelected: false,
    },
  },
);
