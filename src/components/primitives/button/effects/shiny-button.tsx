"use client";

import { motion, type MotionStyle, useReducedMotion } from "motion/react";

import { Button, type ButtonProps } from "../button";
import { BUTTON_ACTIVE_DISABLED_CLASSES } from "../button.variants";
import { ButtonSpinner } from "../button-elements";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

const MotionButton = motion.create(Button);

export interface ShinyButtonProps extends ButtonProps {
  /**
   * Color of the travelling specular sheen.
   * @defaultValue "var(--primary)"
   */
  shineColor?: string | undefined;
  /**
   * Peak opacity of the travelling metallic sheen.
   * @defaultValue 0.6
   */
  shineOpacity?: number | undefined;
  /**
   * Delay in seconds between sheen cycles.
   * @defaultValue 1.2
   */
  repeatDelay?: number | undefined;
  /**
   * Button interior background fill.
   * @defaultValue "var(--card)"
   */
  background?: string | undefined;
  /**
   * Text color override.
   * @defaultValue "var(--foreground-emphasis)"
   */
  textColor?: string | undefined;
  /**
   * Border radius utility class.
   * @defaultValue "rounded-xl"
   */
  borderRadius?: string | undefined;
}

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

function makeTextSheenMask(color: string): string {
  return `linear-gradient(-75deg, ${color} calc(var(--x) + 20%), transparent calc(var(--x) + 30%), ${color} calc(var(--x) + 100%))`;
}

function makeBorderSheenGradient(
  color: string,
  opacityPercent: number,
): string {
  return `linear-gradient(-75deg, transparent calc(var(--x) + 15%), color-mix(in oklab, ${color} ${opacityPercent}%, transparent) calc(var(--x) + 25%), transparent calc(var(--x) + 35%))`;
}

function makeContentBoxMask(maskColor = "currentColor"): string {
  const solid = `linear-gradient(${maskColor}, ${maskColor})`;
  return `${solid} content-box exclude, ${solid}`;
}

/**
 * Button effect adding a spring-driven specular sheen across both the label
 * mask and perimeter border via a shared `--x` CSS custom property while
 * keeping the base `Button` as the root element and honoring reduced motion.
 */
export function ShinyButton({
  children,
  className,
  shineColor = "var(--primary)",
  shineOpacity = 0.6,
  repeatDelay = 1.2,
  background = "var(--card)",
  textColor = "var(--foreground-emphasis)",
  size = "md",
  variant = "unstyled",
  radius,
  borderRadius = "rounded-xl",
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
}: ShinyButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const resolvedSize = size ?? "md";
  const resolvedSizeClass = SIZE_CLASSES[resolvedSize] ?? SIZE_CLASSES.md;
  const resolvedSpinnerClass =
    SPINNER_SIZE_CLASSES[resolvedSize] ?? SPINNER_SIZE_CLASSES.md;
  const resolvedRadiusClass =
    radius && radius !== "default" ? "" : borderRadius;
  const opacityPercent = Math.round(
    Math.min(Math.max(shineOpacity, 0), 1) * 100,
  );
  const textMask = makeTextSheenMask(shineColor);
  const borderSheen = makeBorderSheenGradient(shineColor, opacityPercent);

  const motionProps = prefersReducedMotion
    ? {}
    : {
        initial: { "--x": "100%", scale: 0.98 },
        animate: { "--x": "-100%", scale: 1 },
        whileTap: { scale: 0.96 },
        transition: {
          repeat: Infinity,
          repeatType: "loop" as const,
          repeatDelay,
          type: "spring" as const,
          stiffness: 20,
          damping: 15,
          mass: 2,
          scale: {
            type: "spring" as const,
            stiffness: 200,
            damping: 8,
            mass: 0.5,
          },
        },
      };

  const buttonStyle = {
    "--zen-button-shine-color": shineColor,
    background,
    color: textColor,
    ...style,
  } as MotionStyle;

  return (
    <MotionButton
      type={type}
      variant={variant}
      size="unstyled"
      radius={radius}
      asChild={asChild}
      disabled={Boolean(disabled || isLoading)}
      aria-busy={isLoading ? "true" : undefined}
      data-loading={isLoading ? "true" : undefined}
      isLoading={asChild ? isLoading : false}
      data-effect="shiny"
      {...motionProps}
      {...(props as Omit<
        ButtonProps,
        | "children"
        | "className"
        | "disabled"
        | "isLoading"
        | "onAnimationStart"
        | "onDrag"
        | "onDragEnd"
        | "onDragStart"
        | "radius"
        | "size"
        | "style"
        | "type"
        | "variant"
      >)}
      style={buttonStyle}
      className={cn(
        "border-line relative inline-flex items-center justify-center overflow-hidden border font-sans font-medium backdrop-blur-xl transition-colors duration-300 ease-in-out select-none",
        !asChild &&
          isLoading &&
          cn(
            "cursor-wait opacity-75 disabled:cursor-wait disabled:opacity-75 aria-disabled:opacity-75",
            variant && BUTTON_ACTIVE_DISABLED_CLASSES[variant],
          ),
        resolvedSizeClass,
        resolvedRadiusClass,
        className,
      )}
    >
      {asChild ? (
        children
      ) : (
        <>
          <div
            data-shiny-layer="text"
            className="z-raised relative inline-flex size-full items-center justify-center gap-2 tracking-wide whitespace-nowrap"
            style={
              prefersReducedMotion
                ? undefined
                : {
                    maskImage: textMask,
                    WebkitMaskImage: textMask,
                  }
            }
          >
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

          {!prefersReducedMotion ? (
            <div
              aria-hidden="true"
              data-shiny-layer="border"
              className="z-surface pointer-events-none absolute inset-0 block p-px"
              style={{
                borderRadius: "inherit",
                mask: makeContentBoxMask(),
                WebkitMask: makeContentBoxMask(),
                backgroundImage: borderSheen,
              }}
            />
          ) : null}
        </>
      )}
    </MotionButton>
  );
}
