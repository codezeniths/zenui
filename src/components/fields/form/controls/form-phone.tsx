"use client";

import type { FieldPath, FieldValues } from "react-hook-form";

import { PhoneInput } from "#components/fields/phone-input";
import { Typography } from "#components/primitives/typography";

import {
  FormControl,
  FormDescription,
  FormError,
  FormItem,
  FormLabel,
} from "../form-elements";
import type { FormBoundPhoneProps } from "../types";
import { FormField } from "../form-field";

/**
 * International phone number input bound to react-hook-form.
 */
export function FormPhone<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  description,
  required,
  defaultCountry = "US",
  disabled,
  containerClassName,
  ...props
}: FormBoundPhoneProps<TFieldValues, TName>) {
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
              <PhoneInput
                value={field.value ?? ""}
                onChange={field.onChange}
                defaultCountry={defaultCountry}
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
