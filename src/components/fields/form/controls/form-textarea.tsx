"use client";

import type { FieldPath, FieldValues } from "react-hook-form";

import { FloatingLabelTextarea, Textarea } from "#components/fields/textarea";
import { Typography } from "#components/primitives/typography";

import {
  FormControl,
  FormDescription,
  FormError,
  FormItem,
  FormLabel,
} from "../form-elements";
import type { FormBoundTextareaProps } from "../types";
import { FormField } from "../form-field";

/**
 * Multi-line text input bound to react-hook-form.
 */
export function FormTextarea<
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
}: FormBoundTextareaProps<TFieldValues, TName>) {
  return (
    <FormField<TFieldValues, TName>
      name={name}
      render={({ field, fieldState }) => {
        const isError = Boolean(fieldState.error);

        if (isFloating) {
          return (
            <FormItem className={containerClassName}>
              <FormControl>
                <FloatingLabelTextarea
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
              <Textarea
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
