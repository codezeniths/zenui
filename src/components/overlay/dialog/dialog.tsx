"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  DialogCloseProps,
  DialogContentProps,
  DialogDescriptionProps,
  DialogFooterProps,
  DialogHeaderProps,
  DialogOverlayProps,
  DialogPortalProps,
  DialogProps,
  DialogTitleProps,
  DialogTriggerProps,
} from "./types";
import { dialogOverlayVariants, dialogVariants } from "./dialog.variants";

export function Dialog(props: DialogProps) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

export function DialogTrigger(props: DialogTriggerProps) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

export function DialogPortal(props: DialogPortalProps) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

export function DialogOverlay({ className, ...props }: DialogOverlayProps) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(dialogOverlayVariants(), className)}
      {...props}
    />
  );
}

export function DialogClose({
  className,
  children,
  asChild,
  ...props
}: DialogCloseProps) {
  const isDefaultIcon = !asChild && !children;
  return (
    <DialogPrimitive.Close
      data-slot="dialog-close"
      asChild={asChild}
      className={cn(
        isDefaultIcon &&
          "z-raised absolute top-4 right-4 inline-flex size-7 items-center justify-center rounded-lg " +
            "text-dialog-foreground-muted hover:text-dialog-foreground hover:bg-highlight transition-colors " +
            "focus-visible:outline-halo cursor-pointer focus-visible:outline-2",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <X aria-hidden="true" className="size-4" />
          <Typography<"span"> as="span" className="sr-only">
            Close
          </Typography>
        </>
      )}
    </DialogPrimitive.Close>
  );
}

export function DialogContent({
  size = "md",
  variant = "default",
  scrollMode = "standard",
  showCloseButton = true,
  portal = true,
  className,
  children,
  ...props
}: DialogContentProps) {
  const content = (
    <DialogPrimitive.Content
      data-slot="dialog-content"
      data-variant={variant}
      className={cn(dialogVariants({ size, variant, scrollMode }), className)}
      {...props}
    >
      {children}
      {showCloseButton && <DialogClose />}
    </DialogPrimitive.Content>
  );

  if (!portal) {
    return (
      <>
        <DialogOverlay />
        {content}
      </>
    );
  }

  return (
    <DialogPortal>
      <DialogOverlay />
      {content}
    </DialogPortal>
  );
}

export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-1.5 pr-6 text-left", className)}
      {...props}
    />
  );
}

export function DialogFooter({
  showCloseButton = false,
  className,
  children,
  ...props
}: DialogFooterProps) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "border-line flex flex-col-reverse gap-2.5 border-t pt-3 sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    >
      {showCloseButton && (
        <DialogPrimitive.Close asChild>
          <Button variant="outline">Close</Button>
        </DialogPrimitive.Close>
      )}
      {children}
    </div>
  );
}

export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        "text-dialog-foreground font-sans text-lg leading-snug font-semibold",
        className,
      )}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: DialogDescriptionProps) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-dialog-foreground-muted font-sans text-sm leading-relaxed text-pretty",
        className,
      )}
      {...props}
    />
  );
}
