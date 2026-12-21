"use client";

import type * as React from "react";
import { Drawer as DrawerPrimitive } from "vaul";

import { cn } from "#lib/cn";

import type {
  DrawerBodyProps,
  DrawerContentProps,
  DrawerDescriptionProps,
  DrawerFooterProps,
  DrawerHandleProps,
  DrawerHeaderProps,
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

/**
 * Draggable edge drawer primitive built on Vaul with swipe gestures and background scaling.
 */
export function Drawer({
  shouldScaleBackground = true,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Root>) {
  return (
    <DrawerPrimitive.Root
      data-slot="drawer"
      shouldScaleBackground={shouldScaleBackground}
      {...props}
    />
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
  portal = true,
  className,
  children,
  ...props
}: DrawerContentProps) {
  const content = (
    <DrawerPrimitive.Content
      data-slot="drawer-content"
      data-direction={direction}
      data-variant={variant}
      className={cn(drawerContentVariants({ direction, variant }), className)}
      {...props}
    >
      {showHandle && direction === "bottom" ? <DrawerHandle /> : null}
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
