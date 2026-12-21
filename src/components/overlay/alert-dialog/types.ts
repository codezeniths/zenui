import type * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import type * as React from "react";

import type { ButtonProps } from "#components/primitives/button";

export type AlertDialogSize = "default" | "sm" | "lg";
export type AlertDialogVariant =
  "default" | "success" | "warning" | "info" | "destructive";

export type AlertDialogProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Root
>;
export type AlertDialogTriggerProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Trigger
>;
export type AlertDialogPortalProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Portal
>;
export type AlertDialogOverlayProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Overlay
>;
export type AlertDialogHeaderProps = React.ComponentProps<"div">;
export type AlertDialogFooterProps = React.ComponentProps<"div">;
export type AlertDialogTitleProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Title
>;
export type AlertDialogDescriptionProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Description
>;

export interface AlertDialogContentProps extends React.ComponentProps<
  typeof AlertDialogPrimitive.Content
> {
  size?: AlertDialogSize | undefined;
  variant?: AlertDialogVariant | undefined;
  /**
   * Whether to portal the dialog content to document body.
   * Set to false for headless testing or in-place canvas rendering.
   * @defaultValue true
   */
  portal?: boolean | undefined;
}

export interface AlertDialogMediaProps extends React.ComponentProps<"div"> {
  variant?: AlertDialogVariant | undefined;
}

export type AlertDialogActionProps = ButtonProps;
export type AlertDialogCancelProps = ButtonProps;
