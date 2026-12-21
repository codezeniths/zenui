"use client";

import type { FieldPath, FieldValues } from "react-hook-form";

import { Typography } from "#components/primitives/typography";
import { UploadInput } from "#components/fields/upload-input";

import {
  FormControl,
  FormDescription,
  FormError,
  FormItem,
  FormLabel,
} from "../form-elements";
import type { FormBoundUploadProps } from "../types";
import { FormField } from "../form-field";

/**
 * File and media upload control bound to react-hook-form.
 */
export function FormUpload<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  description,
  required,
  disabled,
  containerClassName,
  ...props
}: FormBoundUploadProps<TFieldValues, TName>) {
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
              <UploadInput
                avatarSrc={
                  typeof field.value === "string" ? field.value : undefined
                }
                onFilesChange={(files: File[]) => {
                  field.onChange(files[0] || null);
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
