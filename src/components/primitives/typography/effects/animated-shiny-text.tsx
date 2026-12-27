import type * as React from "react";

import {
  type TextTag,
  Typography,
  type TypographyOwnProps,
  type TypographyProps,
} from "../typography";
import { cn } from "#lib/cn";

function makeLinear(direction: string, ...stops: Array<string>): string {
  return `linear-gradient(${direction}, ${stops.join(", ")})`;
}

export type AnimatedShinyTextProps<T extends TextTag = "span"> =
  TypographyOwnProps &
    Omit<React.ComponentProps<T>, keyof TypographyOwnProps | "color"> & {
      /**
       * Width of the travelling shimmer highlight in pixels.
       * @defaultValue 100
       */
      shimmerWidth?: number | undefined;
      /**
       * Shimmer highlight color token.
       * @defaultValue "var(--foreground-emphasis)"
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
 * Drop-in typography effect sweeping a CSS-keyframe specular sheen across muted text.
 * Honors `prefers-reduced-motion` via `typography.css`.
 */
export function AnimatedShinyText<T extends TextTag = "span">({
  children,
  className,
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
  const resolvedShine =
    shineColor ?? shimmerColor ?? "var(--foreground-emphasis)";
  const safeDuration = Math.max(0.5, duration);

  const shimmerStyle = {
    "--shiny-width": `${shimmerWidth}px`,
    "--shiny-duration": `${safeDuration}s`,
    "--shiny-color": resolvedShine,
    backgroundImage: makeLinear(
      "to right",
      "transparent",
      `color-mix(in oklab, ${resolvedShine} 88%, transparent) 50%`,
      "transparent",
    ),
    backgroundRepeat: "no-repeat",
    backgroundSize: `${shimmerWidth}px 100%`,
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    ...style,
  } as React.CSSProperties;

  const sharedClassName = cn(
    "zen-animate-shiny-text inline-block bg-clip-text bg-no-repeat text-foreground-muted",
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
