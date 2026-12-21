import { cva, type VariantProps } from "class-variance-authority";

export const avatarVariants = cva(
  "relative inline-flex shrink-0 select-none overflow-hidden font-sans font-medium transition-all",
  {
    variants: {
      size: {
        xs: "size-5 text-kbd",
        sm: "size-6 text-xs",
        md: "size-8 text-xs",
        lg: "size-10 text-sm",
        xl: "size-12 text-base",
        "2xl": "size-16 text-lg",
      },
      shape: {
        circle: "rounded-full",
        square: "rounded-xl",
      },
    },
    defaultVariants: {
      size: "md",
      shape: "circle",
    },
  },
);

export type AvatarVariantProps = VariantProps<typeof avatarVariants>;
