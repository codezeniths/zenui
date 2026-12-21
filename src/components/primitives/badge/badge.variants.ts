import { cva, type VariantProps } from "class-variance-authority";

export const badgeVariants = cva(
  "inline-flex items-center justify-center font-sans font-medium whitespace-nowrap border shrink-0 transition-colors select-none focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-1",
  {
    variants: {
      variant: {
        tint: "",
        solid: "",
        muted: "",
        outline: "bg-transparent",
        surface: "bg-inset text-foreground border-line hover:bg-highlight",
        glass: "glass-panel text-foreground border-line hover:bg-card",
      },
      color: {
        primary: "",
        secondary: "",
        gold: "",
        cyan: "",
        indigo: "",
        success: "",
        warning: "",
        destructive: "",
        info: "",
        violet: "",
        amber: "",
        emerald: "",
        fuchsia: "",
        rose: "",
        orange: "",
        olive: "",
        teal: "",
        neutral: "",
      },
      size: {
        xs: "h-5 px-2 text-fineprint gap-1",
        sm: "h-6 px-2 text-xs gap-1.5",
        md: "h-7 px-2.5 text-xs gap-1.5",
        lg: "h-8 px-3 text-sm gap-2",
      },
      shape: {
        pill: "rounded-full",
        rounded: "rounded-md",
        square: "rounded-xs",
      },
    },
    compoundVariants: [
      /* Solid */
      {
        variant: "solid",
        color: "primary",
        class: "bg-primary text-primary-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "secondary",
        class: "bg-secondary text-secondary-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "gold",
        class: "bg-gold text-gold-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "cyan",
        class: "bg-cyan text-cyan-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "indigo",
        class: "bg-indigo text-indigo-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "success",
        class: "bg-success text-success-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "warning",
        class: "bg-warning text-warning-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "destructive",
        class: "bg-destructive text-destructive-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "info",
        class: "bg-info text-info-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "violet",
        class: "bg-violet text-violet-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "amber",
        class: "bg-amber text-amber-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "emerald",
        class: "bg-emerald text-emerald-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "fuchsia",
        class: "bg-fuchsia text-fuchsia-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "rose",
        class: "bg-rose text-rose-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "orange",
        class: "bg-orange text-orange-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "olive",
        class: "bg-olive text-olive-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "teal",
        class: "bg-teal text-teal-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "neutral",
        class: "bg-section text-section-foreground border-line",
      },

      /* Tint (soft 30% role border applied in badge.css) */
      {
        variant: "tint",
        color: "primary",
        class: "bg-primary-subtle text-primary-ink",
      },
      {
        variant: "tint",
        color: "secondary",
        class: "bg-secondary-subtle text-secondary-ink",
      },
      {
        variant: "tint",
        color: "gold",
        class: "bg-gold-subtle text-gold-ink",
      },
      {
        variant: "tint",
        color: "cyan",
        class: "bg-cyan-subtle text-cyan-ink",
      },
      {
        variant: "tint",
        color: "indigo",
        class: "bg-indigo-subtle text-indigo-ink",
      },
      {
        variant: "tint",
        color: "success",
        class: "bg-success-subtle text-success-ink",
      },
      {
        variant: "tint",
        color: "warning",
        class: "bg-warning-subtle text-warning-ink",
      },
      {
        variant: "tint",
        color: "destructive",
        class: "bg-destructive-subtle text-destructive-ink",
      },
      {
        variant: "tint",
        color: "info",
        class: "bg-info-subtle text-info-ink",
      },
      {
        variant: "tint",
        color: "violet",
        class: "bg-violet-subtle text-violet-ink",
      },
      {
        variant: "tint",
        color: "amber",
        class: "bg-amber-subtle text-amber-ink",
      },
      {
        variant: "tint",
        color: "emerald",
        class: "bg-emerald-subtle text-emerald-ink",
      },
      {
        variant: "tint",
        color: "fuchsia",
        class: "bg-fuchsia-subtle text-fuchsia-ink",
      },
      {
        variant: "tint",
        color: "rose",
        class: "bg-rose-subtle text-rose-ink",
      },
      {
        variant: "tint",
        color: "orange",
        class: "bg-orange-subtle text-orange-ink",
      },
      {
        variant: "tint",
        color: "olive",
        class: "bg-olive-subtle text-olive-ink",
      },
      {
        variant: "tint",
        color: "teal",
        class: "bg-teal-subtle text-teal-ink",
      },
      {
        variant: "tint",
        color: "neutral",
        class: "bg-inset text-foreground border-line",
      },

      /* Muted (soft 30% role border applied in badge.css) */
      {
        variant: "muted",
        color: "primary",
        class: "bg-primary-muted text-primary-ink-muted",
      },
      {
        variant: "muted",
        color: "secondary",
        class: "bg-secondary-muted text-secondary-ink-muted",
      },
      {
        variant: "muted",
        color: "gold",
        class: "bg-gold-muted text-gold-ink-muted",
      },
      {
        variant: "muted",
        color: "cyan",
        class: "bg-cyan-muted text-cyan-ink-muted",
      },
      {
        variant: "muted",
        color: "indigo",
        class: "bg-indigo-muted text-indigo-ink-muted",
      },
      {
        variant: "muted",
        color: "success",
        class: "bg-success-muted text-success-ink-muted",
      },
      {
        variant: "muted",
        color: "warning",
        class: "bg-warning-muted text-warning-ink-muted",
      },
      {
        variant: "muted",
        color: "destructive",
        class: "bg-destructive-muted text-destructive-ink-muted",
      },
      {
        variant: "muted",
        color: "info",
        class: "bg-info-muted text-info-ink-muted",
      },
      {
        variant: "muted",
        color: "violet",
        class: "bg-violet-muted text-violet-ink-muted",
      },
      {
        variant: "muted",
        color: "amber",
        class: "bg-amber-muted text-amber-ink-muted",
      },
      {
        variant: "muted",
        color: "emerald",
        class: "bg-emerald-muted text-emerald-ink-muted",
      },
      {
        variant: "muted",
        color: "fuchsia",
        class: "bg-fuchsia-muted text-fuchsia-ink-muted",
      },
      {
        variant: "muted",
        color: "rose",
        class: "bg-rose-muted text-rose-ink-muted",
      },
      {
        variant: "muted",
        color: "orange",
        class: "bg-orange-muted text-orange-ink-muted",
      },
      {
        variant: "muted",
        color: "olive",
        class: "bg-olive-muted text-olive-ink-muted",
      },
      {
        variant: "muted",
        color: "teal",
        class: "bg-teal-muted text-teal-ink-muted",
      },
      {
        variant: "muted",
        color: "neutral",
        class: "bg-inset text-foreground-muted border-line",
      },

      /* Outline (soft 35% role border applied in badge.css) */
      {
        variant: "outline",
        color: "primary",
        class: "text-primary-ink hover:bg-primary-subtle",
      },
      {
        variant: "outline",
        color: "secondary",
        class: "text-secondary-ink hover:bg-secondary-subtle",
      },
      {
        variant: "outline",
        color: "gold",
        class: "text-gold-ink hover:bg-gold-subtle",
      },
      {
        variant: "outline",
        color: "cyan",
        class: "text-cyan-ink hover:bg-cyan-subtle",
      },
      {
        variant: "outline",
        color: "indigo",
        class: "text-indigo-ink hover:bg-indigo-subtle",
      },
      {
        variant: "outline",
        color: "success",
        class: "text-success-ink hover:bg-success-subtle",
      },
      {
        variant: "outline",
        color: "warning",
        class: "text-warning-ink hover:bg-warning-subtle",
      },
      {
        variant: "outline",
        color: "destructive",
        class: "text-destructive-ink hover:bg-destructive-subtle",
      },
      {
        variant: "outline",
        color: "info",
        class: "text-info-ink hover:bg-info-subtle",
      },
      {
        variant: "outline",
        color: "violet",
        class: "text-violet-ink hover:bg-violet-subtle",
      },
      {
        variant: "outline",
        color: "amber",
        class: "text-amber-ink hover:bg-amber-subtle",
      },
      {
        variant: "outline",
        color: "emerald",
        class: "text-emerald-ink hover:bg-emerald-subtle",
      },
      {
        variant: "outline",
        color: "fuchsia",
        class: "text-fuchsia-ink hover:bg-fuchsia-subtle",
      },
      {
        variant: "outline",
        color: "rose",
        class: "text-rose-ink hover:bg-rose-subtle",
      },
      {
        variant: "outline",
        color: "orange",
        class: "text-orange-ink hover:bg-orange-subtle",
      },
      {
        variant: "outline",
        color: "olive",
        class: "text-olive-ink hover:bg-olive-subtle",
      },
      {
        variant: "outline",
        color: "teal",
        class: "text-teal-ink hover:bg-teal-subtle",
      },
      {
        variant: "outline",
        color: "neutral",
        class: "text-foreground border-line hover:bg-highlight",
      },
    ],
    defaultVariants: {
      variant: "tint",
      color: "primary",
      size: "md",
      shape: "pill",
    },
  },
);

export type BadgeVariantProps = VariantProps<typeof badgeVariants>;
