"use client";

import type { FieldPath, FieldValues } from "react-hook-form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "#components/controls/select";
import { Typography } from "#components/primitives/typography";

import {
  FormControl,
  FormDescription,
  FormError,
  FormItem,
  FormLabel,
} from "../form-elements";
import type { FormBoundSelectProps } from "../types";
import { FormField } from "../form-field";

/**
 * Dropdown select control bound to react-hook-form.
 */
export function FormSelect<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  description,
  required,
  options,
  placeholder = "Select an option",
  disabled,
  containerClassName,
  triggerClassName,
  contentClassName,
}: FormBoundSelectProps<TFieldValues, TName>) {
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
              <Select
                value={field.value ?? ""}
                onValueChange={field.onChange}
                disabled={disabled}
              >
                <SelectTrigger
                  isError={isError}
                  className={triggerClassName}
                  onBlur={field.onBlur}
                >
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent className={contentClassName}>
                  {options.map((opt) => (
                    <SelectItem
                      key={opt.value}
                      value={opt.value}
                      disabled={opt.disabled}
                    >
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormControl>
            {description && <FormDescription>{description}</FormDescription>}
            <FormError />
          </FormItem>
        );
      }}
    />
  );
}
