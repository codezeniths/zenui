import { cva } from "class-variance-authority";

export const menubarRootVariants = cva(
  "flex h-9 items-center gap-1 rounded-lg border border-line bg-card text-card-foreground p-1 font-sans text-sm select-none",
);

export const menubarTriggerVariants = cva(
  "flex cursor-pointer select-none items-center rounded-md px-2.5 py-1 text-sm font-medium outline-none transition-colors " +
    "hover:bg-highlight hover:text-card-foreground focus:bg-highlight focus:text-card-foreground " +
    "data-[state=open]:bg-highlight data-[state=open]:text-card-foreground",
);

export const menubarContentVariants = cva(
  "z-dropdown min-w-48 overflow-hidden rounded-xl border border-line bg-popover p-1 font-sans text-popover-foreground shadow-float " +
    "data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 " +
    "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 " +
    "data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
);

export const menubarItemVariants = cva(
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
