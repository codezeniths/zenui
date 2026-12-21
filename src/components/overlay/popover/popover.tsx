"use client";

import * as PopoverPrimitive from "@radix-ui/react-popover";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  PopoverAnchorProps,
  PopoverArrowProps,
  PopoverCloseProps,
  PopoverContentProps,
  PopoverDescriptionProps,
  PopoverHeaderProps,
  PopoverPortalProps,
  PopoverProps,
  PopoverTitleProps,
  PopoverTriggerProps,
} from "./types";
import { popoverVariants } from "./popover.variants";

export function Popover(props: PopoverProps) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

export function PopoverTrigger(props: PopoverTriggerProps) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

export function PopoverAnchor(props: PopoverAnchorProps) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}

export function PopoverPortal(props: PopoverPortalProps) {
  return <PopoverPrimitive.Portal data-slot="popover-portal" {...props} />;
}

export function PopoverClose(props: PopoverCloseProps) {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />;
}

export function PopoverArrow({ className, ...props }: PopoverArrowProps) {
  return (
    <PopoverPrimitive.Arrow
      data-slot="popover-arrow"
      className={cn("fill-popover", className)}
      {...props}
    />
  );
}

export function PopoverContent({
  align = "center",
  sideOffset = 6,
  variant = "default",
  portal = true,
  className,
  children,
  ...props
}: PopoverContentProps) {
  const content = (
    <PopoverPrimitive.Content
      data-slot="popover-content"
      data-variant={variant}
      align={align}
      sideOffset={sideOffset}
      className={cn(popoverVariants({ variant }), className)}
      {...props}
    >
      {children}
    </PopoverPrimitive.Content>
  );

  if (!portal) {
    return content;
  }

  return <PopoverPortal>{content}</PopoverPortal>;
}

export function PopoverHeader({ className, ...props }: PopoverHeaderProps) {
  return (
    <div
      data-slot="popover-header"
      className={cn("border-line flex flex-col gap-1 border-b pb-2", className)}
      {...props}
    />
  );
}

export function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return (
    <Typography<"h4">
      as="h4"
      variant="unstyled"
      data-slot="popover-title"
      className={cn(
        "text-popover-foreground font-sans text-sm leading-snug font-semibold",
        className,
      )}
      {...props}
    />
  );
}

export function PopoverDescription({
  className,
  ...props
}: PopoverDescriptionProps) {
  return (
    <Typography<"p">
      as="p"
      variant="unstyled"
      data-slot="popover-description"
      className={cn(
        "text-popover-foreground-muted font-sans text-xs leading-relaxed",
        className,
      )}
      {...props}
    />
  );
}
