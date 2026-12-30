import type * as React from "react";

import type { Drawer as DrawerPrimitive } from "vaul";

export type DrawerDirection = "bottom" | "top" | "left" | "right";
export type DrawerVariant = "default" | "tinted";

export interface DrawerExpandContextValue {
  expandable: boolean;
  isExpanded: boolean;
  setIsExpanded: (expanded: boolean) => void;
  snapPoint: number | string | null;
  setSnapPoint: (point: number | string | null) => void;
}

export type DrawerProps = React.ComponentProps<typeof DrawerPrimitive.Root> & {
  /** Enable smooth snap-point expansion between peek and full height. */
  expandable?: boolean | undefined;
  /** Initial snap point when `expandable` is enabled. @defaultValue "340px" */
  defaultSnapPoint?: number | string | undefined;
};

export interface DrawerContentProps extends React.ComponentProps<
  typeof DrawerPrimitive.Content
> {
  /** Edge of the screen the drawer animates from. @defaultValue "bottom" */
  direction?: DrawerDirection | undefined;
  /** Visual surface presentation tier. @defaultValue "default" */
  variant?: DrawerVariant | undefined;
  /** Displays the drag handle indicator on bottom drawers. @defaultValue true */
  showHandle?: boolean | undefined;
  /** Displays the tap-to-expand hint when `Drawer` is `expandable` and collapsed. @defaultValue true */
  showExpandHint?: boolean | undefined;
  /** Portals drawer content to `document.body` when true. @defaultValue true */
  portal?: boolean | undefined;
}

export type DrawerHeaderProps = React.ComponentProps<"div">;
export type DrawerBodyProps = React.ComponentProps<"div">;
export type DrawerFooterProps = React.ComponentProps<"div">;
export type DrawerPeekProps = React.ComponentProps<"div">;
export type DrawerExpandedProps = React.ComponentProps<"div">;
export type DrawerTitleProps = React.ComponentProps<
  typeof DrawerPrimitive.Title
>;
export type DrawerDescriptionProps = React.ComponentProps<
  typeof DrawerPrimitive.Description
>;
export type DrawerHandleProps = React.ComponentProps<"div">;
