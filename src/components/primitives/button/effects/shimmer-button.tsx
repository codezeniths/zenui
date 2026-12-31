import type * as React from "react";

import { Button, type ButtonProps } from "../button";
import { BUTTON_ACTIVE_DISABLED_CLASSES } from "../button.variants";
import { ButtonSpinner } from "../button-elements";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

export const SHIMMER_BUTTON_COLORS = [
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

export type ShimmerButtonColor = (typeof SHIMMER_BUTTON_COLORS)[number];
export type ButtonEffectColor = ShimmerButtonColor;

export interface ShimmerButtonProps extends ButtonProps {
  /**
   * Optional semantic or categorical color role for the conic beam and inset
   * highlight. Explicit `shimmerColor` and `highlightColor` take precedence.
   */
  tone?: ButtonEffectColor | undefined;
  /**
   * Orbit direction of the traveling conic light beam.
   * @defaultValue "forward"
   */
  direction?: "forward" | "reverse" | undefined;
  /**
   * Color of the traveling conic light beam.
   * @defaultValue "var(--primary)"
   */
  shimmerColor?: string | undefined;
  /**
   * Border cut width / shimmer band thickness.
   * @defaultValue "0.05em"
   */
  shimmerSize?: string | undefined;
  /**
   * Angular spread of the conic beam.
   * @defaultValue "90deg"
   */
  spread?: string | undefined;
  /**
   * CSS border radius value of the button perimeter.
   * @defaultValue "9999px"
   */
  borderRadius?: string | undefined;
  /**
   * Travel duration per shimmer cycle.
   * @defaultValue "3s"
   */
  shimmerDuration?: string | undefined;
  /**
   * Background color of the button interior mask.
   * @defaultValue "var(--card)"
   */
  background?: string | undefined;
  /**
   * Inset highlight color.
   * @defaultValue "color-mix(in oklab, var(--primary) 18%, transparent)"
   */
  highlightColor?: string | undefined;
  /**
   * Text color override.
   * @defaultValue "var(--foreground-emphasis)"
   */
  textColor?: string | undefined;
}

const TONE_TOKENS: Record<ButtonEffectColor, string> = {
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

const SIZE_CLASSES: Record<string, string> = {
  xs: "h-7 px-3 text-xs gap-1",
  sm: "h-8 px-4 text-caption gap-1.5",
  md: "h-10 px-6 text-label gap-2",
  lg: "h-12 px-8 text-base gap-2.5",
  xl: "h-14 px-10 text-h6 font-semibold gap-3",
};

const SPINNER_SIZE_CLASSES: Record<string, string> = {
  xs: "size-3",
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
  xl: "size-5",
};

function makeConicBeam(color: string, spread: string): string {
  return `conic-gradient(from calc(270deg - (${spread} * 0.5)), transparent 0, ${color} ${spread}, transparent ${spread})`;
}

/**
 * Button effect wrapped with an orbiting conic light beam and inset highlight
 * driven by semantic tokens and CSS keyframes with reduced-motion fallback.
 */
export function ShimmerButton({
  children,
  className,
  tone,
  direction = "forward",
  shimmerColor,
  shimmerSize = "0.05em",
  spread = "90deg",
  borderRadius = "9999px",
  shimmerDuration = "3s",
  background = "var(--card)",
  highlightColor,
  size = "md",
  variant = "unstyled",
  radius,
  textColor = "var(--foreground-emphasis)",
  isLoading = false,
  loadingText,
  leftIcon,
  rightIcon,
  spinner,
  disabled,
  asChild = false,
  type = "button",
  style,
  ...props
}: ShimmerButtonProps) {
  const toneToken = tone ? TONE_TOKENS[tone] : "var(--primary)";
  const resolvedShimmerColor = shimmerColor ?? toneToken;
  const resolvedHighlightColor =
    highlightColor ?? `color-mix(in oklab, ${toneToken} 18%, transparent)`;
  const resolvedSize = size ?? "md";
  const resolvedSizeClass = SIZE_CLASSES[resolvedSize] ?? SIZE_CLASSES.md;
  const resolvedSpinnerClass =
    SPINNER_SIZE_CLASSES[resolvedSize] ?? SPINNER_SIZE_CLASSES.md;
  const isReverse = direction === "reverse";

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
      data-effect="shimmer"
      style={
        {
          "--zen-button-speed": shimmerDuration,
          "--zen-button-shimmer-color": resolvedShimmerColor,
          // Keep slide on `alternate` so the spinner origin stays aligned with each end cap;
          // reversing `spin-direction` alone flips the orbit from clockwise to counter-clockwise.
          "--zen-button-shimmer-direction": "alternate",
          "--zen-button-spin-direction": isReverse ? "reverse" : "normal",
          "--zen-button-shimmer-highlight-color": resolvedHighlightColor,
          borderRadius:
            radius && radius !== "default" ? undefined : borderRadius,
          background: asChild ? background : undefined,
          color: textColor,
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        "group border-line relative isolate inline-flex items-center justify-center overflow-hidden border font-sans font-medium transition-transform duration-300 select-none active:translate-y-px",
        !asChild &&
          isLoading &&
          cn(
            "cursor-wait opacity-75 disabled:cursor-wait disabled:opacity-75 aria-disabled:opacity-75",
            variant && BUTTON_ACTIVE_DISABLED_CLASSES[variant],
          ),
        resolvedSizeClass,
        className,
      )}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          <div
            aria-hidden="true"
            className="z-behind pointer-events-none absolute inset-0 overflow-visible"
            style={{ containerType: "size", filter: "blur(2px)" }}
          >
            <div
              className="zen-button-shimmer-slide absolute inset-0 aspect-square rounded-none"
              style={{ height: "100cqh" }}
            >
              <div
                className="zen-button-spin-around absolute -inset-full w-auto rotate-0"
                style={{
                  backgroundImage: makeConicBeam(resolvedShimmerColor, spread),
                }}
              />
            </div>
          </div>

          <div
            aria-hidden="true"
            className="z-base pointer-events-none absolute"
            style={{
              inset: shimmerSize,
              borderRadius: "inherit",
              background: background,
            }}
          />

          <div
            aria-hidden="true"
            className="zen-button-shimmer-highlight z-base pointer-events-none absolute inset-0 size-full transition-shadow duration-300"
            style={{
              borderRadius: "inherit",
            }}
          />

          <div className="z-raised relative inline-flex items-center justify-center gap-2 whitespace-nowrap">
            {isLoading
              ? (spinner ?? (
                  <ButtonSpinner
                    className={cn("shrink-0", resolvedSpinnerClass)}
                  />
                ))
              : null}
            {!isLoading && leftIcon ? (
              <span
                aria-hidden="true"
                className="inline-flex shrink-0 items-center justify-center"
              >
                {leftIcon}
              </span>
            ) : null}
            {isLoading && loadingText ? (
              <Typography as="span" color="inherit">
                {loadingText}
              </Typography>
            ) : (
              children
            )}
            {!isLoading && rightIcon ? (
              <span
                aria-hidden="true"
                className="inline-flex shrink-0 items-center justify-center"
              >
                {rightIcon}
              </span>
            ) : null}
          </div>
        </>
      )}
    </Button>
  );
}
