import type * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
import type * as React from "react";

export interface CollapsibleProps extends React.ComponentProps<
  typeof CollapsiblePrimitive.Root
> {
  className?: string | undefined;
}

export interface CollapsibleTriggerProps extends React.ComponentProps<
  typeof CollapsiblePrimitive.Trigger
> {
  className?: string | undefined;
}

export interface CollapsibleContentProps extends React.ComponentProps<
  typeof CollapsiblePrimitive.Content
> {
  className?: string | undefined;
}
