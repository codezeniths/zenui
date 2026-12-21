"use client";

import type { FieldPath, FieldValues } from "react-hook-form";

import {
  LocationInput,
  type LocationOption,
} from "#components/fields/location-input";
import { Typography } from "#components/primitives/typography";

import {
  FormControl,
  FormDescription,
  FormError,
  FormItem,
  FormLabel,
} from "../form-elements";
import type { FormBoundLocationProps } from "../types";
import { FormField } from "../form-field";

/**
 * Location autocomplete input bound to react-hook-form.
 */
export function FormLocation<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  description,
  required,
  valueMode = "label",
  disabled,
  containerClassName,
  ...props
}: FormBoundLocationProps<TFieldValues, TName>) {
  return (
    <FormField<TFieldValues, TName>
      name={name}
      render={({ field, fieldState }) => {
        const isError = Boolean(fieldState.error);

        const handleChange = (selected: LocationOption | null) => {
          if (!selected) {
            field.onChange(valueMode === "object" ? null : "");
            return;
          }
          field.onChange(valueMode === "object" ? selected : selected.label);
        };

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
              <LocationInput
                value={field.value ?? ""}
                onChange={handleChange}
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
