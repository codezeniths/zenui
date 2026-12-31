"use client";

import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";

import { cn } from "#lib/cn";

import type {
  ToggleGroupContextValue,
  ToggleGroupItemProps,
  ToggleGroupProps,
} from "./types";
import { toggleVariants } from "./toggle.variants";

const ToggleGroupContext = React.createContext<ToggleGroupContextValue>({
  size: "default",
  variant: "default",
  shape: "default",
});

export function useToggleGroupContext() {
  return React.useContext(ToggleGroupContext);
}

/**
 * Toggle button group coordinating single or multiple active pressed items.
 */
export function ToggleGroup({
  ref,
  className,
  variant = "default",
  size = "default",
  shape = "default",
  disabled,
  children,
  ...props
}: ToggleGroupProps) {
  const contextValue = React.useMemo<ToggleGroupContextValue>(
    () => ({ variant, size, shape, disabled }),
    [variant, size, shape, disabled],
  );

  return (
    <ToggleGroupContext.Provider value={contextValue}>
      <ToggleGroupPrimitive.Root
        ref={ref}
        data-slot="toggle-group"
        disabled={disabled}
        className={cn(
          "inline-flex items-center gap-1 rounded-lg p-0.5",
          variant === "subtle" && "bg-inset border-line border",
          variant === "outline" && "border-line rounded-lg border p-1",
          className,
        )}
        {...props}
      >
        {children}
      </ToggleGroupPrimitive.Root>
    </ToggleGroupContext.Provider>
  );
}

export function ToggleGroupItem({
  ref,
  className,
  children,
  variant: explicitVariant,
  size: explicitSize,
  shape: explicitShape,
  disabled: explicitDisabled,
  ...props
}: ToggleGroupItemProps) {
  const context = useToggleGroupContext();

  const variant = explicitVariant ?? context.variant ?? "default";
  const size = explicitSize ?? context.size ?? "default";
  const shape = explicitShape ?? context.shape ?? "default";
  const disabled = explicitDisabled ?? context.disabled;

  return (
    <ToggleGroupPrimitive.Item
      ref={ref}
      data-slot="toggle-group-item"
      disabled={disabled}
      className={cn(toggleVariants({ variant, size, shape }), className)}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  );
}
