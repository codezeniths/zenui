import type * as DialogPrimitive from "@radix-ui/react-dialog";
import type * as React from "react";

export type SheetSide = "top" | "bottom" | "left" | "right";
export type SheetSize = "sm" | "md" | "lg" | "xl" | "full";
export type SheetVariant = "default" | "tinted";

export interface SheetContentProps extends React.ComponentProps<
  typeof DialogPrimitive.Content
> {
  side?: SheetSide | undefined;
  size?: SheetSize | undefined;
  variant?: SheetVariant | undefined;
  showCloseButton?: boolean | undefined;
  /** Portals sheet content to `document.body` when true. @defaultValue true */
  portal?: boolean | undefined;
}

export type SheetHeaderProps = React.ComponentProps<"div">;
export type SheetBodyProps = React.ComponentProps<"div">;
export type SheetFooterProps = React.ComponentProps<"div">;
export type SheetTitleProps = React.ComponentProps<
  typeof DialogPrimitive.Title
>;
export type SheetDescriptionProps = React.ComponentProps<
  typeof DialogPrimitive.Description
>;
export type SheetCloseProps = React.ComponentProps<
  typeof DialogPrimitive.Close
>;
