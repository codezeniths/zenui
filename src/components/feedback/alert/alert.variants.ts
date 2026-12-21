import { cva } from "class-variance-authority";

import type { AlertColor } from "./types";

export function getAlertColorToken(color: AlertColor = "neutral"): string {
  switch (color) {
    case "success":
      return "var(--success)";
    case "destructive":
      return "var(--destructive)";
    case "warning":
      return "var(--warning)";
    case "info":
      return "var(--info)";
    case "primary":
      return "var(--primary)";
    case "secondary":
      return "var(--secondary-ink)";
    case "rose":
      return "var(--rose)";
    case "orange":
      return "var(--orange)";
    case "amber":
      return "var(--amber)";
    case "gold":
      return "var(--gold)";
    case "olive":
      return "var(--olive)";
    case "emerald":
      return "var(--emerald)";
    case "teal":
      return "var(--teal)";
    case "cyan":
      return "var(--cyan)";
    case "indigo":
      return "var(--indigo)";
    case "violet":
      return "var(--violet)";
    case "fuchsia":
      return "var(--fuchsia)";
    case "neutral":
    default:
      return "var(--foreground-muted)";
  }
}

export function getAlertCloseStyles(
  color: AlertColor = "neutral",
): Record<string, string> {
  if (color === "neutral" || color === "secondary") {
    return {
      "--alert-close-bg": "color-mix(in oklab, var(--inset) 70%, transparent)",
      "--alert-close-color": "var(--foreground-muted)",
      "--alert-close-hover-bg": "var(--highlight)",
      "--alert-close-glow":
        "color-mix(in oklab, var(--foreground-emphasis) 18%, transparent)",
    };
  }
  const token = getAlertColorToken(color);
  return {
    "--alert-close-bg": `color-mix(in oklab, ${token} 16%, var(--popover) 72%)`,
    "--alert-close-color": `var(--${color}-ink)`,
    "--alert-close-hover-bg": `color-mix(in oklab, ${token} 28%, var(--popover) 64%)`,
    "--alert-close-glow": `color-mix(in oklab, ${token} 42%, transparent)`,
  };
}

export const alertVariants = cva(
  "relative w-full rounded-xl transition-all duration-200 font-sans text-left overflow-hidden",
  {
    variants: {
      variant: {
        tint: "border",
        subtle: "bg-section border border-line text-section-foreground",
        luminous: "text-popover-foreground border-0 backdrop-blur-xl",
        solid: "border border-transparent",
        outline: "bg-transparent border",
        "left-accent":
          "bg-card border border-line border-l-4 text-card-foreground",
      },
      color: {
        neutral: "[&_[data-slot='alert-icon']]:text-foreground-muted",
        info: "[&_[data-slot='alert-icon']]:text-info-ink",
        success: "[&_[data-slot='alert-icon']]:text-success-ink",
        warning: "[&_[data-slot='alert-icon']]:text-warning-ink",
        destructive: "[&_[data-slot='alert-icon']]:text-destructive-ink",
        primary: "[&_[data-slot='alert-icon']]:text-primary-ink",
        secondary: "[&_[data-slot='alert-icon']]:text-secondary-ink",
        rose: "[&_[data-slot='alert-icon']]:text-rose-ink",
        orange: "[&_[data-slot='alert-icon']]:text-orange-ink",
        amber: "[&_[data-slot='alert-icon']]:text-amber-ink",
        gold: "[&_[data-slot='alert-icon']]:text-gold-ink",
        olive: "[&_[data-slot='alert-icon']]:text-olive-ink",
        emerald: "[&_[data-slot='alert-icon']]:text-emerald-ink",
        teal: "[&_[data-slot='alert-icon']]:text-teal-ink",
        cyan: "[&_[data-slot='alert-icon']]:text-cyan-ink",
        indigo: "[&_[data-slot='alert-icon']]:text-indigo-ink",
        violet: "[&_[data-slot='alert-icon']]:text-violet-ink",
        fuchsia: "[&_[data-slot='alert-icon']]:text-fuchsia-ink",
      },
      size: {
        sm: "py-2.5 px-3.5 text-xs gap-2.5",
        md: "p-4 text-sm gap-3.5",
        lg: "p-5 text-base gap-4",
      },
      layout: {
        stacked: "grid",
        inline:
          "flex items-center justify-between gap-3.5 flex-wrap sm:flex-nowrap",
      },
    },
    compoundVariants: [
      /* Subtle */
      {
        variant: "subtle",
        color: "neutral",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-section-foreground",
      },
      {
        variant: "subtle",
        color: "info",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-info-ink",
      },
      {
        variant: "subtle",
        color: "success",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-success-ink",
      },
      {
        variant: "subtle",
        color: "warning",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-warning-ink",
      },
      {
        variant: "subtle",
        color: "destructive",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-destructive-ink",
      },
      {
        variant: "subtle",
        color: "primary",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-primary-ink",
      },
      {
        variant: "subtle",
        color: "secondary",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-secondary-ink",
      },
      {
        variant: "subtle",
        color: "rose",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-rose-ink",
      },
      {
        variant: "subtle",
        color: "orange",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-orange-ink",
      },
      {
        variant: "subtle",
        color: "amber",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-amber-ink",
      },
      {
        variant: "subtle",
        color: "gold",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-gold-ink",
      },
      {
        variant: "subtle",
        color: "olive",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-olive-ink",
      },
      {
        variant: "subtle",
        color: "emerald",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-emerald-ink",
      },
      {
        variant: "subtle",
        color: "teal",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-teal-ink",
      },
      {
        variant: "subtle",
        color: "cyan",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-cyan-ink",
      },
      {
        variant: "subtle",
        color: "indigo",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-indigo-ink",
      },
      {
        variant: "subtle",
        color: "violet",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-violet-ink",
      },
      {
        variant: "subtle",
        color: "fuchsia",
        className:
          "bg-section text-section-foreground border-line [&_[data-slot='alert-title']]:text-fuchsia-ink",
      },

      /* Tint (soft color-blended border applied in alert.css via layer(components)) */
      {
        variant: "tint",
        color: "neutral",
        className: "bg-card text-card-foreground border-line",
      },
      {
        variant: "tint",
        color: "info",
        className: "bg-info-subtle text-info-ink",
      },
      {
        variant: "tint",
        color: "success",
        className: "bg-success-subtle text-success-ink",
      },
      {
        variant: "tint",
        color: "warning",
        className: "bg-warning-subtle text-warning-ink",
      },
      {
        variant: "tint",
        color: "destructive",
        className: "bg-destructive-subtle text-destructive-ink",
      },
      {
        variant: "tint",
        color: "primary",
        className: "bg-primary-subtle text-primary-ink",
      },
      {
        variant: "tint",
        color: "secondary",
        className: "bg-secondary-subtle text-secondary-ink",
      },
      {
        variant: "tint",
        color: "rose",
        className: "bg-rose-subtle text-rose-ink",
      },
      {
        variant: "tint",
        color: "orange",
        className: "bg-orange-subtle text-orange-ink",
      },
      {
        variant: "tint",
        color: "amber",
        className: "bg-amber-subtle text-amber-ink",
      },
      {
        variant: "tint",
        color: "gold",
        className: "bg-gold-subtle text-gold-ink",
      },
      {
        variant: "tint",
        color: "olive",
        className: "bg-olive-subtle text-olive-ink",
      },
      {
        variant: "tint",
        color: "emerald",
        className: "bg-emerald-subtle text-emerald-ink",
      },
      {
        variant: "tint",
        color: "teal",
        className: "bg-teal-subtle text-teal-ink",
      },
      {
        variant: "tint",
        color: "cyan",
        className: "bg-cyan-subtle text-cyan-ink",
      },
      {
        variant: "tint",
        color: "indigo",
        className: "bg-indigo-subtle text-indigo-ink",
      },
      {
        variant: "tint",
        color: "violet",
        className: "bg-violet-subtle text-violet-ink",
      },
      {
        variant: "tint",
        color: "fuchsia",
        className: "bg-fuchsia-subtle text-fuchsia-ink",
      },

      /* Luminous (borderless translucent ambient surface defined in alert.css) */
      {
        variant: "luminous",
        color: "neutral",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-popover-foreground",
      },
      {
        variant: "luminous",
        color: "info",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-info-ink",
      },
      {
        variant: "luminous",
        color: "success",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-success-ink",
      },
      {
        variant: "luminous",
        color: "warning",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-warning-ink",
      },
      {
        variant: "luminous",
        color: "destructive",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-destructive-ink",
      },
      {
        variant: "luminous",
        color: "primary",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-primary-ink",
      },
      {
        variant: "luminous",
        color: "secondary",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-secondary-ink",
      },
      {
        variant: "luminous",
        color: "rose",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-rose-ink",
      },
      {
        variant: "luminous",
        color: "orange",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-orange-ink",
      },
      {
        variant: "luminous",
        color: "amber",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-amber-ink",
      },
      {
        variant: "luminous",
        color: "gold",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-gold-ink",
      },
      {
        variant: "luminous",
        color: "olive",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-olive-ink",
      },
      {
        variant: "luminous",
        color: "emerald",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-emerald-ink",
      },
      {
        variant: "luminous",
        color: "teal",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-teal-ink",
      },
      {
        variant: "luminous",
        color: "cyan",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-cyan-ink",
      },
      {
        variant: "luminous",
        color: "indigo",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-indigo-ink",
      },
      {
        variant: "luminous",
        color: "violet",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-violet-ink",
      },
      {
        variant: "luminous",
        color: "fuchsia",
        className:
          "text-popover-foreground border-0 [&_[data-slot='alert-title']]:text-fuchsia-ink",
      },

      /* Solid */
      {
        variant: "solid",
        color: "neutral",
        className: "bg-section text-section-foreground border-line",
      },
      {
        variant: "solid",
        color: "info",
        className: "bg-info text-info-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "success",
        className: "bg-success text-success-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "warning",
        className: "bg-warning text-warning-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "destructive",
        className:
          "bg-destructive text-destructive-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "primary",
        className: "bg-primary text-primary-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "secondary",
        className: "bg-secondary text-secondary-foreground border-line",
      },
      {
        variant: "solid",
        color: "rose",
        className: "bg-rose text-rose-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "orange",
        className: "bg-orange text-orange-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "amber",
        className: "bg-amber text-amber-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "gold",
        className: "bg-gold text-gold-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "olive",
        className: "bg-olive text-olive-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "emerald",
        className: "bg-emerald text-emerald-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "teal",
        className: "bg-teal text-teal-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "cyan",
        className: "bg-cyan text-cyan-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "indigo",
        className: "bg-indigo text-indigo-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "violet",
        className: "bg-violet text-violet-foreground border-transparent",
      },
      {
        variant: "solid",
        color: "fuchsia",
        className: "bg-fuchsia text-fuchsia-foreground border-transparent",
      },

      /* Outline */
      {
        variant: "outline",
        color: "neutral",
        className: "border-line text-foreground bg-transparent",
      },
      {
        variant: "outline",
        color: "info",
        className: "border-info text-info-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "success",
        className: "border-success text-success-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "warning",
        className: "border-warning text-warning-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "destructive",
        className: "border-destructive text-destructive-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "primary",
        className: "border-primary text-primary-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "secondary",
        className: "border-control text-secondary-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "rose",
        className: "border-rose text-rose-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "orange",
        className: "border-orange text-orange-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "amber",
        className: "border-amber text-amber-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "gold",
        className: "border-gold text-gold-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "olive",
        className: "border-olive text-olive-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "emerald",
        className: "border-emerald text-emerald-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "teal",
        className: "border-teal text-teal-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "cyan",
        className: "border-cyan text-cyan-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "indigo",
        className: "border-indigo text-indigo-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "violet",
        className: "border-violet text-violet-ink bg-transparent",
      },
      {
        variant: "outline",
        color: "fuchsia",
        className: "border-fuchsia text-fuchsia-ink bg-transparent",
      },

      /* Accent Left */
      {
        variant: "left-accent",
        color: "neutral",
        className: "border-l-control",
      },
      {
        variant: "left-accent",
        color: "info",
        className: "border-l-info [&_[data-slot='alert-title']]:text-info-ink",
      },
      {
        variant: "left-accent",
        color: "success",
        className:
          "border-l-success [&_[data-slot='alert-title']]:text-success-ink",
      },
      {
        variant: "left-accent",
        color: "warning",
        className:
          "border-l-warning [&_[data-slot='alert-title']]:text-warning-ink",
      },
      {
        variant: "left-accent",
        color: "destructive",
        className:
          "border-l-destructive [&_[data-slot='alert-title']]:text-destructive-ink",
      },
      {
        variant: "left-accent",
        color: "primary",
        className:
          "border-l-primary [&_[data-slot='alert-title']]:text-primary-ink",
      },
      {
        variant: "left-accent",
        color: "secondary",
        className:
          "border-l-control [&_[data-slot='alert-title']]:text-secondary-ink",
      },
      {
        variant: "left-accent",
        color: "rose",
        className: "border-l-rose [&_[data-slot='alert-title']]:text-rose-ink",
      },
      {
        variant: "left-accent",
        color: "orange",
        className:
          "border-l-orange [&_[data-slot='alert-title']]:text-orange-ink",
      },
      {
        variant: "left-accent",
        color: "amber",
        className:
          "border-l-amber [&_[data-slot='alert-title']]:text-amber-ink",
      },
      {
        variant: "left-accent",
        color: "gold",
        className: "border-l-gold [&_[data-slot='alert-title']]:text-gold-ink",
      },
      {
        variant: "left-accent",
        color: "olive",
        className:
          "border-l-olive [&_[data-slot='alert-title']]:text-olive-ink",
      },
      {
        variant: "left-accent",
        color: "emerald",
        className:
          "border-l-emerald [&_[data-slot='alert-title']]:text-emerald-ink",
      },
      {
        variant: "left-accent",
        color: "teal",
        className: "border-l-teal [&_[data-slot='alert-title']]:text-teal-ink",
      },
      {
        variant: "left-accent",
        color: "cyan",
        className: "border-l-cyan [&_[data-slot='alert-title']]:text-cyan-ink",
      },
      {
        variant: "left-accent",
        color: "indigo",
        className:
          "border-l-indigo [&_[data-slot='alert-title']]:text-indigo-ink",
      },
      {
        variant: "left-accent",
        color: "violet",
        className:
          "border-l-violet [&_[data-slot='alert-title']]:text-violet-ink",
      },
      {
        variant: "left-accent",
        color: "fuchsia",
        className:
          "border-l-fuchsia [&_[data-slot='alert-title']]:text-fuchsia-ink",
      },
    ],
    defaultVariants: {
      variant: "tint",
      color: "neutral",
      size: "md",
      layout: "stacked",
    },
  },
);

export const alertActionVariants = cva(
  "font-sans font-medium text-xs h-7 px-3 rounded-md border transition-all inline-flex items-center justify-center cursor-pointer select-none whitespace-nowrap active:scale-95",
  {
    variants: {
      color: {
        neutral: "bg-inset text-foreground border-line hover:bg-highlight",
        info: "bg-info-subtle text-info-ink border-transparent hover:bg-info-muted",
        success:
          "bg-success-subtle text-success-ink border-transparent hover:bg-success-muted",
        warning:
          "bg-warning-subtle text-warning-ink border-transparent hover:bg-warning-muted",
        destructive:
          "bg-destructive-subtle text-destructive-ink border-transparent hover:bg-destructive-muted",
        primary:
          "bg-primary-subtle text-primary-ink border-transparent hover:bg-primary-muted",
        secondary:
          "bg-secondary-subtle text-secondary-ink border-transparent hover:bg-secondary-muted",
        rose: "bg-rose-subtle text-rose-ink border-transparent hover:bg-rose-muted",
        orange:
          "bg-orange-subtle text-orange-ink border-transparent hover:bg-orange-muted",
        amber:
          "bg-amber-subtle text-amber-ink border-transparent hover:bg-amber-muted",
        gold: "bg-gold-subtle text-gold-ink border-transparent hover:bg-gold-muted",
        olive:
          "bg-olive-subtle text-olive-ink border-transparent hover:bg-olive-muted",
        emerald:
          "bg-emerald-subtle text-emerald-ink border-transparent hover:bg-emerald-muted",
        teal: "bg-teal-subtle text-teal-ink border-transparent hover:bg-teal-muted",
        cyan: "bg-cyan-subtle text-cyan-ink border-transparent hover:bg-cyan-muted",
        indigo:
          "bg-indigo-subtle text-indigo-ink border-transparent hover:bg-indigo-muted",
        violet:
          "bg-violet-subtle text-violet-ink border-transparent hover:bg-violet-muted",
        fuchsia:
          "bg-fuchsia-subtle text-fuchsia-ink border-transparent hover:bg-fuchsia-muted",
      },
    },
    defaultVariants: {
      color: "neutral",
    },
  },
);
