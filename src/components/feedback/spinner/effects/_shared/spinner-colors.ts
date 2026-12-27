import type { SpinnerColor } from "../../types";

export type SpinnerEffectColor = SpinnerColor | "neutral";

/**
 * Maps all 17 semantic/categorical palette roles plus neutral/muted/current
 * to their corresponding semantic CSS custom properties.
 */
export const SPINNER_EFFECT_COLOR_VARS: Record<SpinnerEffectColor, string> = {
  current: "currentColor",
  neutral: "var(--foreground)",
  muted: "var(--foreground-muted)",
  primary: "var(--primary)",
  secondary: "var(--secondary-ink)",
  destructive: "var(--destructive)",
  success: "var(--success)",
  warning: "var(--warning)",
  info: "var(--info)",
  rose: "var(--rose)",
  orange: "var(--orange)",
  amber: "var(--amber)",
  gold: "var(--gold)",
  olive: "var(--olive)",
  emerald: "var(--emerald)",
  teal: "var(--teal)",
  cyan: "var(--cyan)",
  indigo: "var(--indigo)",
  violet: "var(--violet)",
  fuchsia: "var(--fuchsia)",
};

/**
 * Maps all 17 semantic/categorical palette roles plus neutral/muted/current
 * to semantic ink text utility classes for high-contrast indicator accents.
 */
export const SPINNER_EFFECT_ACCENT_VARS: Record<SpinnerEffectColor, string> = {
  current: "currentColor",
  neutral: "var(--foreground-muted)",
  muted: "var(--foreground-subtle)",
  primary: "var(--primary-ink)",
  secondary: "var(--secondary-ink)",
  destructive: "var(--destructive-ink)",
  success: "var(--success-ink)",
  warning: "var(--warning-ink)",
  info: "var(--info-ink)",
  rose: "var(--rose-ink)",
  orange: "var(--orange-ink)",
  amber: "var(--amber-ink)",
  gold: "var(--gold-ink)",
  olive: "var(--olive-ink)",
  emerald: "var(--emerald-ink)",
  teal: "var(--teal-ink)",
  cyan: "var(--cyan-ink)",
  indigo: "var(--indigo-ink)",
  violet: "var(--violet-ink)",
  fuchsia: "var(--fuchsia-ink)",
};

export function resolveSpinnerColorVar(
  color: SpinnerEffectColor | undefined,
  fallback: SpinnerEffectColor = "primary",
): string {
  if (!color) return SPINNER_EFFECT_COLOR_VARS[fallback];
  return (
    SPINNER_EFFECT_COLOR_VARS[color] ?? SPINNER_EFFECT_COLOR_VARS[fallback]
  );
}

export function resolveSpinnerAccentVar(
  color: SpinnerEffectColor | undefined,
  fallback: SpinnerEffectColor = "primary",
): string {
  if (!color) return SPINNER_EFFECT_ACCENT_VARS[fallback];
  return (
    SPINNER_EFFECT_ACCENT_VARS[color] ?? SPINNER_EFFECT_ACCENT_VARS[fallback]
  );
}
