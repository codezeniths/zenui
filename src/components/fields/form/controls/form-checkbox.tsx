"use client";

import type { FieldPath, FieldValues } from "react-hook-form";

import { Checkbox, CheckboxCard } from "#components/controls/checkbox";

import {
  FormControl,
  FormDescription,
  FormError,
  FormItem,
  FormLabel,
} from "../form-elements";
import type { FormBoundCheckboxProps } from "../types";
import { FormField } from "../form-field";

/**
 * Checkbox control bound to react-hook-form supporting default inline and card layouts.
 */
export function FormCheckbox<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  description,
  variant = "default",
  disabled,
  containerClassName,
}: FormBoundCheckboxProps<TFieldValues, TName>) {
  return (
    <FormField<TFieldValues, TName>
      name={name}
      render={({ field, fieldState }) => {
        const isError = Boolean(fieldState.error);

        if (variant === "card") {
          return (
            <FormItem className={containerClassName}>
              <FormControl>
                <CheckboxCard
                  title={label}
                  description={description}
                  checked={Boolean(field.value)}
                  onCheckedChange={field.onChange}
                  disabled={disabled}
                  isError={isError}
                />
              </FormControl>
              <FormError />
            </FormItem>
          );
        }

        return (
          <FormItem className={containerClassName}>
            <div className="flex items-start gap-3">
              <FormControl>
                <Checkbox
                  checked={Boolean(field.value)}
                  onCheckedChange={field.onChange}
                  disabled={disabled}
                  isError={isError}
                  className="mt-0.5"
                />
              </FormControl>
              <div className="space-y-0.5 leading-none">
                <FormLabel className="cursor-pointer font-medium">
                  {label}
                </FormLabel>
                {description && (
                  <FormDescription>{description}</FormDescription>
                )}
              </div>
            </div>
            <FormError />
          </FormItem>
        );
      }}
    />
  );
}
