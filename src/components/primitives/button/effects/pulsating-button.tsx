import type * as React from "react";

import { Button, type ButtonProps } from "../button";
import { BUTTON_ACTIVE_DISABLED_CLASSES } from "../button.variants";
import { ButtonSpinner } from "../button-elements";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

export interface PulsatingButtonProps extends ButtonProps {
  /**
   * Color of the expanding pulse aura or ripple ring.
   * @defaultValue "var(--primary)"
   */
  pulseColor?: string | undefined;
  /**
   * Pulse cycle animation duration.
   * @defaultValue "1.5s"
   */
  pulseDuration?: string | undefined;
  /**
   * Radial distance of the pulse expansion.
   * @defaultValue "10px"
   */
  pulseDistance?: string | undefined;
  /**
   * Style of the pulse effect (`pulse` for radiating aura fill, `ripple` for echoing ring border).
   * @defaultValue "pulse"
   */
  pulseVariant?: "pulse" | "ripple" | undefined;
}

const SPINNER_SIZE_CLASSES: Record<string, string> = {
  xs: "size-3",
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
  xl: "size-5",
};

/**
 * Attention-drawing button effect with a continuous radiating aura fill or
 * echoing border ring that pauses automatically under reduced motion.
 */
export function PulsatingButton({
  className,
  children,
  pulseColor = "var(--primary)",
  pulseDuration = "1.5s",
  pulseDistance = "10px",
  pulseVariant = "pulse",
  variant = "primary",
  size = "md",
  radius,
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
}: PulsatingButtonProps) {
  const resolvedSpinnerClass =
    SPINNER_SIZE_CLASSES[size ?? "md"] ?? SPINNER_SIZE_CLASSES.md;

  return (
    <Button
      type={type}
      variant={variant}
      size={size}
      radius={radius}
      asChild={asChild}
      disabled={Boolean(disabled || isLoading)}
      aria-busy={isLoading ? "true" : undefined}
      data-loading={isLoading ? "true" : undefined}
      isLoading={asChild ? isLoading : false}
      data-effect="pulsating"
      className={cn(
        "relative isolate overflow-visible",
        !asChild &&
          isLoading &&
          cn(
            "cursor-wait opacity-75 disabled:cursor-wait disabled:opacity-75 aria-disabled:opacity-75",
            variant && BUTTON_ACTIVE_DISABLED_CLASSES[variant],
          ),
        className,
      )}
      style={
        {
          "--zen-button-pulse-color": pulseColor,
          "--zen-button-pulse-duration": pulseDuration,
          "--zen-button-pulse-distance": pulseDistance,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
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

          {!disabled ? (
            <div
              aria-hidden="true"
              className={cn(
                "z-behind pointer-events-none absolute inset-0",
                pulseVariant === "pulse"
                  ? "zen-button-pulse-aura"
                  : "zen-button-pulse-ripple",
              )}
              style={{ borderRadius: "inherit" }}
            />
          ) : null}
        </>
      )}
    </Button>
  );
}
