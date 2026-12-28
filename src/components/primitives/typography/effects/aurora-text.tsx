import type * as React from "react";

import {
  type TextTag,
  Typography,
  type TypographyOwnProps,
  type TypographyProps,
} from "../typography";
import { cn } from "#lib/cn";

export const AURORA_TEXT_ROLE_PRESETS = [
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

export const AURORA_TEXT_NAV_PRESETS = [
  "twilight",
  "horizon",
  "breeze",
  "vernal",
  "orchard",
  "ember",
  "prism",
  "spectrum",
] as const;

export const AURORA_TEXT_PRESETS = [
  ...AURORA_TEXT_ROLE_PRESETS,
  ...AURORA_TEXT_NAV_PRESETS,
] as const;

export type AuroraTextPreset = (typeof AURORA_TEXT_PRESETS)[number];

const PRESET_COLORS: Record<AuroraTextPreset, readonly string[]> = {
  primary: ["var(--primary)", "var(--info)", "var(--violet)", "var(--fuchsia)"],
  secondary: [
    "var(--foreground-subtle)",
    "var(--cyan)",
    "var(--indigo)",
    "var(--primary)",
  ],
  success: ["var(--success)", "var(--emerald)", "var(--teal)", "var(--olive)"],
  warning: ["var(--warning)", "var(--amber)", "var(--gold)", "var(--orange)"],
  info: ["var(--info)", "var(--cyan)", "var(--teal)", "var(--indigo)"],
  destructive: [
    "var(--destructive)",
    "var(--rose)",
    "var(--orange)",
    "var(--fuchsia)",
  ],
  rose: ["var(--rose)", "var(--fuchsia)", "var(--orange)", "var(--violet)"],
  orange: ["var(--orange)", "var(--amber)", "var(--rose)", "var(--gold)"],
  amber: ["var(--amber)", "var(--gold)", "var(--orange)", "var(--warning)"],
  gold: ["var(--gold)", "var(--amber)", "var(--olive)", "var(--orange)"],
  olive: ["var(--olive)", "var(--emerald)", "var(--gold)", "var(--teal)"],
  emerald: ["var(--emerald)", "var(--teal)", "var(--success)", "var(--cyan)"],
  teal: ["var(--teal)", "var(--cyan)", "var(--emerald)", "var(--info)"],
  cyan: ["var(--cyan)", "var(--info)", "var(--teal)", "var(--indigo)"],
  indigo: ["var(--indigo)", "var(--violet)", "var(--info)", "var(--cyan)"],
  violet: ["var(--violet)", "var(--fuchsia)", "var(--indigo)", "var(--rose)"],
  fuchsia: ["var(--fuchsia)", "var(--rose)", "var(--violet)", "var(--indigo)"],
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

export type AuroraTextProps<T extends TextTag = "span"> = TypographyOwnProps &
  Omit<React.ComponentProps<T>, keyof TypographyOwnProps | "color"> & {
    /**
     * Semantic, categorical, or navigation-progress aurora palette preset.
     * @defaultValue "primary"
     */
    preset?: AuroraTextPreset | undefined;
    /**
     * Custom array of color stops for the aurora gradient.
     */
    colors?: readonly string[] | undefined;
    /**
     * Animation speed multiplier.
     * @defaultValue 1
     */
    speed?: number | undefined;
  };

/**
 * Drop-in typography effect rendering a CSS-keyframe multi-stop aurora gradient clip
 * while keeping an accessible screen-reader text copy. Honors `prefers-reduced-motion`.
 */
export function AuroraText<T extends TextTag = "span">({
  children,
  className,
  preset = "primary",
  colors,
  speed = 1,
  variant = "paragraph",
  as,
  asChild = false,
  family,
  style,
  ...props
}: AuroraTextProps<T>) {
  const resolvedColors =
    colors && colors.length > 0 ? colors : PRESET_COLORS[preset];
  const firstColor = resolvedColors[0] ?? "var(--primary)";
  const safeSpeed = Math.max(0.1, speed);
  const duration = `${10 / safeSpeed}s`;

  const gradientStyle = {
    "--aurora-duration": duration,
    color: "transparent",
    backgroundImage: makeLinear("135deg", ...resolvedColors, firstColor),
    backgroundSize: "200% auto",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    animationDuration: duration,
    ...style,
  } as React.CSSProperties;

  const resolvedTag = (as ?? "span") as T;

  if (asChild) {
    return (
      <Typography<T>
        asChild
        variant={variant}
        family={family}
        color="inherit"
        data-effect="aurora-text"
        style={gradientStyle}
        className={cn(
          "zen-animate-aurora relative inline-block bg-clip-text text-transparent",
          className,
        )}
        {...(props as TypographyProps<T>)}
      >
        {children}
      </Typography>
    );
  }

  return (
    <Typography<T>
      as={resolvedTag}
      variant={variant}
      family={family}
      color="inherit"
      data-effect="aurora-text"
      className={cn("relative inline-block", className)}
      {...(props as TypographyProps<T>)}
    >
      <Typography<"span"> as="span" className="sr-only">
        {children}
      </Typography>
      <Typography<"span">
        as="span"
        aria-hidden="true"
        className="zen-animate-aurora relative inline-block bg-clip-text text-transparent"
        style={gradientStyle}
      >
        {children}
      </Typography>
    </Typography>
  );
}
