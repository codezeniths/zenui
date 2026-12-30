import { cva } from "class-variance-authority";

import type { RatingColor, RatingVariant } from "./types";

export const ratingVariants = cva("inline-flex items-center select-none", {
  variants: {
    size: {
      xs: "gap-1",
      sm: "gap-1.5",
      md: "gap-2",
      lg: "gap-2.5",
      xl: "gap-3",
    },
    disabled: {
      true: "opacity-40 cursor-not-allowed pointer-events-none",
      false: "",
    },
    readOnly: {
      true: "cursor-default",
      false: "",
    },
  },
  defaultVariants: {
    size: "md",
    disabled: false,
    readOnly: false,
  },
});

export const ratingItemVariants = cva(
  "relative inline-flex items-center justify-center rounded-sm transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2",
  {
    variants: {
      size: {
        xs: "size-4",
        sm: "size-5",
        md: "size-6",
        lg: "size-8",
        xl: "size-10",
      },
      interactive: {
        true: "cursor-pointer hover:scale-115 active:scale-95",
        false: "cursor-default",
      },
    },
    defaultVariants: {
      size: "md",
      interactive: true,
    },
  },
);

const EMPTY_STAR_CLASS =
  "text-foreground-faint fill-transparent hover:text-foreground-muted";

export const ratingColorClasses: Record<
  RatingColor,
  { filled: string; empty: string }
> = {
  amber: { filled: "text-amber fill-amber", empty: EMPTY_STAR_CLASS },
  primary: { filled: "text-primary fill-primary", empty: EMPTY_STAR_CLASS },
  secondary: {
    filled: "text-secondary-ink fill-secondary",
    empty: EMPTY_STAR_CLASS,
  },
  success: { filled: "text-success fill-success", empty: EMPTY_STAR_CLASS },
  warning: { filled: "text-warning fill-warning", empty: EMPTY_STAR_CLASS },
  info: { filled: "text-info fill-info", empty: EMPTY_STAR_CLASS },
  destructive: {
    filled: "text-destructive fill-destructive",
    empty: EMPTY_STAR_CLASS,
  },
  rose: { filled: "text-rose fill-rose", empty: EMPTY_STAR_CLASS },
  orange: { filled: "text-orange fill-orange", empty: EMPTY_STAR_CLASS },
  gold: { filled: "text-gold fill-gold", empty: EMPTY_STAR_CLASS },
  olive: { filled: "text-olive fill-olive", empty: EMPTY_STAR_CLASS },
  emerald: { filled: "text-emerald fill-emerald", empty: EMPTY_STAR_CLASS },
  teal: { filled: "text-teal fill-teal", empty: EMPTY_STAR_CLASS },
  cyan: { filled: "text-cyan fill-cyan", empty: EMPTY_STAR_CLASS },
  indigo: { filled: "text-indigo fill-indigo", empty: EMPTY_STAR_CLASS },
  violet: { filled: "text-violet fill-violet", empty: EMPTY_STAR_CLASS },
  fuchsia: { filled: "text-fuchsia fill-fuchsia", empty: EMPTY_STAR_CLASS },
};

export const ratingVariantColorClasses: Record<
  RatingVariant,
  Record<RatingColor, { filled: string; empty: string }>
> = {
  solid: ratingColorClasses,
  outline: {
    amber: {
      filled: "text-amber-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    primary: {
      filled: "text-primary-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    secondary: {
      filled: "text-secondary-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    success: {
      filled: "text-success-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    warning: {
      filled: "text-warning-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    info: {
      filled: "text-info-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    destructive: {
      filled: "text-destructive-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    rose: {
      filled: "text-rose-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    orange: {
      filled: "text-orange-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    gold: {
      filled: "text-gold-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    olive: {
      filled: "text-olive-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    emerald: {
      filled: "text-emerald-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    teal: {
      filled: "text-teal-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    cyan: {
      filled: "text-cyan-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    indigo: {
      filled: "text-indigo-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    violet: {
      filled: "text-violet-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
    fuchsia: {
      filled: "text-fuchsia-ink fill-transparent",
      empty: EMPTY_STAR_CLASS,
    },
  },
  tinted: {
    amber: {
      filled: "text-amber-ink fill-amber-muted",
      empty: EMPTY_STAR_CLASS,
    },
    primary: {
      filled: "text-primary-ink fill-primary-muted",
      empty: EMPTY_STAR_CLASS,
    },
    secondary: {
      filled: "text-secondary-ink fill-secondary-muted",
      empty: EMPTY_STAR_CLASS,
    },
    success: {
      filled: "text-success-ink fill-success-muted",
      empty: EMPTY_STAR_CLASS,
    },
    warning: {
      filled: "text-warning-ink fill-warning-muted",
      empty: EMPTY_STAR_CLASS,
    },
    info: {
      filled: "text-info-ink fill-info-muted",
      empty: EMPTY_STAR_CLASS,
    },
    destructive: {
      filled: "text-destructive-ink fill-destructive-muted",
      empty: EMPTY_STAR_CLASS,
    },
    rose: {
      filled: "text-rose-ink fill-rose-muted",
      empty: EMPTY_STAR_CLASS,
    },
    orange: {
      filled: "text-orange-ink fill-orange-muted",
      empty: EMPTY_STAR_CLASS,
    },
    gold: {
      filled: "text-gold-ink fill-gold-muted",
      empty: EMPTY_STAR_CLASS,
    },
    olive: {
      filled: "text-olive-ink fill-olive-muted",
      empty: EMPTY_STAR_CLASS,
    },
    emerald: {
      filled: "text-emerald-ink fill-emerald-muted",
      empty: EMPTY_STAR_CLASS,
    },
    teal: {
      filled: "text-teal-ink fill-teal-muted",
      empty: EMPTY_STAR_CLASS,
    },
    cyan: {
      filled: "text-cyan-ink fill-cyan-muted",
      empty: EMPTY_STAR_CLASS,
    },
    indigo: {
      filled: "text-indigo-ink fill-indigo-muted",
      empty: EMPTY_STAR_CLASS,
    },
    violet: {
      filled: "text-violet-ink fill-violet-muted",
      empty: EMPTY_STAR_CLASS,
    },
    fuchsia: {
      filled: "text-fuchsia-ink fill-fuchsia-muted",
      empty: EMPTY_STAR_CLASS,
    },
  },
};
