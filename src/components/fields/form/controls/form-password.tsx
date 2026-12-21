"use client";

import { Eye, EyeOff } from "lucide-react";
import type { FieldPath, FieldValues } from "react-hook-form";
import { useState } from "react";

import { FloatingLabelInput, Input } from "#components/fields/input";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  FormControl,
  FormDescription,
  FormError,
  FormItem,
  FormLabel,
} from "../form-elements";
import type { FormBoundPasswordProps } from "../types";
import { FormField } from "../form-field";

/**
 * Password form control with integrated visibility toggle.
 */
export function FormPassword<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  description,
  required,
  isFloating = false,
  showToggle = true,
  containerClassName,
  className,
  ...props
}: FormBoundPasswordProps<TFieldValues, TName>) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <FormField<TFieldValues, TName>
      name={name}
      render={({ field, fieldState }) => {
        const isError = Boolean(fieldState.error);

        if (isFloating) {
          const toggleHeightClass =
            props.size === "sm" ? "h-8" : props.size === "lg" ? "h-12" : "h-10";

          return (
            <FormItem className={containerClassName}>
              <div className="relative">
                <FormControl>
                  <FloatingLabelInput
                    type={showPassword ? "text" : "password"}
                    label={label as string}
                    required={required}
                    isError={isError}
                    className={cn(showToggle && "pr-10", className)}
                    {...props}
                    {...field}
                    value={field.value ?? ""}
                  />
                </FormControl>
                {showToggle && (
                  <div
                    className={cn(
                      "pointer-events-none absolute right-2 bottom-0 flex items-center",
                      toggleHeightClass,
                    )}
                  >
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      tabIndex={-1}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="text-foreground-muted hover:text-foreground pointer-events-auto size-7 p-0 transition-colors focus:outline-none"
                    >
                      {showPassword ? (
                        <EyeOff aria-hidden="true" className="size-4" />
                      ) : (
                        <Eye aria-hidden="true" className="size-4" />
                      )}
                    </Button>
                  </div>
                )}
              </div>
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
            <div className="relative">
              <FormControl>
                <Input
                  type={showPassword ? "text" : "password"}
                  isError={isError}
                  className={cn(showToggle && "pr-10", className)}
                  {...props}
                  {...field}
                  value={field.value ?? ""}
                />
              </FormControl>
              {showToggle && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  tabIndex={-1}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-foreground-muted hover:text-foreground absolute top-1/2 right-2 size-7 -translate-y-1/2 p-0 transition-colors focus:outline-none"
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" className="size-4" />
                  ) : (
                    <Eye aria-hidden="true" className="size-4" />
                  )}
                </Button>
              )}
            </div>
            {description && <FormDescription>{description}</FormDescription>}
            <FormError />
          </FormItem>
        );
      }}
    />
  );
}
