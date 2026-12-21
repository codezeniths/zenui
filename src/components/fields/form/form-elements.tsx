"use client";

import { Slot } from "@radix-ui/react-slot";
import { useFormState } from "react-hook-form";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "#components/feedback/alert";
import { cn } from "#lib/cn";
import { Label } from "#components/fields/label";
import { Typography } from "#components/primitives/typography";

import type {
  FormAlertProps,
  FormControlProps,
  FormDescriptionProps,
  FormErrorProps,
  FormItemProps,
  FormLabelProps,
} from "./types";
import { useFormContext, useFormField } from "./form-context";

/**
 * Structural container for an individual form field grouping.
 */
export function FormItem({ className, ref, ...props }: FormItemProps) {
  return (
    <div
      ref={ref}
      data-slot="form-item"
      className={cn("w-full space-y-1.5", className)}
      {...props}
    />
  );
}

/**
 * Accessible form label automatically bound to the field ID and invalid state.
 */
export function FormLabel({
  className,
  htmlFor,
  variant,
  children,
  ref,
  ...props
}: FormLabelProps) {
  const { formItemId, isInvalid } = useFormField();

  return (
    <Label
      ref={ref}
      data-slot="form-label"
      htmlFor={htmlFor || formItemId}
      variant={variant || (isInvalid ? "destructive" : "default")}
      className={cn(isInvalid && "text-destructive-ink", className)}
      {...props}
    >
      {children}
    </Label>
  );
}

/**
 * Slot wrapper injecting accessibility attributes onto child control inputs.
 */
export function FormControl({
  asChild = true,
  children,
  className,
  ...props
}: FormControlProps) {
  const { formItemId, formDescriptionId, formMessageId, isInvalid } =
    useFormField();

  const Comp = asChild ? Slot : "div";

  const ariaDescribedBy = isInvalid
    ? `${formDescriptionId} ${formMessageId}`
    : formDescriptionId;

  return (
    <Comp
      data-slot="form-control"
      id={formItemId}
      aria-describedby={ariaDescribedBy}
      aria-invalid={isInvalid}
      data-invalid={isInvalid ? "true" : undefined}
      className={className}
      {...props}
    >
      {children}
    </Comp>
  );
}

/**
 * Informational helper text associated with a form control.
 */
export function FormDescription({
  className,
  children,
  ref,
  ...props
}: FormDescriptionProps) {
  const { formDescriptionId } = useFormField();

  return (
    <Typography
      ref={ref}
      as="p"
      id={formDescriptionId}
      data-slot="form-description"
      className={cn("text-foreground-muted text-xs leading-relaxed", className)}
      {...props}
    >
      {children}
    </Typography>
  );
}

/**
 * Validation error message automatically displaying field validation failures.
 */
export function FormError({
  className,
  children,
  ref,
  ...props
}: FormErrorProps) {
  const { formMessageId, error } = useFormField();

  const body = children || error?.message;

  if (!body) {
    return null;
  }

  return (
    <Typography
      ref={ref}
      as="p"
      id={formMessageId}
      role="alert"
      aria-live="polite"
      data-slot="form-error"
      className={cn(
        "text-destructive-ink flex items-center gap-1 text-xs font-medium",
        className,
      )}
      {...props}
    >
      {body}
    </Typography>
  );
}

/**
 * Form-level root error banner automatically connecting to formState.errors.root.
 */
export function FormAlert({
  title,
  children,
  showRootErrorOnly = true,
  variant = "tint",
  color = "destructive",
  className,
  ...props
}: FormAlertProps) {
  const { form } = useFormContext();
  const formState = useFormState({ control: form.control });
  const rootError = formState.errors.root?.message;

  if (showRootErrorOnly && !rootError && !children && !title) {
    return null;
  }

  const alertTitle = title || (rootError ? "Submission Error" : undefined);
  const alertContent = children || rootError;

  return (
    <Alert
      color={color}
      variant={variant}
      className={cn("mb-4 w-full", className)}
      {...props}
    >
      {alertTitle && <AlertTitle>{alertTitle}</AlertTitle>}
      {alertContent && <AlertDescription>{alertContent}</AlertDescription>}
    </Alert>
  );
}
