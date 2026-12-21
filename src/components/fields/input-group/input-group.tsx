"use client";

import type * as React from "react";
import { X } from "lucide-react";

import { Input, type InputProps } from "#components/fields/input";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";

import type {
  InputGroupAddonProps,
  InputGroupClearProps,
  InputGroupPrefixProps,
  InputGroupProps,
  InputGroupSuffixProps,
} from "./types";
import {
  inputGroupAddonVariants,
  inputGroupVariants,
} from "./input-group.variants";

export function InputGroup({
  children,
  className,
  size = "md",
  shape = "rounded",
  isError = false,
  "aria-invalid": ariaInvalid,
  ...props
}: InputGroupProps) {
  const hasError = isError || ariaInvalid === true || ariaInvalid === "true";

  return (
    <div
      role="group"
      data-slot="input-group"
      data-invalid={hasError ? "true" : undefined}
      className={cn(
        inputGroupVariants({ size, shape }),
        hasError && "border-destructive ring-destructive",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function InputGroupPrefix({
  children,
  className,
  ...props
}: InputGroupPrefixProps) {
  return (
    <div
      data-slot="input-group-prefix"
      className={cn(
        "text-caption text-field-foreground-muted flex shrink-0 items-center justify-center pr-1 pl-3 select-none [&>svg]:size-4",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function InputGroupSuffix({
  children,
  className,
  ...props
}: InputGroupSuffixProps) {
  return (
    <div
      data-slot="input-group-suffix"
      className={cn(
        "text-caption text-field-foreground-muted flex shrink-0 items-center justify-center pr-3 pl-1 select-none [&>svg]:size-4",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function InputGroupAddon({
  children,
  className,
  align = "start",
  ...props
}: InputGroupAddonProps) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function InputGroupClearButton({
  className,
  onClear,
  onClick,
  ...props
}: InputGroupClearProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (onClear) {
      onClear();
    } else {
      const group = e.currentTarget.closest('[data-slot="input-group"]');
      const input = group?.querySelector("input");
      if (input) {
        input.value = "";
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
        input.focus();
      }
    }
  };

  return (
    <Button
      variant="unstyled"
      size="unstyled"
      type="button"
      data-slot="input-group-clear"
      aria-label="Clear input value"
      tabIndex={-1}
      onClick={handleClick}
      className={cn(
        "text-field-foreground-muted hover:bg-highlight hover:text-field-foreground mr-2.5 flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-xs transition-colors focus-visible:outline-none",
        className,
      )}
      {...props}
    >
      <X aria-hidden="true" className="size-3.5" />
    </Button>
  );
}

export function InputGroupControl({ ref, className, ...props }: InputProps) {
  return (
    <Input
      ref={ref}
      variant="flush"
      className={cn("flex-1 px-3 shadow-none focus-visible:ring-0", className)}
      {...props}
    />
  );
}
