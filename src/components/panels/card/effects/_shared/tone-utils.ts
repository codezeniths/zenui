/**
 * Semantic and categorical color role names supported by card effects.
 */
export const CARD_EFFECT_TONES = [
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

export type CardEffectTone = (typeof CARD_EFFECT_TONES)[number];

/**
 * Accepts any semantic or categorical tone name or a CSS color expression.
 */
export type CardEffectColor = CardEffectTone | (string & {});

/**
 * Type guard narrowing a `CardEffectColor` string to a known semantic or
 * categorical `CardEffectTone`.
 */
export function isCardEffectTone(
  tone?: CardEffectColor,
): tone is CardEffectTone {
  return Boolean(tone && tone in TONE_CSS_VAR_MAP);
}

const TONE_CSS_VAR_MAP: Record<CardEffectTone, string> = {
  primary: "var(--primary)",
  secondary: "var(--secondary)",
  success: "var(--success)",
  warning: "var(--warning)",
  info: "var(--info)",
  destructive: "var(--destructive)",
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
 * Resolves a semantic/categorical tone name or custom CSS color string
 * to a valid CSS color expression.
 */
export function resolveCardToneColor(
  tone?: CardEffectColor,
  fallback = "var(--primary)",
): string {
  if (!tone) return fallback;
  if (tone in TONE_CSS_VAR_MAP) {
    return TONE_CSS_VAR_MAP[tone as CardEffectTone];
  }
  return tone;
}

/**
 * Resolves a tone name to its underlying CSS custom property name when known.
 */
export function resolveCardToneVarName(tone?: CardEffectColor): string | null {
  if (!tone || !(tone in TONE_CSS_VAR_MAP)) {
    return null;
  }
  return `--${tone}`;
}

/**
 * Mixes a resolved CSS color expression with transparency in OKLab space.
 * Adapts automatically across light and dark modes.
 */
export function toneAlpha(colorExpr: string, alphaPercent: number): string {
  const clamped = Math.max(0, Math.min(100, alphaPercent));
  return `color-mix(in oklab, ${colorExpr} ${clamped}%, transparent)`;
}
