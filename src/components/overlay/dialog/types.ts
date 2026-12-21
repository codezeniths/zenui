import type * as DialogPrimitive from "@radix-ui/react-dialog";
import type * as React from "react";

export type DialogSize = "sm" | "md" | "lg" | "xl" | "full";
export type DialogVariant = "default" | "tinted";
export type DialogScrollMode = "standard" | "scrollable";

export type DialogProps = React.ComponentProps<typeof DialogPrimitive.Root>;
export type DialogTriggerProps = React.ComponentProps<
  typeof DialogPrimitive.Trigger
>;
export type DialogPortalProps = React.ComponentProps<
  typeof DialogPrimitive.Portal
>;
export type DialogOverlayProps = React.ComponentProps<
  typeof DialogPrimitive.Overlay
>;

export interface DialogContentProps extends React.ComponentProps<
  typeof DialogPrimitive.Content
> {
  size?: DialogSize | undefined;
  variant?: DialogVariant | undefined;
  scrollMode?: DialogScrollMode | undefined;
  showCloseButton?: boolean | undefined;
  /**
   * Whether to portal dialog content to document.body.
   * Set to false for headless testing or custom container rendering.
   * @defaultValue true
   */
  portal?: boolean | undefined;
}

export type DialogHeaderProps = React.ComponentProps<"div">;

export interface DialogFooterProps extends React.ComponentProps<"div"> {
  showCloseButton?: boolean | undefined;
}

export type DialogTitleProps = React.ComponentProps<
  typeof DialogPrimitive.Title
>;

export type DialogDescriptionProps = React.ComponentProps<
  typeof DialogPrimitive.Description
>;

export type DialogCloseProps = React.ComponentProps<
  typeof DialogPrimitive.Close
>;
