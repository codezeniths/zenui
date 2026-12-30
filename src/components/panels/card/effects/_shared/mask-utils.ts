/**
 * Shared CSS gradient and mask expression builders for card effects.
 * Mirrors the runtime gradient builder pattern used by typography effects.
 */
export function buildLinearGradient(first: string, ...rest: string[]): string {
  return `linear-gradient(${[first, ...rest].join(", ")})`;
}

export function buildRadialGradient(shape: string, ...stops: string[]): string {
  return `radial-gradient(${[shape, ...stops].join(", ")})`;
}

/**
 * Dual-layer exclude mask leaving only the outer perimeter padding stroke visible.
 */
export function buildBorderExcludeMask(): string {
  const layer = buildLinearGradient("var(--foreground) 0 0");
  return `${layer}, ${layer}`;
}

/**
 * Dual-layer intersect mask confining a traveling beam to the border track.
 */
export function buildBorderBeamMask(): string {
  const transparent = buildLinearGradient("transparent", "transparent");
  const solid = buildLinearGradient("var(--foreground)", "var(--foreground)");
  return `${transparent}, ${solid}`;
}
