"use client";

import { Command as CommandPrimitive } from "cmdk";
import { Search } from "lucide-react";

import { Dialog, DialogContent } from "#components/overlay/dialog";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  CommandMenuDialogProps,
  CommandMenuEmptyProps,
  CommandMenuGroupProps,
  CommandMenuInputProps,
  CommandMenuItemProps,
  CommandMenuListProps,
  CommandMenuProps,
  CommandMenuSeparatorProps,
  CommandMenuShortcutProps,
} from "./types";
import {
  commandMenuItemVariants,
  commandMenuShortcutVariants,
  commandMenuVariants,
} from "./command-menu.variants";

export function CommandMenu({ className, ...props }: CommandMenuProps) {
  return (
    <CommandPrimitive
      data-slot="command-menu"
      className={cn(commandMenuVariants(), className)}
      {...props}
    />
  );
}

export function CommandMenuDialog({
  children,
  className,
  ...props
}: CommandMenuDialogProps) {
  return (
    <Dialog {...props}>
      <DialogContent className={cn("z-command overflow-hidden p-0", className)}>
        <CommandMenu className="[&_[cmdk-group-heading]]:text-card-foreground-muted [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group]]:px-2 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:size-5 [&_[data-slot=command-input-wrapper]_svg]:size-5">
          {children}
        </CommandMenu>
      </DialogContent>
    </Dialog>
  );
}

export function CommandMenuInput({
  className,
  ...props
}: CommandMenuInputProps) {
  return (
    <div
      data-slot="command-input-wrapper"
      className="border-line flex items-center border-b px-3"
    >
      <Search
        aria-hidden="true"
        className="text-card-foreground-muted mr-2 size-4 shrink-0"
      />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          "placeholder:text-card-foreground-muted text-card-foreground flex h-11 w-full rounded-md bg-transparent py-3 font-sans text-sm outline-none disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    </div>
  );
}

export function CommandMenuList({ className, ...props }: CommandMenuListProps) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "max-h-75 overflow-x-hidden overflow-y-auto p-1",
        className,
      )}
      {...props}
    />
  );
}

export function CommandMenuEmpty({
  className,
  ...props
}: CommandMenuEmptyProps) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn(
        "text-card-foreground-muted py-6 text-center text-sm",
        className,
      )}
      {...props}
    />
  );
}

export function CommandMenuGroup({
  className,
  ...props
}: CommandMenuGroupProps) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "text-card-foreground [&_[cmdk-group-heading]]:text-card-foreground-muted overflow-hidden p-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium",
        className,
      )}
      {...props}
    />
  );
}

export function CommandMenuSeparator({
  className,
  ...props
}: CommandMenuSeparatorProps) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn("bg-line -mx-1 h-px", className)}
      {...props}
    />
  );
}

export function CommandMenuItem({ className, ...props }: CommandMenuItemProps) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(commandMenuItemVariants(), className)}
      {...props}
    />
  );
}

export function CommandMenuShortcut({
  className,
  ...props
}: CommandMenuShortcutProps) {
  return (
    <Typography<"span">
      as="span"
      data-slot="command-shortcut"
      className={cn(commandMenuShortcutVariants(), className)}
      {...props}
    />
  );
}
