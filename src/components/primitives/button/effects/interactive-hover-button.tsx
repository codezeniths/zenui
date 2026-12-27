import type * as React from "react";
import { ArrowRight } from "lucide-react";

import { Button, type ButtonProps } from "../button";
import { BUTTON_ACTIVE_DISABLED_CLASSES } from "../button.variants";
import { ButtonSpinner } from "../button-elements";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

export interface InteractiveHoverButtonProps extends ButtonProps {
  /**
   * Color of the resting indicator dot.
   */
  dotColor?: string | undefined;
  /**
   * Color of the expanding background flood on hover.
   * Defaults to `dotColor` or the active semantic variant token.
   */
  hoverColor?: string | undefined;
  /**
   * Resting text color override.
   */
  textColor?: string | undefined;
  /**
   * Text and icon color on hover.
   */
  hoverTextColor?: string | undefined;
  /**
   * Trailing icon rendered on hover slide-in.
   * @defaultValue <ArrowRight />
   */
  icon?: React.ReactNode | undefined;
}

const SPINNER_SIZE_CLASSES: Record<string, string> = {
  xs: "size-3",
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
  xl: "size-5",
};

function getSolidRole(variant: ButtonProps["variant"]): string | null {
  switch (variant) {
    case "primary":
      return "primary";
    case "secondary":
      return "secondary";
    case "destructive":
      return "destructive";
    case "success":
      return "success";
    case "warning":
      return "warning";
    case "info":
      return "info";
    default:
      return null;
  }
}

/**
 * Button effect with a resting indicator dot, expanding hover flood,
 * and slide-in trailing action label and icon.
 */
export function InteractiveHoverButton({
  children,
  className,
  dotColor,
  hoverColor,
  textColor,
  hoverTextColor,
  icon,
  size = "md",
  variant = "subtle",
  radius = "full",
  style,
  isLoading = false,
  loadingText,
  spinner,
  leftIcon,
  rightIcon,
  disabled,
  asChild = false,
  type = "button",
  ...props
}: InteractiveHoverButtonProps) {
  const solidRole = getSolidRole(variant);
  const resolvedDotColor =
    dotColor ??
    (solidRole ? `var(--${solidRole}-foreground)` : "var(--primary)");
  const resolvedHoverColor =
    hoverColor ??
    dotColor ??
    (solidRole ? `var(--${solidRole}-emphasis)` : "var(--primary)");
  const resolvedHoverTextColor =
    hoverTextColor ??
    (solidRole
      ? `var(--${solidRole}-foreground)`
      : "var(--primary-foreground)");
  const resolvedSpinnerClass =
    SPINNER_SIZE_CLASSES[size ?? "md"] ?? SPINNER_SIZE_CLASSES.md;
  const renderIcon = icon ?? (
    <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
  );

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
      data-effect="interactive-hover"
      className={cn(
        "group overflow-hidden text-center",
        !asChild &&
          isLoading &&
          cn(
            "cursor-wait opacity-75 disabled:cursor-wait disabled:opacity-75 aria-disabled:opacity-75",
            variant && BUTTON_ACTIVE_DISABLED_CLASSES[variant],
          ),
        className,
      )}
      style={
        textColor
          ? {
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
          {!isLoading ? (
            <div
              aria-hidden="true"
              className="zen-button-hover-flood z-base pointer-events-none absolute inset-0"
              style={
                {
                  borderRadius: "inherit",
                  "--zen-button-hover-color": resolvedHoverColor,
                } as React.CSSProperties
              }
            />
          ) : null}

          <div className="zen-button-hover-resting z-raised relative inline-flex items-center justify-center gap-2 transition-all duration-300">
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
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: resolvedDotColor }}
                />
                {leftIcon ? (
                  <span
                    aria-hidden="true"
                    className="inline-flex shrink-0 items-center justify-center"
                  >
                    {leftIcon}
                  </span>
                ) : null}
                <div className="inline-block whitespace-nowrap">{children}</div>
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

          {!isLoading ? (
            <div
              aria-hidden="true"
              className="zen-button-hover-active z-surface pointer-events-none absolute inset-0 flex size-full items-center justify-center gap-2 px-4 whitespace-nowrap transition-all duration-300"
              style={{ color: resolvedHoverTextColor }}
            >
              <Typography as="span" color="inherit">
                {children}
              </Typography>
              <div className="inline-flex shrink-0 items-center justify-center">
                {renderIcon}
              </div>
            </div>
          ) : null}
        </>
      )}
    </Button>
  );
}
