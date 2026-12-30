import type * as React from "react";

import { Button, type ButtonProps } from "../button";
import { BUTTON_ACTIVE_DISABLED_CLASSES } from "../button.variants";
import { ButtonSpinner } from "../button-elements";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

export const GRADIENT_BUTTON_PALETTES = [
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

export type GradientButtonPalette = (typeof GRADIENT_BUTTON_PALETTES)[number];

export interface GradientButtonProps extends ButtonProps {
  /**
   * Pre-tuned semantic or categorical gradient palette.
   * @defaultValue "primary"
   */
  palette?: GradientButtonPalette | undefined;
  /**
   * Optional leading icon node (alias for `leftIcon`).
   */
  icon?: React.ReactNode | undefined;
  /**
   * Custom border radius utility class.
   * @defaultValue "rounded-full"
   */
  borderRadius?: string | undefined;
  /**
   * Custom border gradient starting color.
   */
  gradientFrom?: string | undefined;
  /**
   * Custom border gradient ending color.
   */
  gradientTo?: string | undefined;
  /**
   * Custom inset glow color override.
   */
  glowColor?: string | undefined;
}

interface PaletteConfig {
  accentVar: string;
  companionVar: string;
  textClass: string;
  iconClass: string;
}

const PALETTE_CONFIG: Record<GradientButtonPalette, PaletteConfig> = {
  primary: {
    accentVar: "var(--primary)",
    companionVar: "var(--secondary)",
    textClass: "text-primary-ink",
    iconClass: "text-primary-ink",
  },
  secondary: {
    accentVar: "var(--secondary-ink)",
    companionVar: "var(--primary)",
    textClass: "text-secondary-ink",
    iconClass: "text-secondary-ink",
  },
  success: {
    accentVar: "var(--success)",
    companionVar: "var(--emerald)",
    textClass: "text-success-ink",
    iconClass: "text-success-ink",
  },
  warning: {
    accentVar: "var(--warning)",
    companionVar: "var(--amber)",
    textClass: "text-warning-ink",
    iconClass: "text-warning-ink",
  },
  info: {
    accentVar: "var(--info)",
    companionVar: "var(--cyan)",
    textClass: "text-info-ink",
    iconClass: "text-info-ink",
  },
  destructive: {
    accentVar: "var(--destructive)",
    companionVar: "var(--rose)",
    textClass: "text-destructive-ink",
    iconClass: "text-destructive-ink",
  },
  rose: {
    accentVar: "var(--rose)",
    companionVar: "var(--fuchsia)",
    textClass: "text-rose-ink",
    iconClass: "text-rose-ink",
  },
  orange: {
    accentVar: "var(--orange)",
    companionVar: "var(--amber)",
    textClass: "text-orange-ink",
    iconClass: "text-orange-ink",
  },
  amber: {
    accentVar: "var(--amber)",
    companionVar: "var(--gold)",
    textClass: "text-amber-ink",
    iconClass: "text-amber-ink",
  },
  gold: {
    accentVar: "var(--gold)",
    companionVar: "var(--amber)",
    textClass: "text-gold-ink",
    iconClass: "text-gold-ink",
  },
  olive: {
    accentVar: "var(--olive)",
    companionVar: "var(--emerald)",
    textClass: "text-olive-ink",
    iconClass: "text-olive-ink",
  },
  emerald: {
    accentVar: "var(--emerald)",
    companionVar: "var(--teal)",
    textClass: "text-emerald-ink",
    iconClass: "text-emerald-ink",
  },
  teal: {
    accentVar: "var(--teal)",
    companionVar: "var(--cyan)",
    textClass: "text-teal-ink",
    iconClass: "text-teal-ink",
  },
  cyan: {
    accentVar: "var(--cyan)",
    companionVar: "var(--indigo)",
    textClass: "text-cyan-ink",
    iconClass: "text-cyan-ink",
  },
  indigo: {
    accentVar: "var(--indigo)",
    companionVar: "var(--violet)",
    textClass: "text-indigo-ink",
    iconClass: "text-indigo-ink",
  },
  violet: {
    accentVar: "var(--violet)",
    companionVar: "var(--fuchsia)",
    textClass: "text-violet-ink",
    iconClass: "text-violet-ink",
  },
  fuchsia: {
    accentVar: "var(--fuchsia)",
    companionVar: "var(--rose)",
    textClass: "text-fuchsia-ink",
    iconClass: "text-fuchsia-ink",
  },
};

const SIZE_CLASSES: Record<string, string> = {
  xs: "h-7 px-2.5 text-xs gap-1",
  sm: "h-8 px-3.5 text-caption gap-1.5",
  md: "h-10 px-5 text-label gap-2",
  lg: "h-12 px-7 text-base gap-2.5",
  xl: "h-14 px-9 text-h6 font-semibold gap-3",
};

const SPINNER_SIZE_CLASSES: Record<string, string> = {
  xs: "size-3",
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
  xl: "size-5",
};

function makeLinear(direction: string, ...stops: Array<string>): string {
  return `linear-gradient(${direction}, ${stops.join(", ")})`;
}

/**
 * Multi-layered gradient button effect with concentric gradient borders,
 * inset glow, and subtle ambient surface wash across all 17 semantic and
 * categorical palette roles.
 */
export function GradientButton({
  children,
  className,
  palette = "primary",
  icon,
  leftIcon,
  rightIcon,
  size = "md",
  variant = "unstyled",
  radius,
  borderRadius = "rounded-full",
  gradientFrom,
  gradientTo,
  glowColor,
  isLoading = false,
  loadingText,
  spinner,
  disabled,
  asChild = false,
  type = "button",
  style,
  ...props
}: GradientButtonProps) {
  const cfg = PALETTE_CONFIG[palette];
  const effectiveIcon = icon ?? leftIcon;
  const resolvedSize = size ?? "md";
  const resolvedSizeClass = SIZE_CLASSES[resolvedSize] ?? SIZE_CLASSES.md;
  const resolvedSpinnerClass =
    SPINNER_SIZE_CLASSES[resolvedSize] ?? SPINNER_SIZE_CLASSES.md;
  const resolvedRadiusClass =
    radius && radius !== "default" ? "" : borderRadius;

  const borderGradient =
    gradientFrom && gradientTo
      ? makeLinear("to bottom", gradientFrom, gradientTo)
      : makeLinear(
          "to bottom",
          `color-mix(in oklab, ${cfg.accentVar} 60%, transparent)`,
          `color-mix(in oklab, ${cfg.accentVar} 28%, transparent)`,
          `color-mix(in oklab, ${cfg.companionVar} 48%, transparent)`,
        );

  const washGradient = makeLinear(
    "to bottom",
    `color-mix(in oklab, ${cfg.accentVar} 18%, transparent)`,
    "transparent",
    `color-mix(in oklab, ${cfg.companionVar} 12%, transparent)`,
  );

  const accentGradient = makeLinear(
    "to top right",
    `color-mix(in oklab, ${cfg.accentVar} 22%, transparent)`,
    "transparent",
    "transparent",
  );

  const insetGlow =
    glowColor ?? `color-mix(in oklab, ${cfg.accentVar} 22%, transparent)`;

  return (
    <Button
      type={type}
      variant={variant}
      size="unstyled"
      radius={radius}
      asChild={asChild}
      disabled={Boolean(disabled || isLoading)}
      aria-busy={isLoading ? "true" : undefined}
      data-loading={isLoading ? "true" : undefined}
      isLoading={asChild ? isLoading : false}
      data-effect="gradient"
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden p-px font-sans font-medium transition-all duration-300 select-none active:translate-y-px",
        !asChild &&
          isLoading &&
          cn(
            "cursor-wait opacity-75 disabled:cursor-wait disabled:opacity-75 aria-disabled:opacity-75",
            variant && BUTTON_ACTIVE_DISABLED_CLASSES[variant],
          ),
        asChild && resolvedSizeClass,
        asChild && cfg.textClass,
        asChild && "bg-inset font-semibold",
        resolvedRadiusClass,
        className,
      )}
      style={{
        backgroundImage: borderGradient,
        ...style,
      }}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <div
          className={cn(
            "bg-inset z-raised relative inline-flex w-full items-center justify-center transition-colors duration-300",
            resolvedRadiusClass,
            resolvedSizeClass,
          )}
          style={{
            borderRadius: "inherit",
            boxShadow: `inset 0 0 12px ${insetGlow}`,
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              borderRadius: "inherit",
              backgroundImage: washGradient,
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-300 group-hover:opacity-75"
            style={{
              borderRadius: "inherit",
              backgroundImage: accentGradient,
            }}
          />

          <div
            className={cn(
              "z-raised relative inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap",
              cfg.textClass,
            )}
          >
            {isLoading ? (
              <>
                {spinner ?? (
                  <ButtonSpinner
                    className={cn(
                      "shrink-0",
                      resolvedSpinnerClass,
                      cfg.iconClass,
                    )}
                  />
                )}
                {loadingText ? (
                  <Typography as="span" color="inherit">
                    {loadingText}
                  </Typography>
                ) : (
                  children
                )}
              </>
            ) : (
              <>
                {effectiveIcon ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-flex shrink-0 items-center justify-center",
                      cfg.iconClass,
                    )}
                  >
                    {effectiveIcon}
                  </span>
                ) : null}
                {children}
                {rightIcon ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-flex shrink-0 items-center justify-center",
                      cfg.iconClass,
                    )}
                  >
                    {rightIcon}
                  </span>
                ) : null}
              </>
            )}
          </div>
        </div>
      )}
    </Button>
  );
}
