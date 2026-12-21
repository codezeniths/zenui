import { cva, type VariantProps } from "class-variance-authority";

export const accordionVariants = cva("w-full font-sans transition-colors", {
  variants: {
    variant: {
      default: "",
      bordered:
        "rounded-xl border border-line bg-card overflow-hidden divide-y divide-line",
      separated: "space-y-3",
      ghost: "",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const accordionItemVariants = cva("w-full transition-colors", {
  variants: {
    variant: {
      default: "border-b border-line last:border-b-0",
      bordered: "px-4 sm:px-6",
      separated:
        "rounded-xl border border-line bg-card px-4 sm:px-6 hover:border-control",
      ghost: "px-2",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const accordionTriggerVariants = cva(
  "flex w-full flex-1 items-center justify-between gap-4 py-4 text-left font-sans font-medium text-sm text-foreground-emphasis transition-all hover:text-primary-ink focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-1 select-none disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180 cursor-pointer",
);

export const accordionContentVariants = cva(
  "overflow-hidden text-sm text-foreground-muted data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down leading-relaxed",
);

export type AccordionVariantProps = VariantProps<typeof accordionVariants>;
