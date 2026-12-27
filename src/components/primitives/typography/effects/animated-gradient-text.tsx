import type * as React from "react";

import {
  type TextTag,
  Typography,
  type TypographyOwnProps,
  type TypographyProps,
} from "../typography";
import { cn } from "#lib/cn";

export const ANIMATED_GRADIENT_TEXT_PRESETS = [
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

export type AnimatedGradientTextPreset =
  (typeof ANIMATED_GRADIENT_TEXT_PRESETS)[number];

const PRESET_STOPS: Record<
  AnimatedGradientTextPreset,
  readonly [from: string, to: string]
> = {
  primary: ["var(--primary)", "var(--secondary-ink)"],
  secondary: ["var(--secondary-ink)", "var(--primary)"],
  success: ["var(--success)", "var(--emerald)"],
  warning: ["var(--warning)", "var(--amber)"],
  info: ["var(--info)", "var(--cyan)"],
  destructive: ["var(--destructive)", "var(--rose)"],
  rose: ["var(--rose)", "var(--fuchsia)"],
  orange: ["var(--orange)", "var(--amber)"],
  amber: ["var(--amber)", "var(--gold)"],
  gold: ["var(--gold)", "var(--amber)"],
  olive: ["var(--olive)", "var(--emerald)"],
  emerald: ["var(--emerald)", "var(--teal)"],
  teal: ["var(--teal)", "var(--cyan)"],
  cyan: ["var(--cyan)", "var(--indigo)"],
  indigo: ["var(--indigo)", "var(--violet)"],
  violet: ["var(--violet)", "var(--fuchsia)"],
  fuchsia: ["var(--fuchsia)", "var(--rose)"],
};

function makeLinear(direction: string, ...stops: Array<string>): string {
  return `linear-gradient(${direction}, ${stops.join(", ")})`;
}

export type AnimatedGradientTextProps<T extends TextTag = "span"> =
  TypographyOwnProps &
    Omit<React.ComponentProps<T>, keyof TypographyOwnProps | "color"> & {
      /**
       * Semantic or categorical gradient preset across all 17 palette roles.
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
  const [presetFrom, presetTo] = PRESET_STOPS[preset];
  const from = colorFrom ?? presetFrom;
  const to = colorTo ?? presetTo;
  const safeSpeed = Math.max(0.1, speed);
  const bgSize = `${Math.max(150, safeSpeed * 300)}%`;

  const gradientStyle = {
    "--bg-size": bgSize,
    "--color-from": from,
    "--color-to": to,
    "--gradient-duration": `${8 / safeSpeed}s`,
    backgroundImage: makeLinear("to right", from, to, from),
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
