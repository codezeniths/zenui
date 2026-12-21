"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import * as React from "react";

import { ChevronDown } from "lucide-react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  AccordionContentProps,
  AccordionContextValue,
  AccordionItemProps,
  AccordionProps,
  AccordionTriggerProps,
} from "./types";
import {
  accordionContentVariants,
  accordionItemVariants,
  accordionTriggerVariants,
  accordionVariants,
} from "./accordion.variants";

const AccordionContext = React.createContext<AccordionContextValue>({
  variant: "default",
});

/**
 * Accessible disclosure list built on Radix UI supporting single and multiple
 * expansion across four structural layout variants.
 */
export function Accordion({
  variant = "default",
  className,
  children,
  ...props
}: AccordionProps) {
  return (
    <AccordionContext.Provider value={{ variant }}>
      <AccordionPrimitive.Root
        data-slot="accordion"
        data-variant={variant}
        className={cn(accordionVariants({ variant }), className)}
        {...props}
      >
        {children}
      </AccordionPrimitive.Root>
    </AccordionContext.Provider>
  );
}

/**
 * Collapsible section panel inheriting the root accordion layout variant.
 */
export function AccordionItem({ className, ...props }: AccordionItemProps) {
  const { variant } = React.useContext(AccordionContext);

  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(accordionItemVariants({ variant }), className)}
      {...props}
    />
  );
}

/**
 * Header button controlling panel expansion with an animated chevron indicator.
 */
export function AccordionTrigger({
  icon,
  className,
  children,
  ...props
}: AccordionTriggerProps) {
  return (
    <AccordionPrimitive.Header className="flex w-full">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(accordionTriggerVariants(), className)}
        {...props}
      >
        <Typography
          as="span"
          className="inline-flex min-w-0 items-center gap-3 text-left"
        >
          {icon ? (
            <span aria-hidden="true" className="shrink-0">
              {icon}
            </span>
          ) : null}
          {children}
        </Typography>
        <ChevronDown
          aria-hidden="true"
          className="text-foreground-muted size-4 shrink-0 transition-transform duration-200"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

/**
 * Smooth animated container for expanded accordion panel content.
 */
export function AccordionContent({
  className,
  children,
  ...props
}: AccordionContentProps) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className={cn(accordionContentVariants(), className)}
      {...props}
    >
      <div className="pt-1 pb-4">{children}</div>
    </AccordionPrimitive.Content>
  );
}
