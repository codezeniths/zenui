"use client";

import * as React from "react";
import { ChevronUp } from "lucide-react";
import { Drawer as DrawerPrimitive } from "vaul";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  DrawerBodyProps,
  DrawerContentProps,
  DrawerDescriptionProps,
  DrawerExpandContextValue,
  DrawerExpandedProps,
  DrawerFooterProps,
  DrawerHandleProps,
  DrawerHeaderProps,
  DrawerPeekProps,
  DrawerProps,
  DrawerTitleProps,
} from "./types";
import {
  drawerContentVariants,
  drawerHandleVariants,
  drawerOverlayVariants,
} from "./drawer.variants";

// SSR guard: Vaul reads document.body.style in useScaleBackground during SSR.
interface MockElementStub {
  setAttribute: () => void;
  appendChild: () => void;
  styleSheet: { cssText: string };
}

interface MockDocumentStub {
  body: { style: Record<string, string> };
  head: { appendChild: () => void };
  getElementsByTagName: () => Array<{ appendChild: () => void }>;
  createElement: () => MockElementStub;
  createTextNode: () => Record<string, never>;
}

const runtimeGlobal = globalThis as unknown as {
  document?: MockDocumentStub;
};

if (
  typeof runtimeGlobal !== "undefined" &&
  typeof runtimeGlobal.document === "undefined"
) {
  const mockHead = { appendChild: () => {} };
  runtimeGlobal.document = {
    body: { style: {} },
    head: mockHead,
    getElementsByTagName: () => [mockHead],
    createElement: () => ({
      setAttribute: () => {},
      appendChild: () => {},
      styleSheet: { cssText: "" },
    }),
    createTextNode: () => ({}),
  };
}

const DEFAULT_EXPAND_SNAP_POINTS: Array<number | string> = ["340px", 1];

const DrawerExpandContext =
  React.createContext<DrawerExpandContextValue | null>(null);

export function useDrawerExpand(): DrawerExpandContextValue | null {
  return React.useContext(DrawerExpandContext);
}

/**
 * Draggable edge drawer primitive built on Vaul with swipe gestures, background
 * scaling, and optional smooth snap-point expansion (`expandable`).
 */
export function Drawer({
  shouldScaleBackground = true,
  expandable = false,
  defaultSnapPoint = "340px",
  snapPoints,
  activeSnapPoint: controlledSnapPoint,
  setActiveSnapPoint: controlledSetSnapPoint,
  children,
  ...props
}: DrawerProps) {
  const resolvedSnapPoints = expandable
    ? (snapPoints ?? DEFAULT_EXPAND_SNAP_POINTS)
    : snapPoints;

  const [internalSnapPoint, setInternalSnapPoint] = React.useState<
    number | string | null
  >(defaultSnapPoint);

  const snapPoint =
    controlledSnapPoint !== undefined ? controlledSnapPoint : internalSnapPoint;

  const setSnapPoint = React.useCallback(
    (point: number | string | null) => {
      if (controlledSetSnapPoint) {
        controlledSetSnapPoint(point);
      } else {
        setInternalSnapPoint(point);
      }
    },
    [controlledSetSnapPoint],
  );

  const isExpanded = snapPoint === 1 || snapPoint === "100%";

  const setIsExpanded = React.useCallback(
    (expanded: boolean) => {
      const collapsedPoint =
        resolvedSnapPoints?.[0] ?? defaultSnapPoint ?? "340px";
      setSnapPoint(expanded ? 1 : collapsedPoint);
    },
    [resolvedSnapPoints, defaultSnapPoint, setSnapPoint],
  );

  const contextValue = React.useMemo<DrawerExpandContextValue>(
    () => ({
      expandable,
      isExpanded,
      setIsExpanded,
      snapPoint,
      setSnapPoint,
    }),
    [expandable, isExpanded, setIsExpanded, snapPoint, setSnapPoint],
  );

  const rootProps = (
    expandable
      ? {
          ...props,
          direction: props.direction ?? "bottom",
          snapPoints: resolvedSnapPoints,
          activeSnapPoint: snapPoint,
          setActiveSnapPoint: setSnapPoint,
        }
      : {
          ...props,
          ...(snapPoints !== undefined ? { snapPoints } : {}),
          ...(controlledSnapPoint !== undefined
            ? { activeSnapPoint: controlledSnapPoint }
            : {}),
          ...(controlledSetSnapPoint !== undefined
            ? { setActiveSnapPoint: controlledSetSnapPoint }
            : {}),
        }
  ) as React.ComponentProps<typeof DrawerPrimitive.Root>;

  return (
    <DrawerExpandContext.Provider value={contextValue}>
      <DrawerPrimitive.Root
        data-slot="drawer"
        shouldScaleBackground={shouldScaleBackground}
        {...rootProps}
      >
        {children}
      </DrawerPrimitive.Root>
    </DrawerExpandContext.Provider>
  );
}

export function DrawerTrigger({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Trigger>) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}

export function DrawerPortal({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Portal>) {
  return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />;
}

export function DrawerClose({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Close>) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}

export function DrawerOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Overlay>) {
  return (
    <DrawerPrimitive.Overlay
      data-slot="drawer-overlay"
      className={cn(drawerOverlayVariants(), className)}
      {...props}
    />
  );
}

export function DrawerHandle({ className, ...props }: DrawerHandleProps) {
  return (
    <div
      data-slot="drawer-handle"
      aria-hidden="true"
      className={cn(drawerHandleVariants(), className)}
      {...props}
    />
  );
}

export function DrawerContent({
  direction = "bottom",
  variant = "default",
  showHandle = true,
  showExpandHint = true,
  portal = true,
  className,
  children,
  ...props
}: DrawerContentProps) {
  const expand = useDrawerExpand();
  const isExpandableBottom = Boolean(
    expand?.expandable && direction === "bottom",
  );

  const content = (
    <DrawerPrimitive.Content
      data-slot="drawer-content"
      data-direction={direction}
      data-variant={variant}
      data-expandable={isExpandableBottom ? "true" : undefined}
      data-expanded={
        isExpandableBottom ? (expand?.isExpanded ? "true" : "false") : undefined
      }
      className={cn(
        drawerContentVariants({ direction, variant }),
        isExpandableBottom && "max-h-dvh",
        className,
      )}
      {...props}
    >
      {isExpandableBottom ? (
        <div className="flex w-full shrink-0 flex-col items-center pt-1 pb-1">
          {showHandle ? <DrawerHandle className="my-2" /> : null}
          {showExpandHint && !expand?.isExpanded ? (
            <Button
              variant="ghost"
              size="xs"
              type="button"
              data-slot="drawer-expand-hint"
              onClick={() => expand?.setIsExpanded(true)}
              className="text-dialog-foreground-muted hover:text-dialog-foreground h-6 gap-1 px-2 text-xs"
            >
              <ChevronUp aria-hidden="true" className="size-3.5" />
              <Typography as="span" className="text-current">
                Swipe or tap to expand
              </Typography>
            </Button>
          ) : null}
        </div>
      ) : showHandle && direction === "bottom" ? (
        <DrawerHandle />
      ) : null}
      {children}
    </DrawerPrimitive.Content>
  );

  if (!portal) {
    return (
      <>
        <DrawerOverlay />
        {content}
      </>
    );
  }

  return (
    <DrawerPortal>
      <DrawerOverlay />
      {content}
    </DrawerPortal>
  );
}

export function DrawerPeek({ className, ...props }: DrawerPeekProps) {
  return (
    <div
      data-slot="drawer-peek"
      className={cn("w-full transition-all duration-300", className)}
      {...props}
    />
  );
}

export function DrawerExpanded({ className, ...props }: DrawerExpandedProps) {
  const expand = useDrawerExpand();
  const isCollapsed = Boolean(expand?.expandable && !expand.isExpanded);

  return (
    <div
      data-slot="drawer-expanded"
      data-expanded={
        expand?.expandable ? (expand.isExpanded ? "true" : "false") : undefined
      }
      className={cn(
        "border-line mt-4 w-full border-t pt-4 transition-all duration-300",
        isCollapsed && "opacity-60",
        className,
      )}
      {...props}
    />
  );
}

export function DrawerHeader({ className, ...props }: DrawerHeaderProps) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        "flex shrink-0 flex-col gap-1.5 p-6 pb-2 text-left",
        className,
      )}
      {...props}
    />
  );
}

export function DrawerBody({ className, ...props }: DrawerBodyProps) {
  return (
    <div
      data-slot="drawer-body"
      className={cn(
        "flex-1 space-y-4 overflow-y-auto px-6 py-4 focus:outline-none",
        className,
      )}
      {...props}
    />
  );
}

export function DrawerFooter({ className, ...props }: DrawerFooterProps) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn(
        "border-line bg-dialog-inset mt-auto flex shrink-0 flex-row items-center justify-end gap-3 border-t p-4 sm:p-6",
        className,
      )}
      {...props}
    />
  );
}

export function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn(
        "text-dialog-foreground font-sans text-lg leading-snug font-semibold",
        className,
      )}
      {...props}
    />
  );
}

export function DrawerDescription({
  className,
  ...props
}: DrawerDescriptionProps) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn(
        "text-dialog-foreground-muted font-sans text-sm leading-relaxed",
        className,
      )}
      {...props}
    />
  );
}
