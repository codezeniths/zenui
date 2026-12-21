"use client";

import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  TooltipAppearance,
  TooltipArrowProps,
  TooltipContentProps,
  TooltipVariant,
} from "./types";
import { tooltipArrowVariants, tooltipVariants } from "./tooltip.variants";

const TooltipAppearanceContext = React.createContext<{
  variant: TooltipVariant;
  appearance: TooltipAppearance;
}>({
  variant: "default",
  appearance: "surface",
});

/**
 * Context provider managing global tooltip hover and skip delays.
 */
export function TooltipProvider({
  delayDuration = 200,
  skipDelayDuration = 300,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      skipDelayDuration={skipDelayDuration}
      {...props}
    />
  );
}

/**
 * Accessible floating tooltip built on Radix UI Tooltip.
 */
export function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />;
}

export function TooltipTrigger({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

export function TooltipPortal({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Portal>) {
  return <TooltipPrimitive.Portal data-slot="tooltip-portal" {...props} />;
}

export function TooltipArrow({
  variant: explicitVariant,
  appearance: explicitAppearance,
  arrowVariant = "triangle",
  width,
  height,
  className,
  asChild,
  children,
  ...props
}: TooltipArrowProps) {
  const ctx = React.useContext(TooltipAppearanceContext);
  const variant = explicitVariant ?? ctx.variant;
  const appearance = explicitAppearance ?? ctx.appearance;

  if (asChild) {
    return (
      <TooltipPrimitive.Arrow
        data-slot="tooltip-arrow"
        asChild
        className={className}
        {...props}
      >
        {children}
      </TooltipPrimitive.Arrow>
    );
  }

  const resolvedWidth =
    width ??
    (arrowVariant === "polygon" ? 14 : arrowVariant === "minimal" ? 8 : 12);
  const resolvedHeight =
    height ??
    (arrowVariant === "polygon" ? 7 : arrowVariant === "minimal" ? 4 : 6);

  return (
    <TooltipPrimitive.Arrow
      data-slot="tooltip-arrow"
      data-variant={variant}
      data-appearance={appearance}
      asChild
      width={resolvedWidth}
      height={resolvedHeight}
      className={cn(tooltipArrowVariants({ variant, appearance }), className)}
      {...props}
    >
      {arrowVariant === "polygon" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 14 7"
          className="z-raised pointer-events-none relative block overflow-visible"
        >
          <rect
            data-slot="tooltip-arrow-seam-blocker"
            x="-0.5"
            y="-3"
            width="15"
            height="4"
            stroke="none"
          />
          <polygon points="0,0 14,0 7,7" stroke="none" />
          <path
            d="M0,0 L7,7 L14,0"
            fill="none"
            vectorEffect="non-scaling-stroke"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : arrowVariant === "curved" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 30 10"
          className="z-raised pointer-events-none relative block overflow-visible"
        >
          <rect
            data-slot="tooltip-arrow-seam-blocker"
            x="-0.5"
            y="-4"
            width="31"
            height="5.5"
            stroke="none"
          />
          <polygon points="0,0 30,0 15,10" stroke="none" />
          <path
            d="M0,0 C6,0 11,5 15,9 C19,5 24,0 30,0"
            fill="none"
            vectorEffect="non-scaling-stroke"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : arrowVariant === "minimal" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 8 4"
          className="z-raised pointer-events-none relative block overflow-visible"
        >
          <rect
            data-slot="tooltip-arrow-seam-blocker"
            x="-0.5"
            y="-2.5"
            width="9"
            height="3.5"
            stroke="none"
          />
          <polygon points="0,0 8,0 4,4" stroke="none" />
          <path
            d="M0,0 L4,4 L8,0"
            fill="none"
            vectorEffect="non-scaling-stroke"
            strokeWidth={1.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 30 10"
          className="z-raised pointer-events-none relative block overflow-visible"
        >
          <rect
            data-slot="tooltip-arrow-seam-blocker"
            x="-0.5"
            y="-4"
            width="31"
            height="5.5"
            stroke="none"
          />
          <polygon points="0,0 30,0 15,10" stroke="none" />
          <path
            d="M0,0 L15,10 L30,0"
            fill="none"
            vectorEffect="non-scaling-stroke"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </TooltipPrimitive.Arrow>
  );
}

export function TooltipContent({
  sideOffset = 6,
  variant = "default",
  appearance = "surface",
  kbd,
  showArrow = true,
  arrowVariant = "triangle",
  arrowProps,
  portal = true,
  className,
  children,
  ...props
}: TooltipContentProps) {
  const hasExplicitArrow = React.Children.toArray(children).some(
    (child) =>
      React.isValidElement(child) &&
      (child.type === TooltipArrow ||
        (child.props as { "data-slot"?: string })?.["data-slot"] ===
          "tooltip-arrow"),
  );

  const shouldRenderArrow = showArrow && !hasExplicitArrow;
  const kbdTone =
    appearance === "tint" && variant !== "default" && variant !== "surface"
      ? "border-line bg-popover text-popover-foreground"
      : variant === "default"
        ? "border-line bg-popover-inset text-tooltip-foreground-muted"
        : "border-line bg-inset text-foreground-muted";

  const content = (
    <TooltipAppearanceContext.Provider value={{ variant, appearance }}>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        data-variant={variant}
        data-appearance={appearance}
        sideOffset={sideOffset}
        className={cn(tooltipVariants({ variant, appearance }), className)}
        {...props}
      >
        {children}
        {kbd ? (
          <Typography
            as="kbd"
            data-slot="tooltip-kbd"
            className={cn(
              "rounded-2xs text-fineprint ml-1.5 inline-flex items-center border px-1 py-0.5 font-mono leading-none",
              kbdTone,
            )}
          >
            {kbd}
          </Typography>
        ) : null}
        {shouldRenderArrow ? (
          <TooltipArrow
            variant={variant}
            appearance={appearance}
            arrowVariant={arrowVariant}
            {...arrowProps}
          />
        ) : null}
      </TooltipPrimitive.Content>
    </TooltipAppearanceContext.Provider>
  );

  if (!portal) {
    return content;
  }

  return <TooltipPortal>{content}</TooltipPortal>;
}
