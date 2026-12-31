"use client";

import { type ChangeEvent, useId, useState } from "react";

import { cn } from "#lib/cn";
import { FloatingLabelShell } from "#components/_shared/inputs";
import { Typography } from "#components/primitives/typography";

import type { FloatingLabelTextareaProps, TextareaProps } from "./types";
import { textareaVariants } from "./textarea.variants";

/**
 * Multi-line text area primitive supporting variants, resize modes,
 * error states, and optional character count readouts.
 */
export function Textarea({
  ref,
  variant = "default",
  shape,
  size,
  resize = "vertical",
  isError = false,
  showCount = false,
  maxLength,
  wrapperClassName,
  className,
  value,
  defaultValue,
  onChange,
  "aria-invalid": ariaInvalid,
  ...props
}: TextareaProps) {
  const hasError = isError || ariaInvalid === true || ariaInvalid === "true";
  const resolvedShape =
    shape ?? (variant === "unstyled" ? "unstyled" : "rounded");
  const resolvedSize = size ?? (variant === "unstyled" ? "unstyled" : "md");

  const initialCount =
    typeof value === "string"
      ? value.length
      : typeof defaultValue === "string"
        ? defaultValue.length
        : 0;

  const [charCount, setCharCount] = useState(initialCount);

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    if (value === undefined && (showCount || maxLength !== undefined)) {
      setCharCount(e.target.value.length);
    }
    onChange?.(e);
  };

  const textareaElement = (
    <textarea
      ref={ref}
      data-slot="textarea"
      data-variant={variant}
      aria-invalid={hasError ? "true" : undefined}
      maxLength={maxLength}
      value={value}
      defaultValue={defaultValue}
      onChange={handleChange}
      className={cn(
        textareaVariants({
          variant,
          shape: resolvedShape,
          size: resolvedSize,
          resize,
        }),
        hasError &&
          "border-destructive focus-visible:border-destructive focus-visible:ring-destructive text-destructive-ink placeholder:text-destructive-ink",
        className,
      )}
      {...props}
    />
  );

  if (showCount || maxLength !== undefined) {
    const currentLength = typeof value === "string" ? value.length : charCount;
    return (
      <div className={cn("relative w-full", wrapperClassName)}>
        {textareaElement}
        <Typography<"div">
          as="div"
          data-slot="textarea-character-count"
          className="text-caption text-foreground-muted mt-1 flex justify-end"
        >
          {maxLength !== undefined
            ? currentLength + " / " + maxLength
            : currentLength}
        </Typography>
      </div>
    );
  }

  return textareaElement;
}

/**
 * Standalone textarea with an accessible floating label powered by the shared
 * `FloatingLabelShell` in `inputs/_shared`. Works directly without `Field`,
 * and matches `FloatingField` and `FloatingLabelInput` behavior.
 */
export function FloatingLabelTextarea({
  ref,
  id,
  label,
  required = false,
  containerClassName,
  labelClassName,
  variant = "default",
  shape = "rounded",
  size = "md",
  resize = "vertical",
  placeholder,
  isError = false,
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: FloatingLabelTextareaProps) {
  const generatedId = useId();
  const textareaId = id || generatedId;
  const hasError = isError || ariaInvalid === true || ariaInvalid === "true";
  const resolvedPlaceholder =
    placeholder ?? (typeof label === "string" ? label : " ");

  return (
    <FloatingLabelShell
      label={label}
      htmlFor={textareaId}
      required={required}
      isInvalid={hasError}
      labelClassName={labelClassName}
      className={containerClassName}
    >
      <Textarea
        ref={ref}
        id={textareaId}
        variant={variant}
        shape={shape}
        size={size}
        resize={resize}
        placeholder={resolvedPlaceholder}
        isError={hasError}
        aria-invalid={ariaInvalid}
        className={className}
        {...props}
      />
    </FloatingLabelShell>
  );
}
