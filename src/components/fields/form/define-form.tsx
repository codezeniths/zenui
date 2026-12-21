"use client";

import {
  type FieldValues,
  type UseFormProps,
  type UseFormReturn,
  useForm as useRHFForm,
} from "react-hook-form";
import type { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import type { DefineFormOptions, FormProps } from "./types";
import { Form } from "./form";

/**
 * Creates a strongly typed Form wrapper and hook bound to a Zod schema.
 */
export function defineForm<TSchema extends z.ZodType>(
  options: DefineFormOptions<TSchema>,
) {
  type TValues =
    z.infer<TSchema> extends FieldValues ? z.infer<TSchema> : FieldValues;

  function useDefinedForm(
    formOptions?: Partial<UseFormProps<TValues>>,
  ): UseFormReturn<TValues> {
    return useRHFForm<TValues>({
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-explicit-any
      resolver: zodResolver(options.schema as any) as any,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-explicit-any
      defaultValues: options.defaultValues as any,
      mode: options.mode ?? "onTouched",
      ...formOptions,
    });
  }

  function ScopedForm({
    form,
    ...props
  }: Omit<FormProps<TValues>, "form"> & {
    form?: UseFormReturn<TValues> | undefined;
  }) {
    const defaultForm = useDefinedForm();
    const activeForm = form ?? defaultForm;

    return <Form<TValues> form={activeForm} {...props} />;
  }

  return {
    Form: ScopedForm,
    useForm: useDefinedForm,
    schema: options.schema,
  };
}
