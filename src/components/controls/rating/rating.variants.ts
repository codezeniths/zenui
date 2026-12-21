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

export const ratingColorClasses: Record<
  RatingColor,
  { filled: string; empty: string }
> = {
  amber: {
    filled: "text-amber fill-amber",
    empty: "text-foreground-faint fill-transparent hover:text-foreground-muted",
  },
  primary: {
    filled: "text-primary fill-primary",
    empty: "text-foreground-faint fill-transparent hover:text-foreground-muted",
  },
  rose: {
    filled: "text-rose fill-rose",
    empty: "text-foreground-faint fill-transparent hover:text-foreground-muted",
  },
  emerald: {
    filled: "text-emerald fill-emerald",
    empty: "text-foreground-faint fill-transparent hover:text-foreground-muted",
  },
  violet: {
    filled: "text-violet fill-violet",
    empty: "text-foreground-faint fill-transparent hover:text-foreground-muted",
  },
};

export const ratingVariantColorClasses: Record<
  RatingVariant,
  Record<RatingColor, { filled: string; empty: string }>
> = {
  solid: ratingColorClasses,
  outline: {
    amber: {
      filled: "text-amber-ink fill-transparent",
      empty:
        "text-foreground-faint fill-transparent hover:text-foreground-muted",
    },
    primary: {
      filled: "text-primary-ink fill-transparent",
      empty:
        "text-foreground-faint fill-transparent hover:text-foreground-muted",
    },
    rose: {
      filled: "text-rose-ink fill-transparent",
      empty:
        "text-foreground-faint fill-transparent hover:text-foreground-muted",
    },
    emerald: {
      filled: "text-emerald-ink fill-transparent",
      empty:
        "text-foreground-faint fill-transparent hover:text-foreground-muted",
    },
    violet: {
      filled: "text-violet-ink fill-transparent",
      empty:
        "text-foreground-faint fill-transparent hover:text-foreground-muted",
    },
  },
  tinted: {
    amber: {
      filled: "text-amber-ink fill-amber-muted",
      empty:
        "text-foreground-faint fill-transparent hover:text-foreground-muted",
    },
    primary: {
      filled: "text-primary-ink fill-primary-muted",
      empty:
        "text-foreground-faint fill-transparent hover:text-foreground-muted",
    },
    rose: {
      filled: "text-rose-ink fill-rose-muted",
      empty:
        "text-foreground-faint fill-transparent hover:text-foreground-muted",
    },
    emerald: {
      filled: "text-emerald-ink fill-emerald-muted",
      empty:
        "text-foreground-faint fill-transparent hover:text-foreground-muted",
    },
    violet: {
      filled: "text-violet-ink fill-violet-muted",
      empty:
        "text-foreground-faint fill-transparent hover:text-foreground-muted",
    },
  },
};
