"use client";

import type { FieldPath, FieldValues } from "react-hook-form";

import { SignaturePad } from "#components/fields/signature-pad";
import { Typography } from "#components/primitives/typography";

import {
  FormControl,
  FormDescription,
  FormError,
  FormItem,
  FormLabel,
} from "../form-elements";
import type { FormBoundSignaturePadProps } from "../types";
import { FormField } from "../form-field";

/**
 * Signature capture pad bound to react-hook-form.
 */
export function FormSignaturePad<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  canvasLabel,
  description,
  required,
  disabled,
  containerClassName,
  ...props
}: FormBoundSignaturePadProps<TFieldValues, TName>) {
  return (
    <FormField<TFieldValues, TName>
      name={name}
      render={({ field, fieldState }) => {
        const isError = Boolean(fieldState.error);

        return (
          <FormItem className={containerClassName}>
            {label && (
              <FormLabel>
                {label}
                {required && (
                  <Typography
                    as="span"
                    className="text-destructive-ink ml-0.5 font-bold"
                  >
                    *
                  </Typography>
                )}
              </FormLabel>
            )}
            <FormControl>
              <SignaturePad
                label={
                  canvasLabel ?? (typeof label === "string" ? label : undefined)
                }
                value={
                  typeof field.value === "string" || field.value === null
                    ? field.value
                    : undefined
                }
                onChange={(svg) => {
                  field.onChange(
                    typeof field.value === "string" ? (svg ?? "") : svg,
                  );
                }}
                disabled={disabled}
                isError={isError}
                {...props}
              />
            </FormControl>
            {description && <FormDescription>{description}</FormDescription>}
            <FormError />
          </FormItem>
        );
      }}
    />
  );
}
