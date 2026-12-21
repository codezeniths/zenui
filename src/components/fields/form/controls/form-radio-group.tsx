"use client";

import type { FieldPath, FieldValues } from "react-hook-form";

import {
  RadioGroup,
  RadioGroupCard,
  RadioGroupItem,
  RadioGroupPill,
} from "#components/controls/radio";
import { Label } from "#components/fields/label";
import { Typography } from "#components/primitives/typography";

import {
  FormControl,
  FormDescription,
  FormError,
  FormItem,
  FormLabel,
} from "../form-elements";
import type { FormBoundRadioGroupProps } from "../types";
import { FormField } from "../form-field";

/**
 * Radio group control bound to react-hook-form supporting default, card, and pill variants.
 */
export function FormRadioGroup<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  description,
  required,
  options,
  variant = "default",
  orientation = "vertical",
  disabled,
  containerClassName,
}: FormBoundRadioGroupProps<TFieldValues, TName>) {
  return (
    <FormField<TFieldValues, TName>
      name={name}
      render={({ field }) => (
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
            <RadioGroup
              value={field.value ?? ""}
              onValueChange={field.onChange}
              disabled={disabled}
              orientation={orientation}
              className={
                orientation === "horizontal"
                  ? "flex flex-wrap gap-3"
                  : "space-y-2"
              }
            >
              {options.map((option) => {
                if (variant === "card") {
                  return (
                    <RadioGroupCard
                      key={option.value}
                      value={option.value}
                      title={option.label}
                      description={option.description}
                      disabled={option.disabled || disabled}
                    />
                  );
                }

                if (variant === "pill") {
                  return (
                    <RadioGroupPill
                      key={option.value}
                      value={option.value}
                      disabled={option.disabled || disabled}
                    >
                      {option.label}
                    </RadioGroupPill>
                  );
                }

                return (
                  <div key={option.value} className="flex items-center gap-2.5">
                    <RadioGroupItem
                      value={option.value}
                      id={`${name}-${option.value}`}
                      disabled={option.disabled || disabled}
                    />
                    <Label
                      htmlFor={`${name}-${option.value}`}
                      className="cursor-pointer text-sm font-normal"
                    >
                      {option.label}
                    </Label>
                  </div>
                );
              })}
            </RadioGroup>
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormError />
        </FormItem>
      )}
    />
  );
}
