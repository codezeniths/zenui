import type * as React from "react";

import type { Drawer as DrawerPrimitive } from "vaul";

export type DrawerDirection = "bottom" | "top" | "left" | "right";
export type DrawerVariant = "default" | "tinted";

export interface DrawerContentProps extends React.ComponentProps<
  typeof DrawerPrimitive.Content
> {
  /** Edge of the screen the drawer animates from. @defaultValue "bottom" */
  direction?: DrawerDirection | undefined;
  /** Visual surface presentation tier. @defaultValue "default" */
  variant?: DrawerVariant | undefined;
  /** Displays the drag handle indicator on bottom drawers. @defaultValue true */
  showHandle?: boolean | undefined;
  /** Portals drawer content to `document.body` when true. @defaultValue true */
  portal?: boolean | undefined;
}

export type DrawerHeaderProps = React.ComponentProps<"div">;
export type DrawerBodyProps = React.ComponentProps<"div">;
export type DrawerFooterProps = React.ComponentProps<"div">;
export type DrawerTitleProps = React.ComponentProps<
  typeof DrawerPrimitive.Title
>;
export type DrawerDescriptionProps = React.ComponentProps<
  typeof DrawerPrimitive.Description
>;
export type DrawerHandleProps = React.ComponentProps<"div">;
