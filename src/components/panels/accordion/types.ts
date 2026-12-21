import type * as AccordionPrimitive from "@radix-ui/react-accordion";
import type * as React from "react";

export type AccordionVariant = "default" | "bordered" | "separated" | "ghost";

export type AccordionProps = React.ComponentProps<
  typeof AccordionPrimitive.Root
> & {
  variant?: AccordionVariant | undefined;
  className?: string | undefined;
};

export interface AccordionItemProps extends React.ComponentProps<
  typeof AccordionPrimitive.Item
> {
  className?: string | undefined;
}

export interface AccordionTriggerProps extends React.ComponentProps<
  typeof AccordionPrimitive.Trigger
> {
  className?: string | undefined;
  icon?: React.ReactNode | undefined;
  children: React.ReactNode;
}

export interface AccordionContentProps extends React.ComponentProps<
  typeof AccordionPrimitive.Content
> {
  className?: string | undefined;
  children: React.ReactNode;
}

export interface AccordionContextValue {
  variant: AccordionVariant;
}
