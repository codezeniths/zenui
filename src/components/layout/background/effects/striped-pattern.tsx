import type { SVGProps } from "react";
import { useId } from "react";

import { cn, COLOR_FAMILIES, type ColorRole } from "#lib/cn";

import { getPatternFadeStyle, type PatternFade } from "./_shared/fade-mask";

export const STRIPED_PATTERN_NEUTRALS = ["default", "subtle", "muted"] as const;
export type StripedPatternNeutral = (typeof STRIPED_PATTERN_NEUTRALS)[number];

export const STRIPED_PATTERN_VARIANTS = [
  ...STRIPED_PATTERN_NEUTRALS,
  ...COLOR_FAMILIES,
] as const;

export type StripedPatternVariant = StripedPatternNeutral | ColorRole;

const STRIPED_VARIANT_CLASSES: Record<StripedPatternVariant, string> = {
  default: "zen-bg-striped-default",
  subtle: "zen-bg-striped-subtle",
  muted: "zen-bg-striped-muted",
  primary: "zen-bg-striped-primary",
  secondary: "zen-bg-striped-secondary",
  success: "zen-bg-striped-success",
  warning: "zen-bg-striped-warning",
  info: "zen-bg-striped-info",
  destructive: "zen-bg-striped-destructive",
  rose: "zen-bg-striped-rose",
  orange: "zen-bg-striped-orange",
  amber: "zen-bg-striped-amber",
  gold: "zen-bg-striped-gold",
  olive: "zen-bg-striped-olive",
  emerald: "zen-bg-striped-emerald",
  teal: "zen-bg-striped-teal",
  cyan: "zen-bg-striped-cyan",
  indigo: "zen-bg-striped-indigo",
  violet: "zen-bg-striped-violet",
  fuchsia: "zen-bg-striped-fuchsia",
};

export interface StripedPatternProps extends SVGProps<SVGSVGElement> {
  /** Direction of diagonal slashes. @defaultValue "left" */
  direction?: "left" | "right";
  /** Tile width in pixels. @defaultValue 10 */
  width?: number;
  /** Tile height in pixels. @defaultValue 10 */
  height?: number;
  /** Stroke width of diagonal lines. @defaultValue 0.75 */
  strokeWidth?: number;
  /** Semantic color variant for stripe lines. @defaultValue "default" */
  variant?: StripedPatternVariant;
  /** Directional edge or radial fade mask. @defaultValue "none" */
  fade?: PatternFade;
  className?: string;
}

/**
 * Diagonal hatched stripe pattern using SVG repeat tiles with semantic color roles.
 */
export function StripedPattern({
  direction = "left",
  width = 10,
  height = 10,
  strokeWidth = 0.75,
  variant = "default",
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
        "pointer-events-none absolute inset-0 size-full",
        STRIPED_VARIANT_CLASSES[variant] ?? STRIPED_VARIANT_CLASSES.default,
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
                strokeWidth={strokeWidth}
              />
              <line
                x1={-w}
                y1={h}
                x2="0"
                y2="0"
                stroke="currentColor"
                strokeWidth={strokeWidth}
              />
              <line
                x1={w}
                y1={h}
                x2={w * 2}
                y2="0"
                stroke="currentColor"
                strokeWidth={strokeWidth}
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
                strokeWidth={strokeWidth}
              />
              <line
                x1={-w}
                y1="0"
                x2="0"
                y2={h}
                stroke="currentColor"
                strokeWidth={strokeWidth}
              />
              <line
                x1={w}
                y1="0"
                x2={w * 2}
                y2={h}
                stroke="currentColor"
                strokeWidth={strokeWidth}
              />
            </>
          )}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
