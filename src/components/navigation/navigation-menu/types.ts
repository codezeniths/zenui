import type * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import type * as React from "react";

export interface NavigationMenuProps extends React.ComponentProps<
  typeof NavigationMenuPrimitive.Root
> {
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export interface NavigationMenuListProps extends React.ComponentProps<
  typeof NavigationMenuPrimitive.List
> {
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export interface NavigationMenuItemProps extends React.ComponentProps<
  typeof NavigationMenuPrimitive.Item
> {
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export interface NavigationMenuTriggerProps extends React.ComponentProps<
  typeof NavigationMenuPrimitive.Trigger
> {
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export interface NavigationMenuContentProps extends React.ComponentProps<
  typeof NavigationMenuPrimitive.Content
> {
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export type NavigationMenuLinkVariant = "trigger" | "card" | "unstyled";

export interface NavigationMenuLinkProps extends React.ComponentProps<
  typeof NavigationMenuPrimitive.Link
> {
  variant?: NavigationMenuLinkVariant | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export interface NavigationMenuViewportProps extends React.ComponentProps<
  typeof NavigationMenuPrimitive.Viewport
> {
  className?: string | undefined;
  containerClassName?: string | undefined;
  align?: "center" | "start" | "end" | undefined;
}

export interface NavigationMenuIndicatorProps extends React.ComponentProps<
  typeof NavigationMenuPrimitive.Indicator
> {
  className?: string | undefined;
}
