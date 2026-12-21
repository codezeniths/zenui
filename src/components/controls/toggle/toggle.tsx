"use client";

import * as TogglePrimitive from "@radix-ui/react-toggle";

import { cn } from "#lib/cn";

import type { ToggleProps } from "./types";
import { toggleVariants } from "./toggle.variants";

/**
 * Two-state pressed toggle button primitive built on Radix UI Toggle.
 */
export function Toggle({
  ref,
  className,
  variant = "default",
  size = "default",
  shape = "default",
  ...props
}: ToggleProps) {
  return (
    <TogglePrimitive.Root
      ref={ref}
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, shape }), className)}
      {...props}
    />
  );
}
