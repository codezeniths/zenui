"use client";

import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import * as React from "react";

import { Button, type ButtonVariant } from "#components/primitives/button";
import { cn } from "#lib/cn";

import type {
  AlertDialogActionProps,
  AlertDialogCancelProps,
  AlertDialogContentProps,
  AlertDialogDescriptionProps,
  AlertDialogFooterProps,
  AlertDialogHeaderProps,
  AlertDialogMediaProps,
  AlertDialogOverlayProps,
  AlertDialogPortalProps,
  AlertDialogProps,
  AlertDialogTitleProps,
  AlertDialogTriggerProps,
  AlertDialogVariant,
} from "./types";
import {
  alertDialogMediaVariants,
  alertDialogOverlayVariants,
  alertDialogVariants,
} from "./alert-dialog.variants";

const AlertDialogContext = React.createContext<AlertDialogVariant>("default");

const ACTION_VARIANT_MAP: Record<AlertDialogVariant, ButtonVariant> = {
  default: "primary",
  success: "success",
  warning: "warning",
  info: "info",
  destructive: "destructive",
};

const CANCEL_VARIANT_MAP: Record<AlertDialogVariant, ButtonVariant> = {
  default: "secondary",
  success: "success-tint",
  warning: "warning-tint",
  info: "info-tint",
  destructive: "destructive-tint",
};

export function AlertDialog(props: AlertDialogProps) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}

export function AlertDialogTrigger(props: AlertDialogTriggerProps) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  );
}

export function AlertDialogPortal(props: AlertDialogPortalProps) {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  );
}

export function AlertDialogOverlay({
  className,
  ...props
}: AlertDialogOverlayProps) {
  return (
    <AlertDialogPrimitive.Overlay
      data-slot="alert-dialog-overlay"
      className={cn(alertDialogOverlayVariants(), className)}
      {...props}
    />
  );
}

export function AlertDialogContent({
  size = "default",
  variant = "default",
  portal = true,
  className,
  children,
  ...props
}: AlertDialogContentProps) {
  const content = (
    <AlertDialogContext.Provider value={variant}>
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        data-variant={variant}
        className={cn(alertDialogVariants({ size }), className)}
        {...props}
      >
        {children}
      </AlertDialogPrimitive.Content>
    </AlertDialogContext.Provider>
  );

  if (!portal) {
    return (
      <>
        <AlertDialogOverlay />
        {content}
      </>
    );
  }

  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      {content}
    </AlertDialogPortal>
  );
}

export function AlertDialogHeader({
  className,
  ...props
}: AlertDialogHeaderProps) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn("flex flex-col gap-2 text-left", className)}
      {...props}
    />
  );
}

export function AlertDialogFooter({
  className,
  ...props
}: AlertDialogFooterProps) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        "border-line flex flex-col-reverse gap-2.5 border-t pt-2 sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    />
  );
}

export function AlertDialogMedia({
  variant: explicitVariant,
  className,
  ...props
}: AlertDialogMediaProps) {
  const contextVariant = React.useContext(AlertDialogContext);
  const variant = explicitVariant ?? contextVariant;
  return (
    <div
      data-slot="alert-dialog-media"
      data-variant={variant}
      className={cn(alertDialogMediaVariants({ variant }), className)}
      {...props}
    />
  );
}

export function AlertDialogTitle({
  className,
  ...props
}: AlertDialogTitleProps) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn(
        "text-dialog-foreground font-sans text-lg leading-snug font-semibold",
        className,
      )}
      {...props}
    />
  );
}

export function AlertDialogDescription({
  className,
  ...props
}: AlertDialogDescriptionProps) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn(
        "text-dialog-foreground-muted font-sans text-sm leading-relaxed text-pretty",
        className,
      )}
      {...props}
    />
  );
}

export function AlertDialogAction({
  variant: explicitVariant,
  size = "md",
  className,
  children,
  ...props
}: AlertDialogActionProps) {
  const contextVariant = React.useContext(AlertDialogContext);
  const variant = explicitVariant ?? ACTION_VARIANT_MAP[contextVariant];
  return (
    <AlertDialogPrimitive.Action asChild>
      <Button
        variant={variant}
        size={size}
        className={cn(className)}
        {...props}
      >
        {children}
      </Button>
    </AlertDialogPrimitive.Action>
  );
}

export function AlertDialogCancel({
  variant: explicitVariant,
  size = "md",
  className,
  children,
  ...props
}: AlertDialogCancelProps) {
  const contextVariant = React.useContext(AlertDialogContext);
  const variant = explicitVariant ?? CANCEL_VARIANT_MAP[contextVariant];
  return (
    <AlertDialogPrimitive.Cancel asChild>
      <Button
        variant={variant}
        size={size}
        className={cn(className)}
        {...props}
      >
        {children}
      </Button>
    </AlertDialogPrimitive.Cancel>
  );
}
