"use client";

import { useId } from "react";

import { cn } from "#lib/cn";
import { FloatingLabelShell } from "#components/_shared/inputs";

import type { FloatingLabelInputProps, InputProps } from "./types";
import { inputVariants } from "./input.variants";

/**
 * Accessible single-line text input primitive supporting surface variants,
 * shapes, sizes, error states, and React 19 ref forwarding.
 */
export function Input({
  ref,
  type = "text",
  variant = "default",
  shape = "rounded",
  size = "md",
  isError = false,
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: InputProps) {
  const hasError = isError || ariaInvalid === true || ariaInvalid === "true";

  return (
    <input
      ref={ref}
      type={type}
      data-slot="input"
      data-variant={variant}
      aria-invalid={hasError ? "true" : undefined}
      className={cn(
        inputVariants({ variant, shape, size }),
        hasError &&
          "border-destructive focus-visible:border-destructive focus-visible:ring-destructive text-destructive-ink placeholder:text-destructive-ink",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Standalone input with an accessible floating label powered by the shared
 * `FloatingLabelShell` in `inputs/_shared`. Works directly without `Field`,
 * and matches `FloatingField` and `FloatingLabelTextarea` behavior.
 */
export function FloatingLabelInput({
  ref,
  id,
  label,
  required = false,
  containerClassName,
  labelClassName,
  variant = "default",
  shape = "rounded",
  size = "md",
  placeholder,
  isError = false,
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: FloatingLabelInputProps) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const hasError = isError || ariaInvalid === true || ariaInvalid === "true";
  const resolvedPlaceholder =
    placeholder ?? (typeof label === "string" ? label : " ");

  return (
    <FloatingLabelShell
      label={label}
      htmlFor={inputId}
      required={required}
      isInvalid={hasError}
      labelClassName={labelClassName}
      className={containerClassName}
    >
      <Input
        ref={ref}
        id={inputId}
        variant={variant}
        shape={shape}
        size={size}
        placeholder={resolvedPlaceholder}
        isError={hasError}
        aria-invalid={ariaInvalid}
        className={className}
        {...props}
      />
    </FloatingLabelShell>
  );
}
