import { cva, type VariantProps } from "class-variance-authority";

export const iconVariants = cva(
  "inline-flex items-center justify-center shrink-0 transition-colors select-none",
  {
    variants: {
      size: {
        xs: "size-3.5 [&>svg]:size-3.5",
        sm: "size-4 [&>svg]:size-4",
        md: "size-5 [&>svg]:size-5",
        lg: "size-6 [&>svg]:size-6",
        xl: "size-8 [&>svg]:size-8",
      },
      color: {
        inherit: "text-inherit",
        primary: "text-primary-ink",
        secondary: "text-secondary-ink",
        gold: "text-gold-ink",
        cyan: "text-cyan-ink",
        indigo: "text-indigo-ink",
        success: "text-success-ink",
        warning: "text-warning-ink",
        destructive: "text-destructive-ink",
        info: "text-info-ink",
        orange: "text-orange-ink",
        amber: "text-amber-ink",
        olive: "text-olive-ink",
        emerald: "text-emerald-ink",
        teal: "text-teal-ink",
        violet: "text-violet-ink",
        fuchsia: "text-fuchsia-ink",
        rose: "text-rose-ink",
        muted: "text-foreground-muted",
        base: "text-foreground",
      },
      frame: {
        plain: "",
        circle: "rounded-full bg-section border border-line",
        square: "rounded-xl bg-section border border-line",
        tinted: "rounded-lg border",
      },
    },
    compoundVariants: [
      /* Framed containers grow around the glyph instead of crushing it with padding */
      {
        frame: ["circle", "square", "tinted"],
        size: "xs",
        class: "size-6 [&>svg]:size-3.5",
      },
      {
        frame: ["circle", "square", "tinted"],
        size: "sm",
        class: "size-8 [&>svg]:size-4",
      },
      {
        frame: ["circle", "square", "tinted"],
        size: "md",
        class: "size-10 [&>svg]:size-5",
      },
      {
        frame: ["circle", "square", "tinted"],
        size: "lg",
        class: "size-12 [&>svg]:size-6",
      },
      {
        frame: ["circle", "square", "tinted"],
        size: "xl",
        class: "size-14 [&>svg]:size-8",
      },
    ],
    defaultVariants: {
      size: "md",
      color: "inherit",
      frame: "plain",
    },
  },
);

export type IconVariantProps = VariantProps<typeof iconVariants>;
