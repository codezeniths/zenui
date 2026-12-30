import { COLOR_FAMILIES, type ColorRole } from "#lib/cn";

export const GRID_PATTERN_NEUTRALS = ["default", "subtle", "muted"] as const;
export type GridPatternNeutral = (typeof GRID_PATTERN_NEUTRALS)[number];

export const GRID_PATTERN_VARIANTS = [
  ...GRID_PATTERN_NEUTRALS,
  ...COLOR_FAMILIES,
] as const;

export type GridPatternVariant = GridPatternNeutral | ColorRole;

/**
 * Resting grid line classes backed by token-driven CSS rules in `background.css`.
 */
export const GRID_VARIANT_CLASSES: Record<GridPatternVariant, string> = {
  default: "zen-bg-grid-line-default",
  subtle: "zen-bg-grid-line-subtle",
  muted: "zen-bg-grid-line-muted",
  primary: "zen-bg-grid-line-primary",
  secondary: "zen-bg-grid-line-secondary",
  success: "zen-bg-grid-line-success",
  warning: "zen-bg-grid-line-warning",
  info: "zen-bg-grid-line-info",
  destructive: "zen-bg-grid-line-destructive",
  rose: "zen-bg-grid-line-rose",
  orange: "zen-bg-grid-line-orange",
  amber: "zen-bg-grid-line-amber",
  gold: "zen-bg-grid-line-gold",
  olive: "zen-bg-grid-line-olive",
  emerald: "zen-bg-grid-line-emerald",
  teal: "zen-bg-grid-line-teal",
  cyan: "zen-bg-grid-line-cyan",
  indigo: "zen-bg-grid-line-indigo",
  violet: "zen-bg-grid-line-violet",
  fuchsia: "zen-bg-grid-line-fuchsia",
};

/**
 * Static highlighted square classes mapped to semantic CSS tokens.
 */
export const DEFAULT_SQUARE_VARIANT_CLASSES: Record<
  GridPatternVariant,
  string
> = {
  default: "zen-bg-grid-square-default",
  subtle: "zen-bg-grid-square-subtle",
  muted: "zen-bg-grid-square-muted",
  primary: "zen-bg-grid-square-primary",
  secondary: "zen-bg-grid-square-secondary",
  success: "zen-bg-grid-square-success",
  warning: "zen-bg-grid-square-warning",
  info: "zen-bg-grid-square-info",
  destructive: "zen-bg-grid-square-destructive",
  rose: "zen-bg-grid-square-rose",
  orange: "zen-bg-grid-square-orange",
  amber: "zen-bg-grid-square-amber",
  gold: "zen-bg-grid-square-gold",
  olive: "zen-bg-grid-square-olive",
  emerald: "zen-bg-grid-square-emerald",
  teal: "zen-bg-grid-square-teal",
  cyan: "zen-bg-grid-square-cyan",
  indigo: "zen-bg-grid-square-indigo",
  violet: "zen-bg-grid-square-violet",
  fuchsia: "zen-bg-grid-square-fuchsia",
};

/**
 * Animated square fill classes mapped to semantic CSS tokens.
 */
export const DEFAULT_ANIMATED_SQUARE_CLASSES: Record<
  GridPatternVariant,
  string
> = {
  default: "zen-bg-grid-anim-default",
  subtle: "zen-bg-grid-anim-subtle",
  muted: "zen-bg-grid-anim-muted",
  primary: "zen-bg-grid-anim-primary",
  secondary: "zen-bg-grid-anim-secondary",
  success: "zen-bg-grid-anim-success",
  warning: "zen-bg-grid-anim-warning",
  info: "zen-bg-grid-anim-info",
  destructive: "zen-bg-grid-anim-destructive",
  rose: "zen-bg-grid-anim-rose",
  orange: "zen-bg-grid-anim-orange",
  amber: "zen-bg-grid-anim-amber",
  gold: "zen-bg-grid-anim-gold",
  olive: "zen-bg-grid-anim-olive",
  emerald: "zen-bg-grid-anim-emerald",
  teal: "zen-bg-grid-anim-teal",
  cyan: "zen-bg-grid-anim-cyan",
  indigo: "zen-bg-grid-anim-indigo",
  violet: "zen-bg-grid-anim-violet",
  fuchsia: "zen-bg-grid-anim-fuchsia",
};

/**
 * Interactive hover illumination classes mapped to semantic CSS tokens.
 */
export const HOVER_ILLUMINATION_CLASSES: Record<GridPatternVariant, string> = {
  default: "zen-bg-grid-hover-default",
  subtle: "zen-bg-grid-hover-subtle",
  muted: "zen-bg-grid-hover-muted",
  primary: "zen-bg-grid-hover-primary",
  secondary: "zen-bg-grid-hover-secondary",
  success: "zen-bg-grid-hover-success",
  warning: "zen-bg-grid-hover-warning",
  info: "zen-bg-grid-hover-info",
  destructive: "zen-bg-grid-hover-destructive",
  rose: "zen-bg-grid-hover-rose",
  orange: "zen-bg-grid-hover-orange",
  amber: "zen-bg-grid-hover-amber",
  gold: "zen-bg-grid-hover-gold",
  olive: "zen-bg-grid-hover-olive",
  emerald: "zen-bg-grid-hover-emerald",
  teal: "zen-bg-grid-hover-teal",
  cyan: "zen-bg-grid-hover-cyan",
  indigo: "zen-bg-grid-hover-indigo",
  violet: "zen-bg-grid-hover-violet",
  fuchsia: "zen-bg-grid-hover-fuchsia",
};
