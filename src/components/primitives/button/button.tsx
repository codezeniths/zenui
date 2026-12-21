import type * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import { type ButtonVariantProps, buttonVariants } from "./button.variants";
import { ButtonSpinner } from "./button-elements";

export interface ButtonOwnProps extends ButtonVariantProps {
  /**
   * When true, delegates rendering and merges props into the immediate child
   * element via Radix UI Slot.
   * @defaultValue false
   */
  asChild?: boolean | undefined;
  /**
   * Whether the button is in an active asynchronous loading state.
   * Disables interactions and renders a spinner.
   * @defaultValue false
   */
  isLoading?: boolean | undefined;
  /** Optional replacement text displayed while loading. */
  loadingText?: string | undefined;
  /** Optional leading icon rendered before children. */
  leftIcon?: React.ReactNode | undefined;
  /** Optional trailing icon rendered after children. */
  rightIcon?: React.ReactNode | undefined;
  /** Optional custom spinner node rendered when `isLoading` is true. */
  spinner?: React.ReactNode | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export type ButtonProps = ButtonOwnProps &
  Omit<React.ComponentProps<"button">, keyof ButtonOwnProps>;

/**
 * Universal polymorphic button primitive with semantic color hierarchy,
 * loading state feedback, icon slots, and Radix `asChild` delegation.
 */
export function Button({
  asChild = false,
  variant = "primary",
  size,
  radius,
  width = "auto",
  isLoading = false,
  loadingText,
  spinner,
  leftIcon,
  rightIcon,
  disabled,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  const isDisabled = Boolean(disabled || isLoading);
  const resolvedSize = size ?? (variant === "unstyled" ? "unstyled" : "md");
  const resolvedRadius =
    radius ?? (variant === "unstyled" ? "none" : "default");

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-loading={isLoading ? "true" : undefined}
      type={asChild ? undefined : type}
      disabled={asChild ? undefined : isDisabled}
      aria-disabled={isDisabled ? "true" : undefined}
      aria-busy={isLoading ? "true" : undefined}
      className={cn(
        buttonVariants({
          variant,
          size: resolvedSize,
          radius: resolvedRadius,
          width,
        }),
        isLoading
          ? "cursor-wait opacity-75"
          : variant !== "unstyled" &&
              "disabled:bg-inset disabled:text-foreground-faint disabled:border-line disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none aria-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {isLoading ? (spinner ?? <ButtonSpinner />) : null}
          {!isLoading && leftIcon ? (
            <span
              aria-hidden="true"
              className="inline-flex shrink-0 items-center justify-center"
            >
              {leftIcon}
            </span>
          ) : null}

          {isLoading && loadingText ? (
            <Typography as="span">{loadingText}</Typography>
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
        </>
      )}
    </Comp>
  );
}
