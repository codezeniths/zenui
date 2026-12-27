export const PROGRESS_LOADER_COLOR_ROLES = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
  "rose",
  "orange",
  "amber",
  "gold",
  "olive",
  "emerald",
  "teal",
  "cyan",
  "indigo",
  "violet",
  "fuchsia",
] as const;

export type ProgressLoaderEffectTint =
  (typeof PROGRESS_LOADER_COLOR_ROLES)[number] | "neutral" | "default";

export interface ProgressLoaderEffectTintConfig {
  colorVar: string;
  onColorVar: string;
  text: string;
}

/**
 * Self-contained semantic and categorical color map for progress-loader
 * effects so all 17 palette roles work independently of base `types.ts`.
 */
export const EFFECT_TINT_COLOR_MAP: Record<
  ProgressLoaderEffectTint,
  ProgressLoaderEffectTintConfig
> = {
  primary: {
    colorVar: "var(--primary)",
    onColorVar: "var(--primary-foreground)",
    text: "text-primary-ink",
  },
  secondary: {
    colorVar: "var(--secondary-ink)",
    onColorVar: "var(--card)",
    text: "text-secondary-ink",
  },
  success: {
    colorVar: "var(--success)",
    onColorVar: "var(--success-foreground)",
    text: "text-success-ink",
  },
  warning: {
    colorVar: "var(--warning)",
    onColorVar: "var(--warning-foreground)",
    text: "text-warning-ink",
  },
  info: {
    colorVar: "var(--info)",
    onColorVar: "var(--info-foreground)",
    text: "text-info-ink",
  },
  destructive: {
    colorVar: "var(--destructive)",
    onColorVar: "var(--destructive-foreground)",
    text: "text-destructive-ink",
  },
  rose: {
    colorVar: "var(--rose)",
    onColorVar: "var(--rose-foreground)",
    text: "text-rose-ink",
  },
  orange: {
    colorVar: "var(--orange)",
    onColorVar: "var(--orange-foreground)",
    text: "text-orange-ink",
  },
  amber: {
    colorVar: "var(--amber)",
    onColorVar: "var(--amber-foreground)",
    text: "text-amber-ink",
  },
  gold: {
    colorVar: "var(--gold)",
    onColorVar: "var(--gold-foreground)",
    text: "text-gold-ink",
  },
  olive: {
    colorVar: "var(--olive)",
    onColorVar: "var(--olive-foreground)",
    text: "text-olive-ink",
  },
  emerald: {
    colorVar: "var(--emerald)",
    onColorVar: "var(--emerald-foreground)",
    text: "text-emerald-ink",
  },
  teal: {
    colorVar: "var(--teal)",
    onColorVar: "var(--teal-foreground)",
    text: "text-teal-ink",
  },
  cyan: {
    colorVar: "var(--cyan)",
    onColorVar: "var(--cyan-foreground)",
    text: "text-cyan-ink",
  },
  indigo: {
    colorVar: "var(--indigo)",
    onColorVar: "var(--indigo-foreground)",
    text: "text-indigo-ink",
  },
  violet: {
    colorVar: "var(--violet)",
    onColorVar: "var(--violet-foreground)",
    text: "text-violet-ink",
  },
  fuchsia: {
    colorVar: "var(--fuchsia)",
    onColorVar: "var(--fuchsia-foreground)",
    text: "text-fuchsia-ink",
  },
  neutral: {
    colorVar: "var(--foreground-muted)",
    onColorVar: "var(--background)",
    text: "text-foreground",
  },
  default: {
    colorVar: "var(--primary)",
    onColorVar: "var(--primary-foreground)",
    text: "text-foreground-emphasis",
  },
};
