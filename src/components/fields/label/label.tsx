import * as LabelPrimitive from "@radix-ui/react-label";
import type * as React from "react";

import { cn } from "#lib/cn";

import { type LabelVariantProps, labelVariants } from "./label.variants";

export interface LabelProps
  extends React.ComponentProps<typeof LabelPrimitive.Root>, LabelVariantProps {}

/**
 * Accessible form label primitive built on Radix UI Label with double-click
 * selection suppression, `asChild` support, and peer/group state reactivity.
 */
export function Label({
  className,
  variant = "default",
  size = "default",
  ...props
}: LabelProps) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(labelVariants({ variant, size }), className)}
      {...props}
    />
  );
}
