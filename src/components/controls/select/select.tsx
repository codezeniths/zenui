"use client";

import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";

import { Check, ChevronDown, ChevronUp } from "lucide-react";

import { cn } from "#lib/cn";

import type {
  SelectContentProps,
  SelectGroupProps,
  SelectItemProps,
  SelectLabelProps,
  SelectProps,
  SelectScrollDownButtonProps,
  SelectScrollUpButtonProps,
  SelectSeparatorProps,
  SelectTriggerProps,
  SelectValueProps,
} from "./types";
import { selectTriggerVariants } from "./select.variants";

/**
 * Accessible dropdown select control built on Radix UI Select.
 */
export function Select({ ...props }: SelectProps) {
  return <SelectPrimitive.Root data-slot="select" {...props} />;
}

export function SelectTrigger({
  ref,
  size = "md",
  shape = "rounded",
  variant = "default",
  isError = false,
  className,
  children,
  ...props
}: SelectTriggerProps & {
  ref?: React.Ref<React.ComponentRef<typeof SelectPrimitive.Trigger>>;
}) {
  return (
    <SelectPrimitive.Trigger
      ref={ref}
      data-slot="select-trigger"
      className={cn(
        selectTriggerVariants({ size, shape, variant }),
        isError && "border-destructive text-destructive-ink",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDown
          aria-hidden="true"
          className="text-field-foreground-muted size-4 shrink-0 opacity-80"
        />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export function SelectValue({ className, ...props }: SelectValueProps) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("text-field-foreground", className)}
      {...props}
    />
  );
}

export function SelectScrollUpButton({
  ref,
  className,
  ...props
}: SelectScrollUpButtonProps & {
  ref?: React.Ref<React.ComponentRef<typeof SelectPrimitive.ScrollUpButton>>;
}) {
  return (
    <SelectPrimitive.ScrollUpButton
      ref={ref}
      data-slot="select-scroll-up-button"
      className={cn(
        "text-popover-foreground-muted flex cursor-default items-center justify-center py-1",
        className,
      )}
      {...props}
    >
      <ChevronUp aria-hidden="true" className="size-3.5" />
    </SelectPrimitive.ScrollUpButton>
  );
}

export function SelectScrollDownButton({
  ref,
  className,
  ...props
}: SelectScrollDownButtonProps & {
  ref?: React.Ref<React.ComponentRef<typeof SelectPrimitive.ScrollDownButton>>;
}) {
  return (
    <SelectPrimitive.ScrollDownButton
      ref={ref}
      data-slot="select-scroll-down-button"
      className={cn(
        "text-popover-foreground-muted flex cursor-default items-center justify-center py-1",
        className,
      )}
      {...props}
    >
      <ChevronDown aria-hidden="true" className="size-3.5" />
    </SelectPrimitive.ScrollDownButton>
  );
}

export function SelectContent({
  ref,
  className,
  children,
  position = "popper",
  align = "start",
  sideOffset = 4,
  portal = true,
  showScrollButtons = false,
  ...props
}: SelectContentProps & {
  ref?: React.Ref<React.ComponentRef<typeof SelectPrimitive.Content>>;
}) {
  const content = (
    <SelectPrimitive.Content
      ref={ref}
      data-slot="select-content"
      position={position}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        "z-select border-line bg-popover text-popover-foreground shadow-float relative min-w-32 overflow-hidden rounded-xl border",
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
        "data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2",
        position === "popper" && "zen-select-content-popper w-full",
        className,
      )}
      {...props}
    >
      {showScrollButtons ? <SelectScrollUpButton /> : null}
      <SelectPrimitive.Viewport
        className={cn(
          "zen-select-viewport p-1.5",
          position === "popper" && "zen-select-viewport-popper w-full",
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      {showScrollButtons ? <SelectScrollDownButton /> : null}
    </SelectPrimitive.Content>
  );

  return portal ? (
    <SelectPrimitive.Portal>{content}</SelectPrimitive.Portal>
  ) : (
    content
  );
}

export function SelectItem({
  ref,
  className,
  children,
  ...props
}: SelectItemProps & {
  ref?: React.Ref<React.ComponentRef<typeof SelectPrimitive.Item>>;
}) {
  return (
    <SelectPrimitive.Item
      ref={ref}
      data-slot="select-item"
      className={cn(
        "text-popover-foreground relative flex w-full cursor-pointer items-center rounded-lg py-1.5 pr-2.5 pl-8 font-sans text-xs transition-colors duration-150 outline-none select-none",
        "hover:bg-highlight focus:bg-highlight focus:text-foreground-emphasis",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    >
      <div className="text-primary absolute left-2.5 flex size-3.5 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <Check aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
        </SelectPrimitive.ItemIndicator>
      </div>
      <SelectPrimitive.ItemText className="min-w-0 flex-1">
        {children}
      </SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

export function SelectGroup({ className, ...props }: SelectGroupProps) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("p-0.5", className)}
      {...props}
    />
  );
}

export function SelectLabel({ className, ...props }: SelectLabelProps) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn(
        "text-fineprint text-popover-foreground-muted px-2.5 py-1 font-semibold tracking-wider uppercase",
        className,
      )}
      {...props}
    />
  );
}

export function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("bg-line -mx-1 my-1 h-px", className)}
      {...props}
    />
  );
}
