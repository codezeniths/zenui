"use client";

import type { FieldPath, FieldValues } from "react-hook-form";

import { FloatingLabelInput, Input } from "#components/fields/input";
import { Typography } from "#components/primitives/typography";

import {
  FormControl,
  FormDescription,
  FormError,
  FormItem,
  FormLabel,
} from "../form-elements";
import type { FormBoundInputProps } from "../types";
import { FormField } from "../form-field";

/**
 * Form input binding react-hook-form with Input and FloatingLabelInput.
 */
export function FormInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  description,
  required,
  isFloating = false,
  containerClassName,
  className,
  ...props
}: FormBoundInputProps<TFieldValues, TName>) {
  return (
    <FormField<TFieldValues, TName>
      name={name}
      render={({ field, fieldState }) => {
        const isError = Boolean(fieldState.error);

        if (isFloating) {
          return (
            <FormItem className={containerClassName}>
              <FormControl>
                <FloatingLabelInput
                  label={label as string}
                  required={required}
                  isError={isError}
                  className={className}
                  {...props}
                  {...field}
                  value={field.value ?? ""}
                />
              </FormControl>
              {description && <FormDescription>{description}</FormDescription>}
              <FormError />
            </FormItem>
          );
        }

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
              <Input
                isError={isError}
                className={className}
                {...props}
                {...field}
                value={field.value ?? ""}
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
