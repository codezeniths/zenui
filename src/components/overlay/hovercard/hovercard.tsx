"use client";

import * as HoverCardPrimitive from "@radix-ui/react-hover-card";

import { cn } from "#lib/cn";

import type {
  HoverCardArrowProps,
  HoverCardContentProps,
  HoverCardPortalProps,
  HoverCardProps,
  HoverCardTriggerProps,
} from "./types";
import { hoverCardVariants } from "./hovercard.variants";

export function HoverCard({
  openDelay = 150,
  closeDelay = 150,
  ...props
}: HoverCardProps) {
  return (
    <HoverCardPrimitive.Root
      data-slot="hover-card"
      openDelay={openDelay}
      closeDelay={closeDelay}
      {...props}
    />
  );
}

export function HoverCardTrigger(props: HoverCardTriggerProps) {
  return (
    <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />
  );
}

export function HoverCardPortal(props: HoverCardPortalProps) {
  return <HoverCardPrimitive.Portal data-slot="hover-card-portal" {...props} />;
}

export function HoverCardArrow({ className, ...props }: HoverCardArrowProps) {
  return (
    <HoverCardPrimitive.Arrow
      data-slot="hover-card-arrow"
      className={cn("fill-popover", className)}
      {...props}
    />
  );
}

export function HoverCardContent({
  align = "center",
  sideOffset = 6,
  variant = "default",
  portal = true,
  className,
  children,
  ...props
}: HoverCardContentProps) {
  const content = (
    <HoverCardPrimitive.Content
      data-slot="hover-card-content"
      data-variant={variant}
      align={align}
      sideOffset={sideOffset}
      className={cn(hoverCardVariants({ variant }), className)}
      {...props}
    >
      {children}
    </HoverCardPrimitive.Content>
  );

  if (!portal) {
    return content;
  }

  return <HoverCardPortal>{content}</HoverCardPortal>;
}
