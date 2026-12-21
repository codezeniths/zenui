import { cva } from "class-variance-authority";

export const toggleVariants = cva(
  "group/toggle inline-flex items-center justify-center font-sans font-medium select-none whitespace-nowrap transition-all duration-150 outline-none " +
    "focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2 " +
    "disabled:pointer-events-none disabled:opacity-50 disabled:bg-inset disabled:text-foreground-faint " +
    "aria-invalid:border-destructive aria-invalid:ring-destructive " +
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-transparent text-foreground-muted hover:bg-inset hover:text-foreground data-[state=on]:bg-highlight data-[state=on]:text-foreground-emphasis",
        ghost:
          "bg-transparent text-foreground-muted hover:bg-inset hover:text-foreground data-[state=on]:bg-highlight data-[state=on]:text-foreground-emphasis",
        outline:
          "border border-control bg-transparent text-foreground-muted hover:bg-inset hover:text-foreground hover:border-halo data-[state=on]:border-primary data-[state=on]:bg-primary-subtle data-[state=on]:text-primary-ink",
        subtle:
          "bg-inset text-foreground-muted border border-transparent hover:bg-highlight hover:text-foreground data-[state=on]:bg-card data-[state=on]:text-card-foreground data-[state=on]:border-line",
        solid:
          "bg-transparent text-foreground-muted hover:bg-primary-subtle hover:text-primary-ink data-[state=on]:bg-primary data-[state=on]:text-primary-foreground",
        tint: "bg-transparent text-foreground-muted hover:bg-primary-subtle hover:text-primary-ink data-[state=on]:bg-primary-subtle data-[state=on]:text-primary-ink data-[state=on]:border data-[state=on]:border-primary",
        glass:
          "glass-panel text-foreground-muted hover:bg-card hover:text-card-foreground data-[state=on]:bg-card data-[state=on]:text-card-foreground data-[state=on]:border-control",
        destructive:
          "bg-transparent text-foreground-muted hover:bg-destructive-subtle hover:text-destructive-ink data-[state=on]:bg-destructive data-[state=on]:text-destructive-foreground",
      },
      size: {
        sm: "h-7 min-w-7 px-2 text-xs gap-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        default:
          "h-8 min-w-8 px-2.5 text-sm gap-2 [&_svg:not([class*='size-'])]:size-4",
        lg: "h-10 min-w-10 px-3.5 text-base gap-2.5 [&_svg:not([class*='size-'])]:size-4.5",
        "icon-sm":
          "size-7 p-0 text-xs justify-center [&_svg:not([class*='size-'])]:size-3.5",
        icon: "size-8 p-0 text-sm justify-center [&_svg:not([class*='size-'])]:size-4",
        "icon-lg":
          "size-10 p-0 text-base justify-center [&_svg:not([class*='size-'])]:size-5",
      },
      shape: {
        default: "rounded-md",
        pill: "rounded-full",
        square: "rounded-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      shape: "default",
    },
  },
);
