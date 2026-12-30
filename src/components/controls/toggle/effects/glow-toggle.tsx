"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

import { cn } from "#lib/cn";

import { Toggle } from "../toggle";
import type { ToggleProps } from "../types";

export const GLOW_TOGGLE_COLORS = [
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

export type GlowToggleColor = (typeof GLOW_TOGGLE_COLORS)[number];

const GLOW_COLOR_TOKENS: Record<GlowToggleColor, string> = {
  primary: "var(--primary)",
  secondary: "var(--secondary-ink)",
  success: "var(--success)",
  warning: "var(--warning)",
  info: "var(--info)",
  destructive: "var(--destructive)",
  rose: "var(--rose)",
  orange: "var(--orange)",
  amber: "var(--amber)",
  gold: "var(--gold)",
  olive: "var(--olive)",
  emerald: "var(--emerald)",
  teal: "var(--teal)",
  cyan: "var(--cyan)",
  indigo: "var(--indigo)",
  violet: "var(--violet)",
  fuchsia: "var(--fuchsia)",
};

export const GLOW_TOGGLE_INTENSITIES = ["subtle", "normal", "strong"] as const;

export type GlowToggleIntensity = (typeof GLOW_TOGGLE_INTENSITIES)[number];

const GLOW_INTENSITY_SHADOWS: Record<
  GlowToggleIntensity,
  (color: string) => string
> = {
  subtle: (color) =>
    [
      `0 0 0 1px color-mix(in oklab, ${color} 32%, transparent)`,
      `0 0 10px 0px color-mix(in oklab, ${color} 26%, transparent)`,
      `0 0 18px 2px color-mix(in oklab, ${color} 14%, transparent)`,
    ].join(", "),
  normal: (color) =>
    [
      `0 0 0 1px color-mix(in oklab, ${color} 45%, transparent)`,
      `0 0 14px 1px color-mix(in oklab, ${color} 42%, transparent)`,
      `0 0 28px 4px color-mix(in oklab, ${color} 22%, transparent)`,
    ].join(", "),
  strong: (color) =>
    [
      `0 0 0 1px color-mix(in oklab, ${color} 60%, transparent)`,
      `0 0 20px 2px color-mix(in oklab, ${color} 56%, transparent)`,
      `0 0 38px 6px color-mix(in oklab, ${color} 32%, transparent)`,
    ].join(", "),
};

export interface GlowToggleProps extends Omit<ToggleProps, "color"> {
  /**
   * Semantic or categorical color role for the active ambient glow halo.
   * @defaultValue "primary"
   */
  color?: GlowToggleColor | undefined;
  /**
   * Ambient glow halo intensity while pressed.
   * @defaultValue "normal"
   */
  glowIntensity?: GlowToggleIntensity | undefined;
  /**
   * Optional CSS color token override for the ambient glow halo.
   * Takes precedence over `color` when provided.
   */
  glowColor?: string | undefined;
}

/**
 * Drop-in ambient glow treatment for `Toggle`. Renders the base `Toggle`
 * directly with a soft, pointer-transparent luminous halo while pressed,
 * preserving `ref`, `asChild` single-child composition, all 17 color roles,
 * configurable glow intensity, and static reduced-motion behavior.
 */
export function GlowToggle({
  ref,
  color = "primary",
  glowIntensity = "normal",
  glowColor,
  pressed: controlledPressed,
  defaultPressed = false,
  onPressedChange,
  disabled,
  asChild = false,
  className,
  children,
  style,
  variant = "outline",
  size = "default",
  shape = "default",
  ...props
}: GlowToggleProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const isControlled = controlledPressed !== undefined;
  const [uncontrolledPressed, setUncontrolledPressed] =
    React.useState(defaultPressed);
  const isPressed = isControlled ? controlledPressed : uncontrolledPressed;
  const isGlowActive = Boolean(isPressed && !disabled);

  const handlePressedChange = (next: boolean) => {
    if (!isControlled) {
      setUncontrolledPressed(next);
    }
    onPressedChange?.(next);
  };

  const resolvedGlowColor =
    glowColor ?? GLOW_COLOR_TOKENS[color] ?? GLOW_COLOR_TOKENS.primary;

  const activeShadow = isGlowActive
    ? GLOW_INTENSITY_SHADOWS[glowIntensity](resolvedGlowColor)
    : undefined;

  const mergedStyle: React.CSSProperties = {
    ...(activeShadow ? { boxShadow: activeShadow } : null),
    ...style,
    ...({ "--zen-glow-color": resolvedGlowColor } as React.CSSProperties),
  };

  return (
    <Toggle
      ref={ref}
      data-effect="glow"
      data-color={color}
      data-glow-intensity={glowIntensity}
      data-glow-active={isGlowActive ? "true" : undefined}
      pressed={isPressed}
      onPressedChange={handlePressedChange}
      variant={variant}
      size={size}
      shape={shape}
      disabled={disabled}
      asChild={asChild}
      className={cn(
        "relative",
        reduceMotion
          ? "transition-none"
          : "transition-[color,background-color,border-color,box-shadow] duration-200 ease-out motion-reduce:transition-none",
        className,
      )}
      style={mergedStyle}
      {...props}
    >
      {children}
    </Toggle>
  );
}
