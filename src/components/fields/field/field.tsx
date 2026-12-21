"use client";

import { createContext, useContext, useId, useMemo } from "react";
import { AlertCircle } from "lucide-react";

import { cn } from "#lib/cn";
import { FloatingLabelShell } from "#components/_shared/inputs";
import { Label } from "#components/fields/label";
import { Typography } from "#components/primitives/typography";

import type {
  FieldContextValue,
  FieldDescriptionProps,
  FieldErrorProps,
  FieldGroupProps,
  FieldLabelProps,
  FieldProps,
  FieldRequiredIndicatorProps,
  FloatingFieldProps,
} from "./types";

const FieldContext = createContext<FieldContextValue | null>(null);

export function useFieldContext() {
  return useContext(FieldContext);
}

export function Field({
  id: propId,
  orientation = "vertical",
  required = false,
  isInvalid = false,
  children,
  className,
  ...props
}: FieldProps) {
  const autoId = useId();
  const id = propId || autoId;
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;

  const contextValue = useMemo<FieldContextValue>(
    () => ({
      id,
      descriptionId,
      errorId,
      isInvalid,
      isRequired: required,
      orientation,
    }),
    [id, descriptionId, errorId, isInvalid, required, orientation],
  );

  return (
    <FieldContext.Provider value={contextValue}>
      <div
        role="group"
        data-slot="field"
        data-orientation={orientation}
        data-invalid={isInvalid ? "true" : undefined}
        className={cn(
          "group/field flex w-full gap-1.5",
          orientation === "vertical"
            ? "flex-col *:w-full [&>.sr-only]:w-auto"
            : "flex-row items-center justify-between",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </FieldContext.Provider>
  );
}

export function FieldLabel({
  htmlFor,
  children,
  className,
  ...props
}: FieldLabelProps) {
  const ctx = useFieldContext();
  const targetId = htmlFor || ctx?.id;

  return (
    <Label
      data-slot="field-label"
      htmlFor={targetId}
      className={cn(
        "text-foreground flex w-fit items-center gap-1 text-xs font-medium tracking-normal",
        ctx?.isInvalid && "text-destructive-ink",
        className,
      )}
      {...props}
    >
      {children}
      {ctx?.isRequired && <FieldRequiredIndicator />}
    </Label>
  );
}

export function FieldDescription({
  id,
  children,
  className,
  ...props
}: FieldDescriptionProps) {
  const ctx = useFieldContext();
  const targetId = id || ctx?.descriptionId;

  return (
    <Typography<"p">
      as="p"
      variant="unstyled"
      data-slot="field-description"
      id={targetId}
      className={cn(
        "text-foreground-muted font-sans text-xs leading-relaxed font-normal",
        className,
      )}
      {...props}
    >
      {children}
    </Typography>
  );
}

export function FieldError({
  id,
  errors,
  children,
  className,
  ...props
}: FieldErrorProps) {
  const ctx = useFieldContext();
  const targetId = id || ctx?.errorId;

  const content = useMemo(() => {
    if (children) {
      return (
        <Typography<"span"> as="span" variant="unstyled">
          {children}
        </Typography>
      );
    }
    if (!errors?.length) return null;

    const messages = errors
      .map((e) => (typeof e === "string" ? e : e?.message))
      .filter((msg): msg is string => Boolean(msg));

    if (messages.length === 0) return null;
    if (messages.length === 1) {
      return (
        <Typography<"span"> as="span" variant="unstyled">
          {messages[0]}
        </Typography>
      );
    }

    return (
      <div className="flex flex-col gap-0.5">
        {messages.map((msg, idx) => (
          <Typography<"span"> key={idx} as="span" variant="unstyled">
            {msg}
          </Typography>
        ))}
      </div>
    );
  }, [children, errors]);

  if (!content) return null;

  return (
    <div
      role="alert"
      data-slot="field-error"
      id={targetId}
      className={cn(
        "text-destructive-ink flex items-center gap-1.5 font-sans text-xs font-medium",
        className,
      )}
      {...props}
    >
      <AlertCircle aria-hidden="true" className="size-3.5 shrink-0" />
      {content}
    </div>
  );
}

export function FieldRequiredIndicator({
  className,
  children = "*",
  ...props
}: FieldRequiredIndicatorProps) {
  return (
    <Typography<"span">
      as="span"
      variant="unstyled"
      data-slot="field-required"
      aria-hidden="true"
      className={cn("text-destructive-ink font-mono", className)}
      {...props}
    >
      {children}
    </Typography>
  );
}

export function FieldGroup({ className, children, ...props }: FieldGroupProps) {
  return (
    <div
      data-slot="field-group"
      className={cn("flex w-full flex-col gap-4", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Composable floating-label wrapper compatible with `Input`, `Textarea`,
 * `PhoneInput`, `SearchInput`, `LocationInput`, and `InputGroup`. Powered by
 * the shared `FloatingLabelShell` in `inputs/_shared`, and automatically reads
 * `id`, `required`, and `isInvalid` when placed inside `Field`.
 */
export function FloatingField({
  label,
  htmlFor,
  required = false,
  isInvalid = false,
  float = "auto",
  labelClassName,
  className,
  children,
  ...props
}: FloatingFieldProps) {
  const ctx = useFieldContext();
  const targetId = htmlFor ?? ctx?.id;
  const invalid = isInvalid || Boolean(ctx?.isInvalid);

  return (
    <FloatingLabelShell
      label={label}
      htmlFor={targetId}
      required={required || Boolean(ctx?.isRequired)}
      isInvalid={invalid}
      float={float}
      labelClassName={labelClassName}
      className={className}
      {...props}
    >
      {children}
    </FloatingLabelShell>
  );
}
