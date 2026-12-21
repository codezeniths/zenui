import type * as React from "react";
import type * as TabsPrimitive from "@radix-ui/react-tabs";

export type TabsVariant = "line" | "pills" | "vertical";
export type TabsSize = "sm" | "md" | "lg";

export interface TabsContextValue {
  variant: TabsVariant;
  size: TabsSize;
}

export interface TabsProps extends React.ComponentProps<
  typeof TabsPrimitive.Root
> {
  variant?: TabsVariant | undefined;
  size?: TabsSize | undefined;
}

export interface TabsListProps extends React.ComponentProps<
  typeof TabsPrimitive.List
> {
  variant?: TabsVariant | undefined;
  size?: TabsSize | undefined;
}

export interface TabsTriggerProps extends React.ComponentProps<
  typeof TabsPrimitive.Trigger
> {
  variant?: TabsVariant | undefined;
  size?: TabsSize | undefined;
}

export type TabsContentProps = React.ComponentProps<
  typeof TabsPrimitive.Content
>;
