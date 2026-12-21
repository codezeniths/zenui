"use client";

import type { FieldPath, FieldValues } from "react-hook-form";

import { DateTimePicker } from "#components/controls/datetime-picker";
import { Typography } from "#components/primitives/typography";

import {
  FormControl,
  FormDescription,
  FormError,
  FormItem,
  FormLabel,
} from "../form-elements";
import type { FormBoundDatePickerProps } from "../types";
import { FormField } from "../form-field";

/**
 * Date and time picker control bound to react-hook-form.
 */
export function FormDatePicker<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  description,
  required,
  placeholder = "Pick a date",
  disabled,
  enableYearMonthSelect = true,
  timeFormat,
  fromYear,
  toYear,
  containerClassName,
}: FormBoundDatePickerProps<TFieldValues, TName>) {
  return (
    <FormField<TFieldValues, TName>
      name={name}
      render={({ field, fieldState }) => {
        const isError = Boolean(fieldState.error);
        const rawValue: unknown = field.value;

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
              <DateTimePicker
                selected={rawValue instanceof Date ? rawValue : undefined}
                onSelect={(val) => {
                  field.onChange(val);
                }}
                disabled={disabled}
                placeholder={placeholder}
                enableYearMonthSelect={enableYearMonthSelect}
                timeFormat={timeFormat}
                fromYear={fromYear}
                toYear={toYear}
                isError={isError}
                className="w-full"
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
