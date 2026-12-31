"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { Button, type ButtonProps } from "../button";
import { BUTTON_ACTIVE_DISABLED_CLASSES } from "../button.variants";
import { ButtonSpinner } from "../button-elements";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

type Direction = "TOP" | "LEFT" | "BOTTOM" | "RIGHT";

export const HOVER_BORDER_COLORS = [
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

export type HoverBorderColor = (typeof HOVER_BORDER_COLORS)[number];

export interface HoverBorderGradientProps extends ButtonProps {
  /**
   * Semantic or categorical color token for the rotating perimeter spotlight.
   * @defaultValue "primary"
   */
  color?: HoverBorderColor | undefined;
  /**
   * Explicit highlight color override. Takes precedence over `color`.
   */
  highlightColor?: string | undefined;
  /**
   * Duration of a single rotation step in seconds.
   * @defaultValue 1.2
   */
  duration?: number | undefined;
  /**
   * Rotation direction around the perimeter.
   * @defaultValue true
   */
  clockwise?: boolean | undefined;
  /**
   * Interior button background fill.
   * @defaultValue "var(--card)"
   */
  background?: string | undefined;
  /**
   * Text color override for the interior label.
   * @defaultValue "var(--foreground-emphasis)"
   */
  textColor?: string | undefined;
  /**
   * Border radius utility class.
   * @defaultValue "rounded-full"
   */
  borderRadius?: string | undefined;
}

const COLOR_TOKENS: Record<HoverBorderColor, string> = {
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

function makeRadial(position: string, color: string): string {
  return `radial-gradient(${position}, ${color} 0%, transparent 100%)`;
}

const DIRECTIONS: ReadonlyArray<Direction> = ["TOP", "LEFT", "BOTTOM", "RIGHT"];

function getNextDirection(current: Direction, clockwise: boolean): Direction {
  const index = DIRECTIONS.indexOf(current);
  const nextIndex = clockwise
    ? (index - 1 + DIRECTIONS.length) % DIRECTIONS.length
    : (index + 1) % DIRECTIONS.length;
  return DIRECTIONS[nextIndex] ?? "TOP";
}

/**
 * Rotating radial gradient spotlight border wrapping the base `Button`
 * across all 17 semantic and categorical colors.
 */
export function HoverBorderGradient({
  children,
  className,
  color = "primary",
  highlightColor,
  duration = 1.2,
  clockwise = true,
  background = "var(--card)",
  textColor = "var(--foreground-emphasis)",
  size = "md",
  variant = "unstyled",
  radius,
  borderRadius = "rounded-full",
  isLoading = false,
  loadingText,
  leftIcon,
  rightIcon,
  spinner,
  style,
  disabled,
  asChild = false,
  type = "button",
  onMouseEnter,
  onMouseLeave,
  ...props
}: HoverBorderGradientProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [direction, setDirection] = useState<Direction>("TOP");

  const resolvedHighlight = highlightColor ?? COLOR_TOKENS[color];
  const resolvedSize = size ?? "md";
  const resolvedSizeClass = SIZE_CLASSES[resolvedSize] ?? SIZE_CLASSES.md;
  const resolvedSpinnerClass =
    SPINNER_SIZE_CLASSES[resolvedSize] ?? SPINNER_SIZE_CLASSES.md;
  const resolvedRadiusClass =
    radius && radius !== "default" ? "" : borderRadius;

  const movingMap: Record<Direction, string> = {
    TOP: makeRadial("30% 60% at 50% 0%", resolvedHighlight),
    LEFT: makeRadial("24% 50% at 0% 50%", resolvedHighlight),
    BOTTOM: makeRadial("30% 60% at 50% 100%", resolvedHighlight),
    RIGHT: makeRadial("24% 50% at 100% 50%", resolvedHighlight),
  };

  const fullHighlight = makeRadial("80% 200% at 50% 50%", resolvedHighlight);

  useEffect(() => {
    if (hovered || prefersReducedMotion || asChild) {
      return undefined;
    }

    const interval = setInterval(
      () => {
        setDirection((prev) => getNextDirection(prev, clockwise));
      },
      Math.max(duration, 0.2) * 1000,
    );

    return () => clearInterval(interval);
  }, [hovered, duration, clockwise, prefersReducedMotion, asChild]);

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
      data-effect="hover-border-gradient"
      onMouseEnter={(event) => {
        setHovered(true);
        onMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        setHovered(false);
        onMouseLeave?.(event);
      }}
      className={cn(
        "group bg-line relative inline-flex items-center justify-center p-px font-sans font-medium transition-colors duration-300 select-none",
        !asChild &&
          isLoading &&
          cn(
            "cursor-wait opacity-75 disabled:cursor-wait disabled:opacity-75 aria-disabled:opacity-75",
            variant && BUTTON_ACTIVE_DISABLED_CLASSES[variant],
          ),
        asChild && resolvedSizeClass,
        asChild && "border",
        resolvedRadiusClass,
        className,
      )}
      style={
        asChild
          ? {
              background,
              borderColor: resolvedHighlight,
              color: textColor,
              ...style,
            }
          : style
      }
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          <div
            data-hover-border-layer="interior"
            style={{
              background,
              borderRadius: "inherit",
              color: textColor,
            }}
            className={cn(
              "z-raised relative inline-flex w-full items-center justify-center whitespace-nowrap transition-colors duration-300",
              resolvedRadiusClass,
              resolvedSizeClass,
            )}
          >
            {isLoading ? (
              <>
                {spinner ?? (
                  <ButtonSpinner
                    className={cn("shrink-0", resolvedSpinnerClass)}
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
                {leftIcon ? (
                  <span
                    aria-hidden="true"
                    className="inline-flex shrink-0 items-center justify-center"
                  >
                    {leftIcon}
                  </span>
                ) : null}
                {children}
                {rightIcon ? (
                  <span
                    aria-hidden="true"
                    className="inline-flex shrink-0 items-center justify-center"
                  >
                    {rightIcon}
                  </span>
                ) : null}
              </>
            )}
          </div>

          <motion.div
            aria-hidden="true"
            className="z-base pointer-events-none absolute inset-0"
            style={{
              borderRadius: "inherit",
              filter: "blur(2px)",
            }}
            initial={{ background: movingMap[direction] }}
            animate={{
              background:
                hovered || prefersReducedMotion
                  ? fullHighlight
                  : movingMap[direction],
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { ease: "linear", duration }
            }
          />
        </>
      )}
    </Button>
  );
}
