import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { useId } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type { SeparatorProps } from "./types";
import { separatorVariants } from "./separator.variants";

function GradientRule({
  orientation,
}: {
  orientation: "horizontal" | "vertical";
}) {
  const id = useId();
  const isVertical = orientation === "vertical";

  return (
    <svg
      aria-hidden="true"
      preserveAspectRatio="none"
      className="pointer-events-none block size-full"
    >
      <defs>
        <linearGradient
          id={id}
          x1="0%"
          y1="0%"
          x2={isVertical ? "0%" : "100%"}
          y2={isVertical ? "100%" : "0%"}
        >
          <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
          <stop offset="50%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/**
 * Visual and semantic rule divider built on Radix UI Separator with optional
 * centered text label support.
 */
export function Separator({
  orientation = "horizontal",
  decorative = true,
  variant = "default",
  label,
  className,
  labelClassName,
  children,
  ...props
}: SeparatorProps) {
  const content = label ?? children;
  const resolvedOrientation =
    orientation === "vertical" ? "vertical" : "horizontal";
  const isGradient = variant === "gradient";

  if (content && resolvedOrientation === "horizontal") {
    return (
      <div
        data-slot="separator-wrapper"
        className={cn("flex w-full items-center select-none", className)}
      >
        <SeparatorPrimitive.Root
          data-slot="separator"
          data-variant={variant}
          decorative={decorative}
          orientation="horizontal"
          className={cn(
            "flex-1",
            separatorVariants({ orientation: "horizontal", variant }),
          )}
          {...props}
        >
          {isGradient ? <GradientRule orientation="horizontal" /> : null}
        </SeparatorPrimitive.Root>
        <Typography<"span">
          as="span"
          data-slot="separator-label"
          className={cn(
            "text-foreground-muted shrink-0 px-3 font-sans text-xs select-none",
            labelClassName,
          )}
        >
          {content}
        </Typography>
        <SeparatorPrimitive.Root
          data-slot="separator"
          data-variant={variant}
          decorative={decorative}
          orientation="horizontal"
          className={cn(
            "flex-1",
            separatorVariants({ orientation: "horizontal", variant }),
          )}
          {...props}
        >
          {isGradient ? <GradientRule orientation="horizontal" /> : null}
        </SeparatorPrimitive.Root>
      </div>
    );
  }

  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      data-variant={variant}
      decorative={decorative}
      orientation={resolvedOrientation}
      className={cn(
        separatorVariants({ orientation: resolvedOrientation, variant }),
        className,
      )}
      {...props}
    >
      {isGradient ? <GradientRule orientation={resolvedOrientation} /> : null}
    </SeparatorPrimitive.Root>
  );
}
