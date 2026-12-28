import type * as React from "react";

import {
  type TextTag,
  Typography,
  type TypographyOwnProps,
  type TypographyProps,
} from "../typography";
import { cn } from "#lib/cn";

export const ANIMATED_SHINY_TEXT_PRESETS = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
  "rose",
  "orange",
  "amber",
  "gold",
  "olive",
  "emerald",
  "teal",
  "cyan",
  "indigo",
  "violet",
  "fuchsia",
] as const;

export type AnimatedShinyTextPreset =
  (typeof ANIMATED_SHINY_TEXT_PRESETS)[number];

function makeLinear(direction: string, ...stops: Array<string>): string {
  return `linear-gradient(${direction}, ${stops.join(", ")})`;
}

const SHINY_GLINT_BASE = "light-dark(var(--card), var(--foreground-emphasis))";

function resolveShinyColors(
  preset: AnimatedShinyTextPreset | undefined,
  customShine: string | undefined,
): { base: string; glint: string; shinyColor: string } {
  if (preset === undefined && customShine !== undefined) {
    return {
      base: `color-mix(in oklab, ${customShine} 62%, var(--foreground-subtle))`,
      glint: `color-mix(in oklab, ${customShine} 30%, ${SHINY_GLINT_BASE})`,
      shinyColor: customShine,
    };
  }

  const effectivePreset = preset ?? "primary";

  if (effectivePreset === "primary") {
    const base =
      "color-mix(in oklab, var(--primary) 34%, var(--foreground-subtle))";
    const glint =
      customShine !== undefined
        ? `color-mix(in oklab, ${customShine} 18%, ${SHINY_GLINT_BASE})`
        : `color-mix(in oklab, var(--primary) 12%, ${SHINY_GLINT_BASE})`;
    return { base, glint, shinyColor: customShine ?? glint };
  }

  if (effectivePreset === "secondary") {
    const base = "var(--foreground-subtle)";
    const glint =
      customShine !== undefined
        ? `color-mix(in oklab, ${customShine} 18%, ${SHINY_GLINT_BASE})`
        : SHINY_GLINT_BASE;
    return { base, glint, shinyColor: customShine ?? glint };
  }

  const base = `var(--${effectivePreset}-ink)`;
  const glint =
    customShine !== undefined
      ? `color-mix(in oklab, ${customShine} 18%, ${SHINY_GLINT_BASE})`
      : `color-mix(in oklab, var(--${effectivePreset}) 15%, ${SHINY_GLINT_BASE})`;
  return { base, glint, shinyColor: customShine ?? glint };
}

export type AnimatedShinyTextProps<T extends TextTag = "span"> =
  TypographyOwnProps &
    Omit<React.ComponentProps<T>, keyof TypographyOwnProps | "color"> & {
      /**
       * Semantic or categorical color role preset across all 17 palette roles.
       */
      preset?: AnimatedShinyTextPreset | undefined;
      /**
       * Width hint controlling how tight or wide the travelling glint band appears.
       * @defaultValue 100
       */
      shimmerWidth?: number | undefined;
      /**
       * Shimmer highlight color token override.
       */
      shineColor?: string | undefined;
      /**
       * Deprecated alias for `shineColor`.
       */
      shimmerColor?: string | undefined;
      /**
       * Duration of one shimmer cycle in seconds.
       * @defaultValue 8
       */
      duration?: number | undefined;
    };

/**
 * Drop-in typography effect sweeping a CSS-keyframe specular sheen across clipped text.
 * Honors `prefers-reduced-motion` via `typography.css`.
 */
export function AnimatedShinyText<T extends TextTag = "span">({
  children,
  className,
  preset,
  shimmerWidth = 100,
  shineColor,
  shimmerColor,
  duration = 8,
  variant = "paragraph",
  as,
  asChild = false,
  family,
  style,
  ...props
}: AnimatedShinyTextProps<T>) {
  const customShine = shineColor ?? shimmerColor;
  const { base, glint, shinyColor } = resolveShinyColors(preset, customShine);
  const safeDuration = Math.max(0.5, duration);
  const shinySize = `${Math.round(Math.min(380, Math.max(265, 360 - shimmerWidth * 0.6)))}%`;

  const shimmerStyle = {
    "--shiny-width": `${shimmerWidth}px`,
    "--shiny-size": shinySize,
    "--shiny-duration": `${safeDuration}s`,
    "--shiny-color": shinyColor,
    "--shiny-base": base,
    "--shiny-glint": glint,
    color: "transparent",
    WebkitTextFillColor: "transparent",
    backgroundImage: makeLinear(
      "110deg",
      "var(--shiny-base) 0%",
      "var(--shiny-base) 42%",
      "var(--shiny-glint) 50%",
      "var(--shiny-base) 58%",
      "var(--shiny-base) 100%",
    ),
    backgroundRepeat: "no-repeat",
    backgroundSize: `${shinySize} 100%`,
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    ...style,
  } as React.CSSProperties;

  const sharedClassName = cn(
    "zen-animate-shiny-text inline-block bg-clip-text bg-no-repeat text-transparent",
    className,
  );

  const resolvedTag = (as ?? "span") as T;

  return (
    <Typography<T>
      {...(asChild ? { asChild: true } : { as: resolvedTag })}
      variant={variant}
      family={family}
      color="inherit"
      data-effect="animated-shiny-text"
      style={shimmerStyle}
      className={sharedClassName}
      {...(props as TypographyProps<T>)}
    >
      {children}
    </Typography>
  );
}
