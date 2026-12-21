import { cva } from "class-variance-authority";

export const commandMenuVariants = cva(
  "flex h-full w-full flex-col overflow-hidden rounded-xl bg-card text-card-foreground border border-line",
);

export const commandMenuItemVariants = cva(
  "relative flex cursor-pointer select-none items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-sans outline-none transition-colors " +
    "data-[selected=true]:bg-primary-subtle data-[selected=true]:text-primary-ink " +
    "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-40",
);

export const commandMenuShortcutVariants = cva(
  "ml-auto text-xs font-mono tracking-widest text-card-foreground-muted",
);
