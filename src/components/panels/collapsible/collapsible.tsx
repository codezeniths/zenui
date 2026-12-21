"use client";

import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";

import { cn } from "#lib/cn";

import type {
  CollapsibleContentProps,
  CollapsibleProps,
  CollapsibleTriggerProps,
} from "./types";

/**
 * Single-panel expandable disclosure primitive built on Radix UI Collapsible.
 */
export function Collapsible({ className, ...props }: CollapsibleProps) {
  return (
    <CollapsiblePrimitive.Root
      data-slot="collapsible"
      className={cn("w-full", className)}
      {...props}
    />
  );
}

/**
 * Interactive control toggling disclosure panel visibility.
 */
export function CollapsibleTrigger({
  asChild = false,
  className,
  ...props
}: CollapsibleTriggerProps) {
  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      asChild={asChild}
      className={cn(
        asChild
          ? "focus-visible:outline-halo cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-1 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
          : "focus-visible:outline-halo inline-flex cursor-pointer items-center justify-between text-sm font-medium transition-colors select-none focus-visible:outline-2 focus-visible:outline-offset-1 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Expandable panel container with CSS keyframe animation integration.
 */
export function CollapsibleContent({
  className,
  ...props
}: CollapsibleContentProps) {
  return (
    <CollapsiblePrimitive.Content
      data-slot="collapsible-content"
      className={cn(
        "data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden transition-all",
        className,
      )}
      {...props}
    />
  );
}
