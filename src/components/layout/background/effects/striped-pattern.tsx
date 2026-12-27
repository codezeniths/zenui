import type { SVGProps } from "react";
import { useId } from "react";

import { cn } from "#lib/cn";

import { getPatternFadeStyle, type PatternFade } from "./_shared/fade-mask";

export interface StripedPatternProps extends SVGProps<SVGSVGElement> {
  /** Direction of diagonal slashes. @defaultValue "left" */
  direction?: "left" | "right";
  /** Tile width in pixels. @defaultValue 10 */
  width?: number;
  /** Tile height in pixels. @defaultValue 10 */
  height?: number;
  /** Directional edge or radial fade mask. @defaultValue "none" */
  fade?: PatternFade;
  className?: string;
}

/**
 * Diagonal hatched stripe pattern using SVG repeat tiles.
 */
export function StripedPattern({
  direction = "left",
  width = 10,
  height = 10,
  fade = "none",
  className,
  style,
  ...props
}: StripedPatternProps) {
  const id = useId();
  const w = Number(width);
  const h = Number(height);
  const fadeStyle = getPatternFadeStyle(fade);

  return (
    <svg
      aria-hidden="true"
      data-effect="striped-pattern"
      className={cn(
        "zen-bg-striped pointer-events-none absolute inset-0 size-full",
        className,
      )}
      style={fadeStyle ? { ...fadeStyle, ...style } : style}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <pattern id={id} width={w} height={h} patternUnits="userSpaceOnUse">
          {direction === "left" ? (
            <>
              <line
                x1="0"
                y1={h}
                x2={w}
                y2="0"
                stroke="currentColor"
                strokeWidth={0.5}
              />
              <line
                x1={-w}
                y1={h}
                x2="0"
                y2="0"
                stroke="currentColor"
                strokeWidth={0.5}
              />
              <line
                x1={w}
                y1={h}
                x2={w * 2}
                y2="0"
                stroke="currentColor"
                strokeWidth={0.5}
              />
            </>
          ) : (
            <>
              <line
                x1="0"
                y1="0"
                x2={w}
                y2={h}
                stroke="currentColor"
                strokeWidth={0.5}
              />
              <line
                x1={-w}
                y1="0"
                x2="0"
                y2={h}
                stroke="currentColor"
                strokeWidth={0.5}
              />
              <line
                x1={w}
                y1="0"
                x2={w * 2}
                y2={h}
                stroke="currentColor"
                strokeWidth={0.5}
              />
            </>
          )}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
