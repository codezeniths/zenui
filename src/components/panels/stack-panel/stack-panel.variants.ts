import { cva } from "class-variance-authority";

export const stackPanelVariants = cva(
  "relative flex flex-col w-full overflow-hidden rounded-xl border border-line bg-card text-card-foreground font-sans",
);

export const stackPanelRowVariants = cva(
  "flex w-full items-center justify-between px-4 py-3 text-sm font-medium transition-colors cursor-pointer select-none " +
    "text-card-foreground hover:bg-highlight focus-visible:outline-2 focus-visible:outline-halo border-b border-line last:border-b-0",
);
