"use client";

import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";

import { cn } from "#lib/cn";

import type {
  ScrollAreaCornerProps,
  ScrollAreaProps,
  ScrollAreaThumbProps,
  ScrollAreaViewportProps,
  ScrollBarProps,
} from "./types";
import { scrollBarVariants } from "./scrollable.variants";

export function ScrollAreaViewport({
  className,
  children,
  ...props
}: ScrollAreaViewportProps) {
  return (
    <ScrollAreaPrimitive.Viewport
      data-slot="scroll-area-viewport"
      className={cn(
        "focus-visible:outline-halo size-full rounded-md outline-none focus-visible:outline-1",
        className,
      )}
      {...props}
    >
      {children}
    </ScrollAreaPrimitive.Viewport>
  );
}

export function ScrollAreaThumb({ className, ...props }: ScrollAreaThumbProps) {
  return (
    <ScrollAreaPrimitive.ScrollAreaThumb
      data-slot="scroll-area-thumb"
      className={cn(
        "bg-line hover:bg-control relative flex-1 rounded-full transition-colors duration-150",
        className,
      )}
      {...props}
    />
  );
}

export function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: ScrollBarProps) {
  const resolvedOrientation = orientation ?? "vertical";

  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      data-slot="scroll-area-scrollbar"
      data-orientation={resolvedOrientation}
      orientation={resolvedOrientation}
      className={cn(
        scrollBarVariants({ orientation: resolvedOrientation }),
        className,
      )}
      {...props}
    >
      <ScrollAreaThumb />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  );
}

export function ScrollAreaCorner({
  className,
  ...props
}: ScrollAreaCornerProps) {
  return (
    <ScrollAreaPrimitive.Corner
      data-slot="scroll-area-corner"
      className={cn(className)}
      {...props}
    />
  );
}

/**
 * Custom styled scrolling region built on Radix UI ScrollArea.
 */
export function ScrollArea({
  className,
  children,
  scrollbarClassName,
  onScroll,
  ...props
}: ScrollAreaProps) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative overflow-hidden", className)}
      {...props}
    >
      <ScrollAreaViewport onScroll={onScroll}>{children}</ScrollAreaViewport>
      <ScrollBar className={scrollbarClassName} />
      <ScrollAreaCorner />
    </ScrollAreaPrimitive.Root>
  );
}
