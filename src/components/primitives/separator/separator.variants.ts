import { cva, type VariantProps } from "class-variance-authority";

export const separatorVariants = cva("shrink-0 select-none", {
  variants: {
    orientation: {
      horizontal: "w-full h-px",
      vertical: "h-full w-px",
    },
    variant: {
      default: "bg-line",
      subtle: "bg-line opacity-60",
      strong: "bg-control",
      gradient: "relative overflow-hidden bg-transparent text-control",
      dashed: "",
    },
  },
  compoundVariants: [
    {
      orientation: "horizontal",
      variant: "dashed",
      class: "border-t border-dashed border-line bg-transparent h-0",
    },
    {
      orientation: "vertical",
      variant: "dashed",
      class: "border-l border-dashed border-line bg-transparent w-0",
    },
  ],
  defaultVariants: {
    orientation: "horizontal",
    variant: "default",
  },
});

export type SeparatorVariantProps = VariantProps<typeof separatorVariants>;
