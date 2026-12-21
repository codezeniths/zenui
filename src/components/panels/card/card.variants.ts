import { cva, type VariantProps } from "class-variance-authority";

export const cardVariants = cva(
  "zen-card group/card relative isolate flex flex-col overflow-hidden text-card-foreground transition-all font-sans",
  {
    variants: {
      variant: {
        default: "zen-card-default border text-card-foreground",
        section: "bg-section border border-line text-section-foreground",
        inset: "bg-card-inset border border-line text-card-foreground",
        elevated:
          "bg-card border border-line shadow-float text-card-foreground",
        featured:
          "zen-card-featured bg-card border shadow-float text-card-foreground",
        outline: "bg-transparent border border-line text-card-foreground",
        dashed:
          "bg-transparent border border-dashed border-line text-card-foreground",
      },
      interactive: {
        true: "cursor-pointer hover:border-control hover:bg-highlight active:translate-y-px focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2",
        false: "",
      },
      size: {
        sm: "zen-card-sm text-caption",
        default: "zen-card-md text-sm",
        md: "zen-card-md text-sm",
        lg: "zen-card-lg text-base",
      },
      radius: {
        default: "rounded-lg",
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        xl: "rounded-xl",
        "2xl": "rounded-2xl",
      },
    },
    defaultVariants: {
      variant: "default",
      interactive: false,
      size: "default",
      radius: "default",
    },
  },
);

export type CardVariantProps = VariantProps<typeof cardVariants>;
export type CardVariant = NonNullable<CardVariantProps["variant"]>;
export type CardSize = NonNullable<CardVariantProps["size"]>;
export type CardRadius = NonNullable<CardVariantProps["radius"]>;
