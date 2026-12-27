import type { CSSProperties } from "react";

export type PatternFade =
  | "none"
  | "radial"
  | "top"
  | "bottom"
  | "edges"
  | "center"
  | "horizontal"
  | "vertical";

function makeMask(kind: "radial" | "linear", body: string): CSSProperties {
  const image = `${kind}-gradient(${body})`;
  return {
    maskImage: image,
    WebkitMaskImage: image,
  };
}

/**
 * Shared edge and radial alpha fade masks backed by `--foreground` so masks
 * work cleanly without arbitrary Tailwind bracket utilities or raw color literals.
 */
export const patternFadeStyles: Record<PatternFade, CSSProperties> = {
  none: {},
  radial: makeMask(
    "radial",
    "ellipse at center, var(--foreground), transparent 75%",
  ),
  top: makeMask("linear", "to bottom, transparent, var(--foreground) 35%"),
  bottom: makeMask("linear", "to top, transparent, var(--foreground) 35%"),
  edges: makeMask(
    "radial",
    "ellipse at center, var(--foreground) 35%, transparent 85%",
  ),
  center: makeMask(
    "radial",
    "circle at center, transparent 25%, var(--foreground) 75%",
  ),
  horizontal: makeMask(
    "linear",
    "to right, transparent, var(--foreground) 20%, var(--foreground) 80%, transparent",
  ),
  vertical: makeMask(
    "linear",
    "to bottom, transparent, var(--foreground) 20%, var(--foreground) 80%, transparent",
  ),
};

export function getPatternFadeStyle(
  fade: PatternFade = "none",
): CSSProperties | undefined {
  const style = patternFadeStyles[fade];
  return style.maskImage ? style : undefined;
}
