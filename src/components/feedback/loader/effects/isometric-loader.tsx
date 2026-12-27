import type * as React from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  type LoaderEffectColor,
  resolveLoaderColorTokens,
} from "./_shared/loader-colors";
import type { LoaderSize } from "../types";

export interface IsometricLoaderProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color"
> {
  /**
   * Scale size preset (`"sm" | "md" | "lg"`) or custom numeric multiplier.
   * @defaultValue "md"
   */
  size?: LoaderSize | number | undefined;
  /**
   * Animation cycle duration in seconds.
   * @defaultValue 2.4
   */
  duration?: number | undefined;
  /**
   * Semantic or categorical color role. Defaults to `"primary"`.
   * @defaultValue "primary"
   */
  color?: LoaderEffectColor | undefined;
  /**
   * Accessible status label announced to assistive technology.
   * @defaultValue "Loading"
   */
  label?: string | undefined;
}

const SCALE_MAP: Record<LoaderSize, number> = {
  sm: 0.75,
  md: 1,
  lg: 1.35,
};

/**
 * IsometricLoader: 3D isometric perspective sliding cubes loader effect.
 *
 * Pure CSS-driven stage simulating five cubic perspective blocks cascading
 * through an isometric coordination lattice using semantic role tokens.
 */
export function IsometricLoader({
  size = "md",
  duration = 2.4,
  color = "primary",
  label = "Loading",
  className,
  style,
  ref,
  ...props
}: IsometricLoaderProps) {
  const scale = typeof size === "number" ? size : (SCALE_MAP[size] ?? 1);
  const squareSize = Math.round(24 * scale);
  const offset = Math.round(36 * scale);
  const depth = Math.max(3, Math.round(5 * scale));
  const tokens = resolveLoaderColorTokens(color, "primary");

  return (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      data-slot="loader"
      data-effect="isometric"
      data-color={color}
      className={cn("zen-isometric-loader-stage p-4", className)}
      style={
        {
          "--loader-square": `${squareSize}px`,
          "--loader-offset": `${offset}px`,
          "--loader-depth": `${depth}px`,
          "--loader-duration": `${duration}s`,
          "--loader-color-base": tokens.base,
          "--loader-color-subtle": tokens.subtle,
          "--loader-color-emphasis": tokens.emphasis,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      <div aria-hidden="true" className="zen-isometric-loader-box">
        <div className="zen-iso-square1" />
        <div className="zen-iso-square2" />
        <div className="zen-iso-square3" />
        <div className="zen-iso-square4" />
        <div className="zen-iso-square5" />
      </div>
      <Typography as="span" className="sr-only">
        {label}
      </Typography>
    </div>
  );
}

/**
 * Semantic alias for IsometricLoader emphasizing the sliding blocks animation.
 */
export const IsometricSlidingBlocksLoader = IsometricLoader;
export type IsometricSlidingBlocksLoaderProps = IsometricLoaderProps;
