import type * as React from "react";

import {
  type TextTag,
  Typography,
  type TypographyOwnProps,
  type TypographyProps,
} from "../typography";
import { cn } from "#lib/cn";

export const ANIMATED_GRADIENT_TEXT_ROLE_PRESETS = [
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

export const ANIMATED_GRADIENT_TEXT_NAV_PRESETS = [
  "twilight",
  "horizon",
  "breeze",
  "vernal",
  "orchard",
  "ember",
  "prism",
  "spectrum",
] as const;

export const ANIMATED_GRADIENT_TEXT_PRESETS = [
  ...ANIMATED_GRADIENT_TEXT_ROLE_PRESETS,
  ...ANIMATED_GRADIENT_TEXT_NAV_PRESETS,
] as const;

export type AnimatedGradientTextPreset =
  (typeof ANIMATED_GRADIENT_TEXT_PRESETS)[number];

const PRESET_STOPS: Record<AnimatedGradientTextPreset, readonly string[]> = {
  primary: ["var(--primary)", "var(--foreground-subtle)"],
  secondary: ["var(--foreground-muted)", "var(--foreground-emphasis)"],
  success: ["var(--success)", "var(--cyan)"],
  warning: ["var(--warning)", "var(--orange)", "var(--rose)"],
  info: ["var(--info)", "var(--violet)"],
  destructive: ["var(--destructive)", "var(--amber)"],
  rose: ["var(--rose)", "var(--amber)"],
  orange: ["var(--orange)", "var(--rose)"],
  amber: ["var(--amber)", "var(--destructive)"],
  gold: ["var(--gold)", "var(--orange)"],
  olive: ["var(--olive)", "var(--cyan)"],
  emerald: ["var(--emerald)", "var(--info)"],
  teal: ["var(--teal)", "var(--indigo)"],
  cyan: ["var(--cyan)", "var(--violet)"],
  indigo: ["var(--indigo)", "var(--cyan)"],
  violet: ["var(--violet)", "var(--fuchsia)"],
  fuchsia: ["var(--fuchsia)", "var(--amber)"],
  twilight: ["var(--primary)", "var(--violet)", "var(--info)"],
  horizon: ["var(--primary)", "var(--info)", "var(--cyan)"],
  breeze: ["var(--info)", "var(--cyan)", "var(--teal)"],
  vernal: ["var(--emerald)", "var(--teal)", "var(--cyan)"],
  orchard: ["var(--gold)", "var(--olive)", "var(--emerald)"],
  ember: ["var(--amber)", "var(--orange)", "var(--rose)"],
  prism: ["var(--indigo)", "var(--violet)", "var(--fuchsia)"],
  spectrum: ["var(--info)", "var(--violet)", "var(--fuchsia)", "var(--rose)"],
};

function makeLinear(direction: string, ...stops: Array<string>): string {
  return `linear-gradient(${direction}, ${stops.join(", ")})`;
}

export type AnimatedGradientTextProps<T extends TextTag = "span"> =
  TypographyOwnProps &
    Omit<React.ComponentProps<T>, keyof TypographyOwnProps | "color"> & {
      /**
       * Semantic, categorical, or navigation-progress gradient preset.
       * @defaultValue "primary"
       */
      preset?: AnimatedGradientTextPreset | undefined;
      /**
       * Speed multiplier for the gradient sweep animation.
       * @defaultValue 1
       */
      speed?: number | undefined;
      /**
       * Starting and ending gradient color override.
       */
      colorFrom?: string | undefined;
      /**
       * Center gradient color override.
       */
      colorTo?: string | undefined;
    };

/**
 * Drop-in typography effect clipping a CSS-keyframe sweeping semantic gradient across text.
 * Honors `prefers-reduced-motion` via `typography.css`.
 */
export function AnimatedGradientText<T extends TextTag = "span">({
  children,
  className,
  preset = "primary",
  speed = 1,
  colorFrom,
  colorTo,
  variant = "paragraph",
  as,
  asChild = false,
  family,
  style,
  ...props
}: AnimatedGradientTextProps<T>) {
  const stops = PRESET_STOPS[preset];
  const hasOverride = colorFrom !== undefined || colorTo !== undefined;
  const from = colorFrom ?? stops[0] ?? "var(--primary)";
  const to = colorTo ?? stops[stops.length - 1] ?? "var(--foreground-subtle)";
  const backgroundImage = hasOverride
    ? makeLinear("to right", from, to, from)
    : makeLinear("to right", ...stops, stops[0] ?? "var(--primary)");
  const safeSpeed = Math.max(0.1, speed);
  const bgSize = `${Math.max(150, safeSpeed * 300)}%`;

  const gradientStyle = {
    "--bg-size": bgSize,
    "--color-from": from,
    "--color-to": to,
    "--gradient-duration": `${8 / safeSpeed}s`,
    color: "transparent",
    backgroundImage,
    backgroundSize: `${bgSize} 100%`,
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    ...style,
  } as React.CSSProperties;

  const sharedClassName = cn(
    "zen-animate-gradient inline-block bg-clip-text text-transparent",
    className,
  );

  const resolvedTag = (as ?? "span") as T;

  return (
    <Typography<T>
      {...(asChild ? { asChild: true } : { as: resolvedTag })}
      variant={variant}
      family={family}
      color="inherit"
      data-effect="animated-gradient-text"
      style={gradientStyle}
      className={sharedClassName}
      {...(props as TypographyProps<T>)}
    >
      {children}
    </Typography>
  );
}
