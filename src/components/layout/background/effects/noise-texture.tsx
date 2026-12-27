"use client";

import type { ComponentProps } from "react";
import { useId } from "react";

import { cn } from "#lib/cn";

import { getPatternFadeStyle, type PatternFade } from "./_shared/fade-mask";

export interface NoiseTextureProps extends ComponentProps<"svg"> {
  className?: string;
  /** `baseFrequency` for `feTurbulence`; higher values yield finer-grained noise. @defaultValue 0.4 */
  frequency?: number;
  /** `numOctaves` for `feTurbulence`; more octaves add detail at smaller scales. @defaultValue 6 */
  octaves?: number;
  /** Linear slope on each channel after desaturation; adjusts contrast. @defaultValue 0.15 */
  slope?: number;
  /** Opacity of the noise layer. @defaultValue 0.4 */
  noiseOpacity?: number;
  /** Directional edge or radial fade mask. @defaultValue "none" */
  fade?: PatternFade;
}

/**
 * Procedural SVG film grain noise texture using `feTurbulence` and matrix transfer.
 */
export function NoiseTexture({
  className,
  frequency = 0.4,
  octaves = 6,
  slope = 0.15,
  noiseOpacity = 0.4,
  fade = "none",
  style,
  ...props
}: NoiseTextureProps) {
  const filterId = useId().replace(/:/g, "_");
  const fadeStyle = getPatternFadeStyle(fade);

  return (
    <svg
      aria-hidden="true"
      data-effect="noise-texture"
      className={cn(
        "z-base pointer-events-none absolute inset-0 size-full opacity-45 select-none",
        className,
      )}
      style={fadeStyle ? { ...fadeStyle, ...style } : style}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <filter id={filterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency={frequency}
            numOctaves={octaves}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="linear" slope={slope} />
            <feFuncG type="linear" slope={slope} />
            <feFuncB type="linear" slope={slope} />
          </feComponentTransfer>
        </filter>
      </defs>
      <rect
        width="100%"
        height="100%"
        filter={`url(#${filterId})`}
        opacity={noiseOpacity}
      />
    </svg>
  );
}
