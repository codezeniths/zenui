"use client";

import {
  Controller,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { type ReactNode, useId } from "react";

import type { FormFieldContextValue, FormFieldProps } from "./types";
import { FormFieldContext } from "./form-context";

/**
 * Connected field controller providing accessibility IDs and validation context.
 */
export function FormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  control,
  defaultValue,
  shouldUnregister,
  render,
  children,
}: FormFieldProps<TFieldValues, TName>) {
  const id = useId();
  const formItemId = `${id}-item`;
  const formDescriptionId = `${id}-description`;
  const formMessageId = `${id}-message`;

  const controllerProps: Omit<
    ControllerProps<TFieldValues, TName>,
    "render"
  > = {
    name,
    ...(control !== undefined ? { control } : {}),
    ...(defaultValue !== undefined ? { defaultValue } : {}),
    ...(shouldUnregister !== undefined ? { shouldUnregister } : {}),
  };

  return (
    <Controller<TFieldValues, TName>
      {...controllerProps}
      render={({ field, fieldState, formState }) => {
        const contextValue: FormFieldContextValue<TFieldValues, TName> = {
          id,
          name,
          formItemId,
          formDescriptionId,
          formMessageId,
          error: fieldState.error,
          isInvalid: Boolean(fieldState.error),
          isDirty: fieldState.isDirty,
          isTouched: fieldState.isTouched,
        };

        const renderFn =
          render ?? (typeof children === "function" ? children : undefined);
        const content = renderFn
          ? renderFn({ field, fieldState, formState })
          : (children as ReactNode);

        return (
          <FormFieldContext.Provider value={contextValue}>
            {content}
          </FormFieldContext.Provider>
        );
      }}
    />
  );
}
