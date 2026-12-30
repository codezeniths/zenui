"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

import { cn } from "#lib/cn";

import { StepperProvider } from "../stepper";
import type { StepperProviderProps } from "../types";

export const GLOW_STEPPER_COLORS = [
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

export type GlowStepperColor = (typeof GLOW_STEPPER_COLORS)[number];

const GLOW_COLOR_TOKENS: Readonly<Record<GlowStepperColor, string>> = {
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

const TONE_VARIABLE_OVERRIDES: Readonly<
  Record<Exclude<GlowStepperColor, "primary">, Record<string, string>>
> = {
  secondary: {
    "--primary": "var(--secondary)",
    "--primary-foreground": "var(--secondary-foreground)",
    "--primary-emphasis": "var(--secondary-emphasis)",
    "--primary-muted": "var(--secondary-muted)",
    "--primary-subtle": "var(--secondary-subtle)",
    "--primary-ink": "var(--secondary-ink)",
    "--halo": "var(--secondary-ink)",
  },
  success: {
    "--primary": "var(--success)",
    "--primary-foreground": "var(--success-foreground)",
    "--primary-emphasis": "var(--success-emphasis)",
    "--primary-muted": "var(--success-muted)",
    "--primary-subtle": "var(--success-subtle)",
    "--primary-ink": "var(--success-ink)",
    "--halo": "var(--success)",
  },
  warning: {
    "--primary": "var(--warning)",
    "--primary-foreground": "var(--warning-foreground)",
    "--primary-emphasis": "var(--warning-emphasis)",
    "--primary-muted": "var(--warning-muted)",
    "--primary-subtle": "var(--warning-subtle)",
    "--primary-ink": "var(--warning-ink)",
    "--halo": "var(--warning)",
  },
  info: {
    "--primary": "var(--info)",
    "--primary-foreground": "var(--info-foreground)",
    "--primary-emphasis": "var(--info-emphasis)",
    "--primary-muted": "var(--info-muted)",
    "--primary-subtle": "var(--info-subtle)",
    "--primary-ink": "var(--info-ink)",
    "--halo": "var(--info)",
  },
  destructive: {
    "--primary": "var(--destructive)",
    "--primary-foreground": "var(--destructive-foreground)",
    "--primary-emphasis": "var(--destructive-emphasis)",
    "--primary-muted": "var(--destructive-muted)",
    "--primary-subtle": "var(--destructive-subtle)",
    "--primary-ink": "var(--destructive-ink)",
    "--halo": "var(--destructive)",
  },
  rose: {
    "--primary": "var(--rose)",
    "--primary-foreground": "var(--rose-foreground)",
    "--primary-emphasis": "var(--rose-emphasis)",
    "--primary-muted": "var(--rose-muted)",
    "--primary-subtle": "var(--rose-subtle)",
    "--primary-ink": "var(--rose-ink)",
    "--halo": "var(--rose)",
  },
  orange: {
    "--primary": "var(--orange)",
    "--primary-foreground": "var(--orange-foreground)",
    "--primary-emphasis": "var(--orange-emphasis)",
    "--primary-muted": "var(--orange-muted)",
    "--primary-subtle": "var(--orange-subtle)",
    "--primary-ink": "var(--orange-ink)",
    "--halo": "var(--orange)",
  },
  amber: {
    "--primary": "var(--amber)",
    "--primary-foreground": "var(--amber-foreground)",
    "--primary-emphasis": "var(--amber-emphasis)",
    "--primary-muted": "var(--amber-muted)",
    "--primary-subtle": "var(--amber-subtle)",
    "--primary-ink": "var(--amber-ink)",
    "--halo": "var(--amber)",
  },
  gold: {
    "--primary": "var(--gold)",
    "--primary-foreground": "var(--gold-foreground)",
    "--primary-emphasis": "var(--gold-emphasis)",
    "--primary-muted": "var(--gold-muted)",
    "--primary-subtle": "var(--gold-subtle)",
    "--primary-ink": "var(--gold-ink)",
    "--halo": "var(--gold)",
  },
  olive: {
    "--primary": "var(--olive)",
    "--primary-foreground": "var(--olive-foreground)",
    "--primary-emphasis": "var(--olive-emphasis)",
    "--primary-muted": "var(--olive-muted)",
    "--primary-subtle": "var(--olive-subtle)",
    "--primary-ink": "var(--olive-ink)",
    "--halo": "var(--olive)",
  },
  emerald: {
    "--primary": "var(--emerald)",
    "--primary-foreground": "var(--emerald-foreground)",
    "--primary-emphasis": "var(--emerald-emphasis)",
    "--primary-muted": "var(--emerald-muted)",
    "--primary-subtle": "var(--emerald-subtle)",
    "--primary-ink": "var(--emerald-ink)",
    "--halo": "var(--emerald)",
  },
  teal: {
    "--primary": "var(--teal)",
    "--primary-foreground": "var(--teal-foreground)",
    "--primary-emphasis": "var(--teal-emphasis)",
    "--primary-muted": "var(--teal-muted)",
    "--primary-subtle": "var(--teal-subtle)",
    "--primary-ink": "var(--teal-ink)",
    "--halo": "var(--teal)",
  },
  cyan: {
    "--primary": "var(--cyan)",
    "--primary-foreground": "var(--cyan-foreground)",
    "--primary-emphasis": "var(--cyan-emphasis)",
    "--primary-muted": "var(--cyan-muted)",
    "--primary-subtle": "var(--cyan-subtle)",
    "--primary-ink": "var(--cyan-ink)",
    "--halo": "var(--cyan)",
  },
  indigo: {
    "--primary": "var(--indigo)",
    "--primary-foreground": "var(--indigo-foreground)",
    "--primary-emphasis": "var(--indigo-emphasis)",
    "--primary-muted": "var(--indigo-muted)",
    "--primary-subtle": "var(--indigo-subtle)",
    "--primary-ink": "var(--indigo-ink)",
    "--halo": "var(--indigo)",
  },
  violet: {
    "--primary": "var(--violet)",
    "--primary-foreground": "var(--violet-foreground)",
    "--primary-emphasis": "var(--violet-emphasis)",
    "--primary-muted": "var(--violet-muted)",
    "--primary-subtle": "var(--violet-subtle)",
    "--primary-ink": "var(--violet-ink)",
    "--halo": "var(--violet)",
  },
  fuchsia: {
    "--primary": "var(--fuchsia)",
    "--primary-foreground": "var(--fuchsia-foreground)",
    "--primary-emphasis": "var(--fuchsia-emphasis)",
    "--primary-muted": "var(--fuchsia-muted)",
    "--primary-subtle": "var(--fuchsia-subtle)",
    "--primary-ink": "var(--fuchsia-ink)",
    "--halo": "var(--fuchsia)",
  },
};

export interface GlowStepperProps extends StepperProviderProps {
  /** Ref forwarded to the outer glow container element. */
  ref?: React.Ref<HTMLDivElement> | undefined;
  /**
   * Semantic or categorical color role applied to the ambient glow halo and
   * active step indicators.
   * @defaultValue "primary"
   */
  color?: GlowStepperColor | undefined;
  /**
   * Optional CSS color token override for the glow halo. Takes precedence over
   * `color` when provided.
   */
  glowColor?: string | undefined;
  /** Inline style overrides for the outer glow wrapper. */
  style?: React.CSSProperties | undefined;
}

/**
 * Drop-in ambient glow treatment wrapping `StepperProvider`. Supports all 17
 * semantic and categorical color roles, custom `glowColor` overrides, pointer-
 * transparent aura layers, and static rendering under `prefers-reduced-motion`.
 */
export function GlowStepper({
  ref,
  color = "primary",
  glowColor,
  className,
  style,
  steps,
  initialStep,
  orientation,
  variant,
  size,
  onStepClick,
  onStepChange,
  children,
}: GlowStepperProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const resolvedGlowColor =
    glowColor ?? GLOW_COLOR_TOKENS[color] ?? GLOW_COLOR_TOKENS.primary;

  const toneVars =
    !glowColor && color !== "primary"
      ? TONE_VARIABLE_OVERRIDES[color]
      : undefined;

  const mergedStyle = {
    ...toneVars,
    boxShadow: [
      `0 0 0 1px color-mix(in oklab, ${resolvedGlowColor} 30%, transparent)`,
      `0 0 24px -4px color-mix(in oklab, ${resolvedGlowColor} 26%, transparent)`,
    ].join(", "),
    ...style,
    "--glow-color": resolvedGlowColor,
    "--zen-glow-color": resolvedGlowColor,
  } as React.CSSProperties;

  return (
    <div
      ref={ref}
      data-slot="glow-stepper"
      data-effect="glow"
      data-color={color}
      data-reduced-motion={reduceMotion ? "true" : undefined}
      style={mergedStyle}
      className={cn(
        "relative overflow-hidden rounded-xl p-4",
        reduceMotion
          ? "transition-none"
          : "transition-[box-shadow,border-color] duration-300 ease-out",
        className,
      )}
    >
      <div
        aria-hidden="true"
        data-slot="glow-stepper-aura"
        className="z-base pointer-events-none absolute inset-0 rounded-xl"
        style={{
          boxShadow: `inset 0 0 32px -10px color-mix(in oklab, ${resolvedGlowColor} 20%, transparent)`,
        }}
      />
      <div
        aria-hidden="true"
        className={cn(
          "z-base pointer-events-none absolute -inset-x-10 -top-12 h-24 rounded-full blur-3xl",
          !reduceMotion && "animate-pulse",
        )}
        style={{
          backgroundColor: `color-mix(in oklab, ${resolvedGlowColor} 18%, transparent)`,
        }}
      />
      <StepperProvider
        steps={steps}
        initialStep={initialStep}
        orientation={orientation}
        variant={variant}
        size={size}
        onStepClick={onStepClick}
        onStepChange={onStepChange}
        className="z-raised relative"
      >
        {children}
      </StepperProvider>
    </div>
  );
}
