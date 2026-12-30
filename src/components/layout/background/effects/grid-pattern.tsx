import type { SVGProps } from "react";
import { useId } from "react";

import { cn } from "#lib/cn";

import {
  DEFAULT_SQUARE_VARIANT_CLASSES,
  GRID_VARIANT_CLASSES,
  type GridPatternVariant,
} from "./_shared/grid-variants";
import { getPatternFadeStyle, type PatternFade } from "./_shared/fade-mask";

export { GRID_VARIANT_CLASSES, type GridPatternVariant };

export interface GridPatternProps extends SVGProps<SVGSVGElement> {
  /** Width of each grid square in pixels. @defaultValue 40 */
  width?: number;
  /** Height of each grid square in pixels. @defaultValue 40 */
  height?: number;
  /** Horizontal pattern offset. @defaultValue -1 */
  x?: number;
  /** Vertical pattern offset. @defaultValue -1 */
  y?: number;
  /** Coordinates of filled highlight squares: `[colIndex, rowIndex]`. */
  squares?: Array<[x: number, y: number]>;
  /** SVG stroke dash array for dashed grid lines (e.g. "4 2", "4 4", or number). @defaultValue "0" */
  strokeDasharray?: string | number;
  /** Whether grid lines should be dashed ("4 4"). @defaultValue false */
  dashed?: boolean;
  /** Semantic color variant for grid lines and highlight cells. @defaultValue "default" */
  variant?: GridPatternVariant;
  /** Directional edge or radial fade mask. @defaultValue "none" */
  fade?: PatternFade;
  /** Optional custom class name for the grid line stroke styling. */
  lineClassName?: string;
  /** Custom class name applied to individual highlighted square elements. */
  squaresClassName?: string;
  className?: string;
}

/**
 * Geometric SVG grid pattern with customizable spacing, dashed strokes,
 * coordinate highlight cells, and semantic CSS token integration.
 */
export function GridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeDasharray,
  dashed = false,
  variant = "default",
  fade = "none",
  lineClassName,
  squares,
  squaresClassName,
  className,
  style,
  ...props
}: GridPatternProps) {
  const id = useId();

  let effectiveDash: string | number = "0";
  if (strokeDasharray !== undefined) {
    effectiveDash =
      typeof strokeDasharray === "number"
        ? `${strokeDasharray} ${strokeDasharray}`
        : strokeDasharray;
  } else if (dashed) {
    effectiveDash = "4 4";
  }

  const squareClass =
    squaresClassName ??
    DEFAULT_SQUARE_VARIANT_CLASSES[variant] ??
    DEFAULT_SQUARE_VARIANT_CLASSES.default;

  const fadeStyle = getPatternFadeStyle(fade);

  return (
    <svg
      aria-hidden="true"
      data-effect="grid-pattern"
      className={cn(
        "pointer-events-none absolute inset-0 size-full",
        GRID_VARIANT_CLASSES[variant] ?? GRID_VARIANT_CLASSES.default,
        lineClassName,
        className,
      )}
      style={fadeStyle ? { ...fadeStyle, ...style } : style}
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path
            d={`M.5 ${height}V.5H${width}`}
            fill="none"
            strokeDasharray={effectiveDash}
            strokeWidth={1}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
      {squares && squares.length > 0 && (
        <svg x={x} y={y} className="overflow-visible">
          {squares.map(([sqX, sqY]) => (
            <rect
              strokeWidth="1"
              key={`${sqX}-${sqY}`}
              width={width - 1}
              height={height - 1}
              x={sqX * width + 1}
              y={sqY * height + 1}
              className={squareClass}
            />
          ))}
        </svg>
      )}
    </svg>
  );
}
