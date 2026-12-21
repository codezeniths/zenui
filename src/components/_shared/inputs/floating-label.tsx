"use client";

import type * as React from "react";

import { cn } from "#lib/cn";
import { Label } from "#components/fields/label";
import { Typography } from "#components/primitives/typography";

export interface FloatingLabelShellProps extends React.ComponentProps<"div"> {
  /** Accessible label floated onto the outer control border notch. */
  label: React.ReactNode;
  /** Optional control id associated with the floating label (`htmlFor`). */
  htmlFor?: string | undefined;
  /** Displays a required asterisk next to the label. */
  required?: boolean | undefined;
  /** Highlights the floating label with destructive ink. */
  isInvalid?: boolean | undefined;
  /**
   * Controls float behavior. `"auto"` lifts on focus, non-empty value, or
   * autofill; `"always"` keeps the label visible on the border notch.
   * @defaultValue "auto"
   */
  float?: "auto" | "always" | undefined;
  /** Optional className applied to the floating label element. */
  labelClassName?: string | undefined;
}

/**
 * Shared floating-label wrapper primitive used internally by `FloatingField`,
 * `FloatingLabelInput`, and `FloatingLabelTextarea` so all inputs share one
 * CSS engine, notch background variable, and state model.
 */
export function FloatingLabelShell({
  label,
  htmlFor,
  required = false,
  isInvalid = false,
  float = "auto",
  labelClassName,
  className,
  children,
  ...props
}: FloatingLabelShellProps) {
  return (
    <div
      data-slot="floating-field"
      data-float={float}
      data-invalid={isInvalid ? "true" : undefined}
      className={cn("relative w-full", className)}
      {...props}
    >
      {children}
      <Label
        htmlFor={htmlFor}
        size="unstyled"
        data-slot="floating-field-label"
        className={cn("gap-0.5 font-normal", labelClassName)}
      >
        {label}
        {required ? (
          <Typography<"span">
            as="span"
            variant="unstyled"
            data-slot="field-required"
            aria-hidden="true"
            className="text-destructive-ink font-mono"
          >
            *
          </Typography>
        ) : null}
      </Label>
    </div>
  );
}
