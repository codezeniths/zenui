import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";

import { cn } from "#lib/cn";

import type { AspectRatioProps } from "./types";
import { getAspectRatioPreset } from "./aspect-ratio.variants";

/**
 * Responsive aspect ratio container built on Radix UI AspectRatio with standard presets.
 */
export function AspectRatio({
  ratio,
  preset,
  className,
  ...props
}: AspectRatioProps) {
  const resolvedRatio = preset
    ? getAspectRatioPreset(preset)
    : (ratio ?? 16 / 9);

  return (
    <AspectRatioPrimitive.Root
      data-slot="aspect-ratio"
      ratio={resolvedRatio}
      className={cn(className)}
      {...props}
    />
  );
}
