"use client";

import { type BaseSyntheticEvent, useCallback, useMemo } from "react";
import {
  type FieldValues,
  FormProvider as RHFFormProvider,
} from "react-hook-form";

import { cn } from "#lib/cn";
import { toast } from "#components/feedback/toast";

import type { FormContextValue, FormProps } from "./types";
import { FormContext } from "./form-context";

/**
 * Accessible form wrapper combining React Hook Form provider,
 * toast lifecycle hooks, and semantic HTML form execution.
 */
export function Form<TFieldValues extends FieldValues = FieldValues>({
  form,
  onSubmit,
  onError,
  toastOnSuccess,
  toastOnError = true,
  className,
  children,
  ref,
  ...props
}: FormProps<TFieldValues>) {
  const contextValue = useMemo<FormContextValue<TFieldValues>>(
    () => ({
      form,
      toastOnSuccess,
      toastOnError,
    }),
    [form, toastOnSuccess, toastOnError],
  );

  const handleSubmit = useCallback(
    async (data: TFieldValues, event?: BaseSyntheticEvent) => {
      try {
        if (onSubmit) {
          await onSubmit(data, event);
        }

        if (toastOnSuccess) {
          if (typeof toastOnSuccess === "string") {
            toast.success(toastOnSuccess);
          } else if (typeof toastOnSuccess === "function") {
            const message = toastOnSuccess(data);
            if (message) {
              toast.success(message);
            }
          }
        }
      } catch (err: unknown) {
        if (toastOnError) {
          if (typeof toastOnError === "function") {
            const message = toastOnError(err);
            if (message) {
              toast.error(message);
            }
          } else {
            const message =
              err instanceof Error
                ? err.message
                : "An unexpected error occurred.";
            toast.error(message);
          }
        }
        throw err;
      }
    },
    [onSubmit, toastOnSuccess, toastOnError],
  );

  const handleFormSubmit = form.handleSubmit(
    (data, event) => handleSubmit(data as TFieldValues, event),
    onError,
  );

  return (
    <RHFFormProvider {...form}>
      <FormContext.Provider value={contextValue}>
        <form
          ref={ref}
          data-slot="form"
          noValidate
          onSubmit={(event) => {
            void handleFormSubmit(event).catch(() => {});
          }}
          className={cn("w-full space-y-5", className)}
          {...props}
        >
          {children}
        </form>
      </FormContext.Provider>
    </RHFFormProvider>
  );
}
