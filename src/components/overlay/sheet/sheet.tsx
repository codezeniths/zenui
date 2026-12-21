"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import type * as React from "react";
import { X } from "lucide-react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  SheetBodyProps,
  SheetCloseProps,
  SheetContentProps,
  SheetDescriptionProps,
  SheetFooterProps,
  SheetHeaderProps,
  SheetTitleProps,
} from "./types";
import { sheetOverlayVariants, sheetVariants } from "./sheet.variants";

/**
 * Edge-anchored slide-over dialog primitive built on Radix UI Dialog.
 */
export function Sheet({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="sheet" {...props} />;
}

export function SheetTrigger({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

export function SheetClose({ className, children, ...props }: SheetCloseProps) {
  return (
    <DialogPrimitive.Close
      data-slot="sheet-close"
      className={className}
      {...props}
    >
      {children}
    </DialogPrimitive.Close>
  );
}

export function SheetPortal({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

export function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(sheetOverlayVariants(), className)}
      {...props}
    />
  );
}

export function SheetContent({
  side = "right",
  size = "md",
  variant = "default",
  showCloseButton = true,
  portal = true,
  className,
  children,
  ...props
}: SheetContentProps) {
  const content = (
    <DialogPrimitive.Content
      data-slot="sheet-content"
      data-side={side}
      data-variant={variant}
      className={cn(sheetVariants({ side, size, variant }), className)}
      {...props}
    >
      {children}

      {showCloseButton ? (
        <DialogPrimitive.Close
          data-slot="sheet-close"
          data-variant="icon"
          aria-label="Close"
          className="z-raised text-dialog-foreground-muted hover:text-dialog-foreground hover:bg-highlight focus-visible:outline-halo absolute top-4 right-4 inline-flex size-7 cursor-pointer items-center justify-center rounded-lg transition-colors focus-visible:outline-2"
        >
          <X aria-hidden="true" className="size-4" />
          <Typography as="span" className="sr-only">
            Close
          </Typography>
        </DialogPrimitive.Close>
      ) : null}
    </DialogPrimitive.Content>
  );

  if (!portal) {
    return (
      <>
        <SheetOverlay />
        {content}
      </>
    );
  }

  return (
    <SheetPortal>
      <SheetOverlay />
      {content}
    </SheetPortal>
  );
}

export function SheetHeader({ className, ...props }: SheetHeaderProps) {
  return (
    <div
      data-slot="sheet-header"
      className={cn(
        "border-line flex shrink-0 flex-col gap-1.5 border-b p-6 pr-12 text-left",
        className,
      )}
      {...props}
    />
  );
}

export function SheetBody({ className, ...props }: SheetBodyProps) {
  return (
    <div
      data-slot="sheet-body"
      className={cn(
        "flex-1 space-y-6 overflow-y-auto p-6 focus:outline-none",
        className,
      )}
      {...props}
    />
  );
}

export function SheetFooter({ className, ...props }: SheetFooterProps) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn(
        "border-line bg-dialog-inset mt-auto flex shrink-0 flex-row items-center justify-end gap-3 border-t p-4 sm:p-6",
        className,
      )}
      {...props}
    />
  );
}

export function SheetTitle({ className, ...props }: SheetTitleProps) {
  return (
    <DialogPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "text-dialog-foreground font-sans text-lg leading-snug font-semibold",
        className,
      )}
      {...props}
    />
  );
}

export function SheetDescription({
  className,
  ...props
}: SheetDescriptionProps) {
  return (
    <DialogPrimitive.Description
      data-slot="sheet-description"
      className={cn(
        "text-dialog-foreground-muted font-sans text-sm leading-relaxed",
        className,
      )}
      {...props}
    />
  );
}
