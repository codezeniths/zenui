import { cva } from "class-variance-authority";

export const dropdownMenuContentVariants = cva(
  "z-dropdown min-w-32 overflow-hidden rounded-xl border border-line bg-popover p-1 font-sans text-popover-foreground shadow-float " +
    "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 " +
    "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 " +
    "data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
);

export const dropdownMenuItemVariants = cva(
  "relative flex cursor-pointer select-none items-center rounded-lg px-2.5 py-1.5 text-sm outline-none transition-colors " +
    "hover:bg-highlight focus:bg-highlight hover:text-popover-foreground focus:text-popover-foreground " +
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
  {
    variants: {
      inset: {
        true: "pl-8",
        false: "",
      },
    },
    defaultVariants: {
      inset: false,
    },
  },
);
