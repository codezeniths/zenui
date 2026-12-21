"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import { createContext, useContext } from "react";

import { cn } from "#lib/cn";

import type {
  TabsContentProps,
  TabsContextValue,
  TabsListProps,
  TabsProps,
  TabsTriggerProps,
} from "./types";
import { tabsListVariants, tabsTriggerVariants } from "./tabs.variants";

const TabsContext = createContext<TabsContextValue>({
  variant: "line",
  size: "md",
});

export function Tabs({
  variant = "line",
  size = "md",
  className,
  orientation,
  ...props
}: TabsProps) {
  const resolvedOrientation =
    orientation ?? (variant === "vertical" ? "vertical" : "horizontal");

  return (
    <TabsContext.Provider
      value={{ variant: variant ?? "line", size: size ?? "md" }}
    >
      <TabsPrimitive.Root
        data-slot="tabs"
        data-variant={variant}
        orientation={resolvedOrientation}
        className={cn(
          "flex w-full",
          resolvedOrientation === "vertical"
            ? "flex-row items-start gap-6"
            : "flex-col gap-4",
          className,
        )}
        {...props}
      />
    </TabsContext.Provider>
  );
}

export function TabsList({
  variant: propVariant,
  size: propSize,
  className,
  ...props
}: TabsListProps) {
  const context = useContext(TabsContext);
  const variant = propVariant ?? context.variant;
  const size = propSize ?? context.size;

  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export function TabsTrigger({
  variant: propVariant,
  size: propSize,
  className,
  children,
  ...props
}: TabsTriggerProps) {
  const context = useContext(TabsContext);
  const variant = propVariant ?? context.variant;
  const size = propSize ?? context.size;

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      data-variant={variant}
      className={cn(tabsTriggerVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </TabsPrimitive.Trigger>
  );
}

export function TabsContent({ className, ...props }: TabsContentProps) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn(
        "focus-visible:outline-halo w-full focus-visible:outline-2 focus-visible:outline-offset-2",
        className,
      )}
      {...props}
    />
  );
}
