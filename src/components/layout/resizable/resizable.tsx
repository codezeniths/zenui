"use client";

import * as ResizablePrimitive from "react-resizable-panels";

import { cn } from "#lib/cn";

import type {
  ResizableHandleProps,
  ResizablePanelGroupProps,
  ResizablePanelProps,
} from "./types";
import { resizableHandleVariants } from "./resizable.variants";

/**
 * Resizable split-pane layout primitives built on `react-resizable-panels`.
 */
export function ResizablePanelGroup({
  orientation,
  direction,
  className,
  ...props
}: ResizablePanelGroupProps) {
  const resolvedOrientation = orientation ?? direction ?? "horizontal";

  return (
    <ResizablePrimitive.Group
      data-slot="resizable-panel-group"
      orientation={resolvedOrientation}
      className={cn(
        "flex h-full w-full",
        resolvedOrientation === "vertical" ? "flex-col" : "flex-row",
        className,
      )}
      {...props}
    />
  );
}

export function ResizablePanel({ className, ...props }: ResizablePanelProps) {
  return (
    <ResizablePrimitive.Panel
      data-slot="resizable-panel"
      className={cn(className)}
      {...props}
    />
  );
}

export function ResizableHandle({
  withHandle = false,
  className,
  ...props
}: ResizableHandleProps) {
  return (
    <ResizablePrimitive.Separator
      data-slot="resizable-handle"
      className={cn(resizableHandleVariants(), className)}
      {...props}
    >
      {withHandle ? (
        <div
          data-slot="resizable-grip"
          className="z-raised bg-control hover:bg-primary-ink flex h-6 w-1 shrink-0 rounded-full transition-colors duration-150 aria-[orientation=horizontal]:h-1 aria-[orientation=horizontal]:w-6"
        />
      ) : null}
    </ResizablePrimitive.Separator>
  );
}
