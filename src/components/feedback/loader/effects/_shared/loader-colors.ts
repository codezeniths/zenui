export const LOADER_COLOR_ROLES = [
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

export type LoaderEffectColor = (typeof LOADER_COLOR_ROLES)[number] | "neutral";

export interface LoaderColorTokens {
  base: string;
  ink: string;
  subtle: string;
  emphasis: string;
}

/**
 * Maps all 17 semantic/categorical palette roles plus neutral
 * to semantic CSS custom properties for loader effects.
 */
export const LOADER_EFFECT_COLOR_TOKENS: Record<
  LoaderEffectColor,
  LoaderColorTokens
> = {
  primary: {
    base: "var(--primary)",
    ink: "var(--primary-ink)",
    subtle: "var(--primary-subtle)",
    emphasis: "var(--primary-emphasis)",
  },
  secondary: {
    base: "var(--secondary-ink)",
    ink: "var(--secondary-ink)",
    subtle: "var(--secondary-subtle)",
    emphasis: "var(--secondary-emphasis)",
  },
  success: {
    base: "var(--success)",
    ink: "var(--success-ink)",
    subtle: "var(--success-subtle)",
    emphasis: "var(--success-emphasis)",
  },
  warning: {
    base: "var(--warning)",
    ink: "var(--warning-ink)",
    subtle: "var(--warning-subtle)",
    emphasis: "var(--warning-emphasis)",
  },
  info: {
    base: "var(--info)",
    ink: "var(--info-ink)",
    subtle: "var(--info-subtle)",
    emphasis: "var(--info-emphasis)",
  },
  destructive: {
    base: "var(--destructive)",
    ink: "var(--destructive-ink)",
    subtle: "var(--destructive-subtle)",
    emphasis: "var(--destructive-emphasis)",
  },
  rose: {
    base: "var(--rose)",
    ink: "var(--rose-ink)",
    subtle: "var(--rose-subtle)",
    emphasis: "var(--rose-emphasis)",
  },
  orange: {
    base: "var(--orange)",
    ink: "var(--orange-ink)",
    subtle: "var(--orange-subtle)",
    emphasis: "var(--orange-emphasis)",
  },
  amber: {
    base: "var(--amber)",
    ink: "var(--amber-ink)",
    subtle: "var(--amber-subtle)",
    emphasis: "var(--amber-emphasis)",
  },
  gold: {
    base: "var(--gold)",
    ink: "var(--gold-ink)",
    subtle: "var(--gold-subtle)",
    emphasis: "var(--gold-emphasis)",
  },
  olive: {
    base: "var(--olive)",
    ink: "var(--olive-ink)",
    subtle: "var(--olive-subtle)",
    emphasis: "var(--olive-emphasis)",
  },
  emerald: {
    base: "var(--emerald)",
    ink: "var(--emerald-ink)",
    subtle: "var(--emerald-subtle)",
    emphasis: "var(--emerald-emphasis)",
  },
  teal: {
    base: "var(--teal)",
    ink: "var(--teal-ink)",
    subtle: "var(--teal-subtle)",
    emphasis: "var(--teal-emphasis)",
  },
  cyan: {
    base: "var(--cyan)",
    ink: "var(--cyan-ink)",
    subtle: "var(--cyan-subtle)",
    emphasis: "var(--cyan-emphasis)",
  },
  indigo: {
    base: "var(--indigo)",
    ink: "var(--indigo-ink)",
    subtle: "var(--indigo-subtle)",
    emphasis: "var(--indigo-emphasis)",
  },
  violet: {
    base: "var(--violet)",
    ink: "var(--violet-ink)",
    subtle: "var(--violet-subtle)",
    emphasis: "var(--violet-emphasis)",
  },
  fuchsia: {
    base: "var(--fuchsia)",
    ink: "var(--fuchsia-ink)",
    subtle: "var(--fuchsia-subtle)",
    emphasis: "var(--fuchsia-emphasis)",
  },
  neutral: {
    base: "var(--foreground)",
    ink: "var(--foreground-muted)",
    subtle: "var(--inset)",
    emphasis: "var(--foreground-emphasis)",
  },
};

export function resolveLoaderColorTokens(
  color: LoaderEffectColor | undefined,
  fallback: LoaderEffectColor = "primary",
): LoaderColorTokens {
  if (!color) return LOADER_EFFECT_COLOR_TOKENS[fallback];
  return (
    LOADER_EFFECT_COLOR_TOKENS[color] ?? LOADER_EFFECT_COLOR_TOKENS[fallback]
  );
}
