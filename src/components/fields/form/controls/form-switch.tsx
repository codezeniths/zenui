"use client";

import type { FieldPath, FieldValues } from "react-hook-form";

import { cn } from "#lib/cn";
import { Switch } from "#components/controls/switch";

import {
  FormControl,
  FormDescription,
  FormError,
  FormItem,
  FormLabel,
} from "../form-elements";
import type { FormBoundSwitchProps } from "../types";
import { FormField } from "../form-field";

/**
 * Switch toggle control bound to react-hook-form.
 */
export function FormSwitch<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  description,
  disabled,
  containerClassName,
}: FormBoundSwitchProps<TFieldValues, TName>) {
  return (
    <FormField<TFieldValues, TName>
      name={name}
      render={({ field }) => (
        <FormItem
          className={cn(
            "border-line bg-inset flex flex-row items-center justify-between space-y-0 rounded-xl border p-3.5",
            containerClassName,
          )}
        >
          <div className="space-y-0.5 pr-4">
            <FormLabel className="cursor-pointer font-medium">
              {label}
            </FormLabel>
            {description && <FormDescription>{description}</FormDescription>}
          </div>
          <FormControl>
            <Switch
              checked={Boolean(field.value)}
              onCheckedChange={field.onChange}
              disabled={disabled}
            />
          </FormControl>
          <FormError />
        </FormItem>
      )}
    />
  );
}
