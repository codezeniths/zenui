"use client";

import type * as React from "react";
import { useFormState } from "react-hook-form";

import { Button } from "#components/primitives/button";

import type { FormResetProps, FormSubmitProps } from "./types";
import { useFormContext } from "./form-context";

/**
 * Form submission button automatically wired to formState.isSubmitting.
 */
export function FormSubmit({
  loadingText,
  autoDisable = true,
  disabled,
  isLoading: propLoading,
  children,
  variant = "primary",
  type = "submit",
  ...props
}: FormSubmitProps) {
  const { form } = useFormContext();
  const formState = useFormState({ control: form.control });

  const isSubmitting = formState.isSubmitting;
  const loading = propLoading !== undefined ? propLoading : isSubmitting;
  const isDisabled =
    disabled !== undefined ? disabled : autoDisable && isSubmitting;

  return (
    <Button
      type={type}
      variant={variant}
      isLoading={loading}
      disabled={isDisabled}
      {...props}
    >
      {loading && loadingText ? loadingText : children}
    </Button>
  );
}

/**
 * Reset button restoring default form values.
 */
export function FormReset({
  type = "button",
  variant = "ghost",
  onClick,
  children = "Reset",
  ...props
}: FormResetProps) {
  const { form } = useFormContext();

  const handleReset = (event: React.MouseEvent<HTMLButtonElement>) => {
    form.reset();
    onClick?.(event);
  };

  return (
    <Button type={type} variant={variant} onClick={handleReset} {...props}>
      {children}
    </Button>
  );
}
