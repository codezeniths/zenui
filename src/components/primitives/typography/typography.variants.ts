import { cva, type VariantProps } from "class-variance-authority";

/**
 * Typography style variants mapped exclusively to shared typography scale tiers
 * and semantic color tokens.
 */
export const typographyVariants = cva("", {
  variants: {
    variant: {
      display: "text-display font-sans text-foreground-emphasis",
      h1: "text-h1 font-sans text-foreground-emphasis",
      h2: "text-h2 font-sans text-foreground-emphasis",
      h3: "text-h3 font-sans text-foreground-emphasis",
      h4: "text-h4 font-sans text-foreground-emphasis",
      h5: "text-h5 font-sans text-foreground-emphasis",
      h6: "text-h6 font-sans text-foreground-emphasis",
      lead: "text-lead font-sans text-foreground",
      paragraph: "text-p font-sans text-foreground",
      prose: "text-p font-sans text-foreground",
      subtext: "text-subtext font-sans text-foreground-muted",
      label: "text-label font-sans text-foreground",
      caption: "text-caption font-sans text-foreground-muted",
      text: "font-sans",
      fineprint: "text-fineprint font-sans text-foreground-muted",
      code: "text-subtext font-mono bg-inset px-1.5 py-0.5 rounded-xs border border-line text-foreground",
      kbd: "text-kbd font-mono bg-inset border border-line rounded-xs px-1.5 py-0.5 text-foreground",
      data: "text-label font-mono text-foreground",
      blockquote:
        "text-lead font-serif italic border-l-2 border-primary pl-4 py-1 text-foreground",
      unstyled: "",
    },
    color: {
      /* Neutral foreground hierarchy */
      heading: "text-foreground-emphasis",
      base: "text-foreground",
      body: "text-foreground",
      muted: "text-foreground-muted",
      subtle: "text-foreground-subtle",
      disabled: "text-foreground-faint",
      inverse: "text-foreground-inverse",

      /* Semantic inks (for neutral and subtle surfaces) */
      "primary-ink": "text-primary-ink",
      "secondary-ink": "text-secondary-ink",
      "success-ink": "text-success-ink",
      "warning-ink": "text-warning-ink",
      "info-ink": "text-info-ink",
      "destructive-ink": "text-destructive-ink",
      "rose-ink": "text-rose-ink",
      "orange-ink": "text-orange-ink",
      "amber-ink": "text-amber-ink",
      "gold-ink": "text-gold-ink",
      "olive-ink": "text-olive-ink",
      "emerald-ink": "text-emerald-ink",
      "teal-ink": "text-teal-ink",
      "cyan-ink": "text-cyan-ink",
      "indigo-ink": "text-indigo-ink",
      "violet-ink": "text-violet-ink",
      "fuchsia-ink": "text-fuchsia-ink",

      /* Supporting colored inks */
      "primary-ink-muted": "text-primary-ink-muted",
      "secondary-ink-muted": "text-secondary-ink-muted",
      "success-ink-muted": "text-success-ink-muted",
      "warning-ink-muted": "text-warning-ink-muted",
      "info-ink-muted": "text-info-ink-muted",
      "destructive-ink-muted": "text-destructive-ink-muted",
      "rose-ink-muted": "text-rose-ink-muted",
      "orange-ink-muted": "text-orange-ink-muted",
      "amber-ink-muted": "text-amber-ink-muted",
      "gold-ink-muted": "text-gold-ink-muted",
      "olive-ink-muted": "text-olive-ink-muted",
      "emerald-ink-muted": "text-emerald-ink-muted",
      "teal-ink-muted": "text-teal-ink-muted",
      "cyan-ink-muted": "text-cyan-ink-muted",
      "indigo-ink-muted": "text-indigo-ink-muted",
      "violet-ink-muted": "text-violet-ink-muted",
      "fuchsia-ink-muted": "text-fuchsia-ink-muted",

      /* Quietest colored inks */
      "primary-ink-subtle": "text-primary-ink-subtle",
      "secondary-ink-subtle": "text-secondary-ink-subtle",
      "success-ink-subtle": "text-success-ink-subtle",
      "warning-ink-subtle": "text-warning-ink-subtle",
      "info-ink-subtle": "text-info-ink-subtle",
      "destructive-ink-subtle": "text-destructive-ink-subtle",
      "rose-ink-subtle": "text-rose-ink-subtle",
      "orange-ink-subtle": "text-orange-ink-subtle",
      "amber-ink-subtle": "text-amber-ink-subtle",
      "gold-ink-subtle": "text-gold-ink-subtle",
      "olive-ink-subtle": "text-olive-ink-subtle",
      "emerald-ink-subtle": "text-emerald-ink-subtle",
      "teal-ink-subtle": "text-teal-ink-subtle",
      "cyan-ink-subtle": "text-cyan-ink-subtle",
      "indigo-ink-subtle": "text-indigo-ink-subtle",
      "violet-ink-subtle": "text-violet-ink-subtle",
      "fuchsia-ink-subtle": "text-fuchsia-ink-subtle",

      /* Solid-fill foregrounds */
      "primary-foreground": "text-primary-foreground",
      "secondary-foreground": "text-secondary-foreground",
      "success-foreground": "text-success-foreground",
      "warning-foreground": "text-warning-foreground",
      "info-foreground": "text-info-foreground",
      "destructive-foreground": "text-destructive-foreground",
      "rose-foreground": "text-rose-foreground",
      "orange-foreground": "text-orange-foreground",
      "amber-foreground": "text-amber-foreground",
      "gold-foreground": "text-gold-foreground",
      "olive-foreground": "text-olive-foreground",
      "emerald-foreground": "text-emerald-foreground",
      "teal-foreground": "text-teal-foreground",
      "cyan-foreground": "text-cyan-foreground",
      "indigo-foreground": "text-indigo-foreground",
      "violet-foreground": "text-violet-foreground",
      "fuchsia-foreground": "text-fuchsia-foreground",

      /* Base solid accent roles */
      primary: "text-primary",
      secondary: "text-secondary",
      success: "text-success",
      warning: "text-warning",
      info: "text-info",
      destructive: "text-destructive",
      rose: "text-rose",
      orange: "text-orange",
      amber: "text-amber",
      gold: "text-gold",
      olive: "text-olive",
      emerald: "text-emerald",
      teal: "text-teal",
      cyan: "text-cyan",
      indigo: "text-indigo",
      violet: "text-violet",
      fuchsia: "text-fuchsia",

      /* Passthrough */
      inherit: "text-inherit",
      current: "text-current",
    },
    family: {
      sans: "font-sans",
      serif: "font-serif",
      mono: "font-mono",
    },
    weight: {
      thin: "font-thin",
      extralight: "font-extralight",
      light: "font-light",
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
      extrabold: "font-extrabold",
      black: "font-black",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
      justify: "text-justify",
    },
    truncate: {
      none: "",
      truncate: "truncate",
      "clamp-1": "line-clamp-1",
      "clamp-2": "line-clamp-2",
      "clamp-3": "line-clamp-3",
      "clamp-4": "line-clamp-4",
      "clamp-5": "line-clamp-5",
    },
    transform: {
      none: "normal-case",
      uppercase: "uppercase",
      lowercase: "lowercase",
      capitalize: "capitalize",
    },
    italic: {
      true: "italic",
      false: "not-italic",
    },
    underline: {
      none: "no-underline",
      hover: "hover:underline underline-offset-4 transition-colors",
      always: "underline underline-offset-4",
    },
  },
  defaultVariants: {
    variant: "paragraph",
  },
});

export type TypographyVariantProps = VariantProps<typeof typographyVariants>;
export type TypographyVariant = NonNullable<TypographyVariantProps["variant"]>;
export type TypographyColor = NonNullable<TypographyVariantProps["color"]>;
export type TypographyFamily = NonNullable<TypographyVariantProps["family"]>;
export type TypographyWeight = NonNullable<TypographyVariantProps["weight"]>;
export type TypographyAlign = NonNullable<TypographyVariantProps["align"]>;
export type TypographyTruncate = NonNullable<
  TypographyVariantProps["truncate"]
>;
export type TypographyTransform = NonNullable<
  TypographyVariantProps["transform"]
>;
export type TypographyUnderline = NonNullable<
  TypographyVariantProps["underline"]
>;
