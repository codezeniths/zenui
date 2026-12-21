"use client";

import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";

import { ChevronDown } from "lucide-react";

import { cn } from "#lib/cn";

import type {
  NavigationMenuContentProps,
  NavigationMenuIndicatorProps,
  NavigationMenuItemProps,
  NavigationMenuLinkProps,
  NavigationMenuListProps,
  NavigationMenuProps,
  NavigationMenuTriggerProps,
  NavigationMenuViewportProps,
} from "./types";
import {
  navigationMenuLinkVariants,
  navigationMenuTriggerVariants,
  navigationMenuViewportVariants,
} from "./navigation-menu.variants";

const VIEWPORT_ALIGN_MAP = {
  start: "left-0 flex justify-start",
  end: "right-0 flex justify-end",
  center: "left-1/2 -translate-x-1/2 flex justify-center",
} as const;

/**
 * Accessible dropdown navigation menu built on Radix UI NavigationMenu.
 */
export function NavigationMenu({
  className,
  children,
  ...props
}: NavigationMenuProps) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn(
        "z-header relative flex max-w-max flex-1 items-center justify-center",
        className,
      )}
      {...props}
    >
      {children}
    </NavigationMenuPrimitive.Root>
  );
}

export function NavigationMenuList({
  className,
  ...props
}: NavigationMenuListProps) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn(
        "group flex flex-1 list-none items-center justify-center gap-1",
        className,
      )}
      {...props}
    />
  );
}

export function NavigationMenuItem({
  className,
  ...props
}: NavigationMenuItemProps) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  );
}

export function NavigationMenuTrigger({
  className,
  children,
  ...props
}: NavigationMenuTriggerProps) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerVariants(), className)}
      {...props}
    >
      {children}
      <ChevronDown
        className="relative top-px ml-1 size-3 transition duration-200 group-data-[state=open]:rotate-180"
        aria-hidden="true"
      />
    </NavigationMenuPrimitive.Trigger>
  );
}

export function NavigationMenuContent({
  className,
  ...props
}: NavigationMenuContentProps) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "zen-navigation-menu-content data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out top-0 left-0 w-auto " +
          "data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-52 " +
          "data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 " +
          "data-[motion=to-start]:slide-out-to-left-52 md:absolute",
        className,
      )}
      {...props}
    />
  );
}

export function NavigationMenuLink({
  asChild,
  variant,
  className,
  ...props
}: NavigationMenuLinkProps) {
  const resolvedVariant = variant ?? (asChild ? "unstyled" : "trigger");

  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      asChild={Boolean(asChild)}
      className={cn(
        navigationMenuLinkVariants({ variant: resolvedVariant }),
        className,
      )}
      {...props}
    />
  );
}

export function NavigationMenuViewport({
  className,
  containerClassName,
  align = "center",
  ...props
}: NavigationMenuViewportProps) {
  return (
    <div
      data-slot="navigation-menu-viewport"
      className={cn(
        "z-dropdown absolute top-full",
        VIEWPORT_ALIGN_MAP[align],
        containerClassName,
      )}
    >
      <NavigationMenuPrimitive.Viewport
        className={cn(navigationMenuViewportVariants(), className)}
        {...props}
      />
    </div>
  );
}

export function NavigationMenuIndicator({
  className,
  ...props
}: NavigationMenuIndicatorProps) {
  return (
    <NavigationMenuPrimitive.Indicator
      data-slot="navigation-menu-indicator"
      className={cn(
        "z-raised data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in top-full flex h-1.5 items-end justify-center overflow-hidden",
        className,
      )}
      {...props}
    >
      <div className="zen-navigation-menu-indicator-diamond bg-line relative size-2 rotate-45 rounded-tl-sm" />
    </NavigationMenuPrimitive.Indicator>
  );
}
