import { cva, type VariantProps } from "class-variance-authority";

export const tabsListVariants = cva(
  "inline-flex items-center text-foreground-muted select-none",
  {
    variants: {
      variant: {
        line: "w-full justify-start gap-6 border-b border-line bg-transparent p-0",
        pills: "bg-inset p-1 rounded-lg gap-1",
        vertical:
          "flex flex-col items-stretch w-full sm:w-56 gap-1 border-r border-line pr-2 bg-transparent",
      },
      size: {
        sm: "text-caption",
        md: "text-label",
        lg: "text-base",
      },
    },
    defaultVariants: {
      variant: "line",
      size: "md",
    },
  },
);

export const tabsTriggerVariants = cva(
  "inline-flex items-center justify-center font-sans font-medium whitespace-nowrap transition-all duration-200 " +
    "focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2 " +
    "disabled:pointer-events-none disabled:opacity-40 disabled:text-foreground-faint cursor-pointer",
  {
    variants: {
      variant: {
        line:
          "relative pb-3 pt-2 text-foreground-muted hover:text-foreground-emphasis " +
          "data-[state=active]:text-primary-ink " +
          "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-transparent " +
          "data-[state=active]:after:bg-primary",
        pills:
          "rounded-md px-3 py-1.5 text-foreground-muted hover:text-foreground-emphasis " +
          "data-[state=active]:bg-card data-[state=active]:text-card-foreground",
        vertical:
          "w-full justify-start rounded-md px-3 py-2 border border-transparent text-foreground-muted hover:text-foreground-emphasis hover:bg-highlight " +
          "data-[state=active]:bg-primary-subtle data-[state=active]:text-primary-ink data-[state=active]:border-control",
      },
      size: {
        sm: "h-8 px-2.5 text-caption gap-1.5",
        md: "h-9 px-3 text-label gap-2",
        lg: "h-11 px-4 text-base gap-2.5",
      },
    },
    defaultVariants: {
      variant: "line",
      size: "md",
    },
  },
);

export type TabsListVariantProps = VariantProps<typeof tabsListVariants>;
export type TabsTriggerVariantProps = VariantProps<typeof tabsTriggerVariants>;
