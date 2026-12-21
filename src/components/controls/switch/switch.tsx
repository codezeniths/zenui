"use client";

import * as SwitchPrimitive from "@radix-ui/react-switch";

import { cn } from "#lib/cn";

import { switchThumbVariants, switchVariants } from "./switch.variants";
import type { SwitchProps } from "./types";

export const SwitchThumb = SwitchPrimitive.Thumb;

/**
 * Accessible binary toggle switch built on Radix UI Switch with optional
 * checked/unchecked thumb icons.
 */
export function Switch({
  ref,
  size = "md",
  color = "primary",
  checkedIcon,
  uncheckedIcon,
  thumbClassName,
  className,
  ...props
}: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      ref={ref}
      data-slot="switch"
      className={cn(switchVariants({ size, color }), className)}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(switchThumbVariants({ size, color }), thumbClassName)}
      >
        {checkedIcon ? (
          <span
            aria-hidden="true"
            className="hidden items-center justify-center [[data-state=checked]_&]:flex"
          >
            {checkedIcon}
          </span>
        ) : null}
        {uncheckedIcon ? (
          <span
            aria-hidden="true"
            className="flex items-center justify-center [[data-state=checked]_&]:hidden"
          >
            {uncheckedIcon}
          </span>
        ) : null}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  );
}
