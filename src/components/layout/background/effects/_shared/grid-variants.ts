export type GridPatternVariant =
  "default" | "subtle" | "primary" | "secondary" | "muted" | "cyan" | "violet";

/**
 * Resting grid line classes backed by token-driven CSS rules in `background.css`.
 */
export const GRID_VARIANT_CLASSES: Record<GridPatternVariant, string> = {
  default: "zen-bg-grid-line-default",
  subtle: "zen-bg-grid-line-subtle",
  primary: "zen-bg-grid-line-primary",
  secondary: "zen-bg-grid-line-secondary",
  muted: "zen-bg-grid-line-muted",
  cyan: "zen-bg-grid-line-cyan",
  violet: "zen-bg-grid-line-violet",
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
  primary: "zen-bg-grid-square-primary",
  secondary: "zen-bg-grid-square-secondary",
  muted: "zen-bg-grid-square-muted",
  cyan: "zen-bg-grid-square-cyan",
  violet: "zen-bg-grid-square-violet",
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
  primary: "zen-bg-grid-anim-primary",
  secondary: "zen-bg-grid-anim-secondary",
  muted: "zen-bg-grid-anim-muted",
  cyan: "zen-bg-grid-anim-cyan",
  violet: "zen-bg-grid-anim-violet",
};

/**
 * Interactive hover illumination classes mapped to semantic CSS tokens.
 */
export const HOVER_ILLUMINATION_CLASSES: Record<GridPatternVariant, string> = {
  default: "zen-bg-grid-hover-default",
  subtle: "zen-bg-grid-hover-subtle",
  primary: "zen-bg-grid-hover-primary",
  secondary: "zen-bg-grid-hover-secondary",
  muted: "zen-bg-grid-hover-muted",
  cyan: "zen-bg-grid-hover-cyan",
  violet: "zen-bg-grid-hover-violet",
};
