import { cn } from "#lib/cn";

import type { IconProps } from "./types";
import { iconVariants } from "./icon.variants";

/**
 * Standardized icon frame primitive applying shared sizing, semantic ink
 * colors, and optional container frames to any SVG or Lucide icon.
 */
export function Icon({
  size = "md",
  color = "inherit",
  frame = "plain",
  title,
  className,
  children,
  ...props
}: IconProps) {
  return (
    <div
      data-slot="icon"
      data-frame={frame}
      data-color={color}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={cn(iconVariants({ size, color, frame }), className)}
      {...props}
    >
      {children}
    </div>
  );
}
