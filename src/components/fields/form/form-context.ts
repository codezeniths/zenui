"use client";

import { createContext, useContext } from "react";
import type { FieldValues } from "react-hook-form";

import type { FormContextValue, FormFieldContextValue } from "./types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const FormContext = createContext<FormContextValue<any> | null>(null);

export function useFormContext<
  TFieldValues extends FieldValues = FieldValues,
>() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("Form components must be used within a <Form>.");
  }
  return context as FormContextValue<TFieldValues>;
}

export const FormFieldContext = createContext<FormFieldContextValue<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  any
> | null>(null);

export function useFormField() {
  const context = useContext(FormFieldContext);
  if (!context) {
    throw new Error(
      "useFormField must be used within a <FormField> or bound form control.",
    );
  }
  return context;
}
