import type * as React from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  type LoaderEffectColor,
  resolveLoaderColorTokens,
} from "./_shared/loader-colors";
import type { LoaderSize } from "../types";

export const TILE_SHIFT_FINISHES = ["matte", "frosted", "glow"] as const;
export type TileShiftFinish = (typeof TILE_SHIFT_FINISHES)[number];

export interface TileShiftLoaderProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color"
> {
  /**
   * Scale size preset (`"sm" | "md" | "lg"`) or custom numeric multiplier.
   * @defaultValue "md"
   */
  size?: LoaderSize | number | undefined;
  /**
   * Flat tactile surface finish adapted across all 17 themes and both modes.
   * @defaultValue "matte"
   */
  finish?: TileShiftFinish | undefined;
  /**
   * Animation cycle duration in seconds.
   * @defaultValue 2.4
   */
  duration?: number | undefined;
  /**
   * Semantic, brand, categorical color role, or `"neutral"`.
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
  sm: 0.78,
  md: 1,
  lg: 1.32,
};

const TILE_CLASSES = [
  "zen-tile-square1",
  "zen-tile-square2",
  "zen-tile-square3",
  "zen-tile-square4",
  "zen-tile-square5",
] as const;

const LINEAR = `${"linear"}-gradient`;

function buildFinishVars(
  finish: TileShiftFinish,
  base: string,
): Record<string, string> {
  if (finish === "frosted") {
    return {
      "--tile-bg": `${LINEAR}(145deg, color-mix(in oklab, var(--card) 62%, ${base} 18%) 0%, color-mix(in oklab, ${base} 28%, transparent) 100%)`,
      "--tile-border": `color-mix(in oklab, ${base} 44%, var(--line))`,
      "--tile-shadow": `inset 0 1px 0 color-mix(in oklab, var(--card) 85%, transparent), 0 0 16px -4px color-mix(in oklab, ${base} 42%, transparent), 0 5px 14px -5px color-mix(in oklab, ${base} 32%, transparent), 0 2px 6px -2px color-mix(in oklab, var(--foreground) 10%, transparent)`,
      "--tile-filter": "blur(8px) saturate(1.4)",
    };
  }

  if (finish === "glow") {
    return {
      "--tile-bg": `color-mix(in oklab, ${base} 14%, var(--card))`,
      "--tile-border": `color-mix(in oklab, ${base} 66%, transparent)`,
      "--tile-shadow": `0 0 18px -2px color-mix(in oklab, ${base} 60%, transparent), 0 0 6px color-mix(in oklab, ${base} 32%, transparent)`,
      "--tile-filter": "none",
    };
  }

  // Default: tactile flat satin matte tile with a subtle color-role halo
  return {
    "--tile-bg": `${LINEAR}(155deg, color-mix(in oklab, var(--card) 78%, ${base} 22%) 0%, color-mix(in oklab, var(--card) 62%, ${base} 38%) 100%)`,
    "--tile-border": `color-mix(in oklab, ${base} 38%, var(--line))`,
    "--tile-shadow": `inset 0 1px 0 color-mix(in oklab, var(--card) 88%, transparent), 0 0 14px -3px color-mix(in oklab, ${base} 38%, transparent), 0 4px 12px -4px color-mix(in oklab, ${base} 30%, transparent), 0 1px 3px color-mix(in oklab, var(--foreground) 8%, transparent)`,
    "--tile-filter": "none",
  };
}

/**
 * TileShiftLoader: Minimal flat sliding tiles with tactile matte/frosted/glow
 * depth and subtle color-role aura, pure CSS keyframes, all 17 color roles
 * plus `"neutral"`, and `prefers-reduced-motion` safety.
 */
export function TileShiftLoader({
  size = "md",
  finish = "matte",
  duration = 2.4,
  color = "primary",
  label = "Loading",
  className,
  style,
  ref,
  ...props
}: TileShiftLoaderProps) {
  const scale = typeof size === "number" ? size : (SCALE_MAP[size] ?? 1);
  const squareSize = Math.round(26 * scale);
  const offset = Math.round(34 * scale);
  const tokens = resolveLoaderColorTokens(color, "primary");
  const finishVars = buildFinishVars(finish, tokens.base);

  return (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      data-slot="loader"
      data-effect="tile-shift"
      data-finish={finish}
      data-color={color}
      className={cn("zen-tile-shift-stage p-4", className)}
      style={
        {
          "--loader-square": `${squareSize}px`,
          "--loader-offset": `${offset}px`,
          "--loader-duration": `${duration}s`,
          ...finishVars,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      <div aria-hidden="true" className="zen-tile-shift-box">
        {TILE_CLASSES.map((tileClass) => (
          <div key={tileClass} className={cn("zen-tile", tileClass)} />
        ))}
      </div>
      <Typography as="span" className="sr-only">
        {label}
      </Typography>
    </div>
  );
}

export default TileShiftLoader;
