"use client";

import * as React from "react";
import { CornerDownLeft } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "#components/overlay/dialog";
import { Kbd, Typography } from "#components/primitives/typography";
import { cn } from "#lib/cn";

import {
  CommandMenu,
  CommandMenuEmpty,
  CommandMenuGroup,
  CommandMenuInput,
  CommandMenuItem,
  CommandMenuList,
  CommandMenuShortcut,
} from "../index";

export interface CommandPaletteItem {
  id: string;
  label: string;
  shortcut?: string | undefined;
  icon?: React.ReactNode | undefined;
  category?: string | undefined;
  disabled?: boolean | undefined;
  keywords?: string[] | undefined;
  onSelect?: (() => void) | undefined;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items?: CommandPaletteItem[] | undefined;
  placeholder?: string | undefined;
  emptyMessage?: string | undefined;
  title?: string | undefined;
  description?: string | undefined;
  children?: React.ReactNode | undefined;
  className?: string | undefined;
  portal?: boolean | undefined;
}

export function CommandPalette({
  open,
  onOpenChange,
  items = [],
  placeholder = "Search commands, actions, or jump to route...",
  emptyMessage = "No matching actions found.",
  title = "Command Palette",
  description = "Search through commands and shortcuts.",
  children,
  className,
  portal = false,
}: CommandPaletteProps) {
  const grouped = React.useMemo(() => {
    const map = new Map<string, CommandPaletteItem[]>();
    for (const item of items) {
      const cat = item.category ?? "Actions";
      const list = map.get(cat) ?? [];
      list.push(item);
      map.set(cat, list);
    }
    return Array.from(map.entries());
  }, [items]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        portal={portal}
        className={cn(
          "bg-dialog border-line z-command max-w-xl overflow-hidden rounded-2xl border p-0",
          className,
        )}
      >
        <div className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </div>

        <div data-slot="command-palette" className="w-full">
          <CommandMenu className="text-dialog-foreground border-0 bg-transparent shadow-none">
            <CommandMenuInput placeholder={placeholder} className="pr-10" />
            <CommandMenuList className="max-h-96 p-2">
              <CommandMenuEmpty>{emptyMessage}</CommandMenuEmpty>

              {items.length > 0
                ? grouped.map(([category, categoryItems]) => (
                    <CommandMenuGroup key={category} heading={category}>
                      {categoryItems.map((item) => (
                        <CommandMenuItem
                          key={item.id}
                          value={item.label}
                          {...(item.keywords
                            ? { keywords: item.keywords }
                            : {})}
                          {...(item.disabled !== undefined
                            ? { disabled: item.disabled }
                            : {})}
                          onSelect={() => {
                            item.onSelect?.();
                            onOpenChange(false);
                          }}
                          className="flex items-center gap-2.5 py-2.5"
                        >
                          {item.icon && (
                            <div className="text-dialog-foreground-muted flex size-4 shrink-0 items-center justify-center">
                              {item.icon}
                            </div>
                          )}
                          <Typography
                            as="span"
                            className="font-sans text-sm font-medium"
                          >
                            {item.label}
                          </Typography>
                          {item.shortcut && (
                            <CommandMenuShortcut className="border-line bg-dialog-inset text-dialog-foreground-muted text-kbd rounded border px-1.5 py-0.5 font-mono">
                              {item.shortcut}
                            </CommandMenuShortcut>
                          )}
                        </CommandMenuItem>
                      ))}
                    </CommandMenuGroup>
                  ))
                : children}
            </CommandMenuList>

            <div className="border-line bg-dialog-inset text-dialog-foreground-muted flex items-center justify-between border-t px-4 py-2 text-xs">
              <div className="flex items-center gap-1">
                <Kbd className="border-line bg-dialog text-dialog-foreground-muted text-kbd rounded border px-1 py-0.5 font-mono">
                  ↑↓
                </Kbd>
                <Typography as="span" variant="caption" color="muted">
                  to navigate
                </Typography>
              </div>
              <div className="flex items-center gap-1">
                <CornerDownLeft aria-hidden="true" className="size-3" />
                <Typography as="span" variant="caption" color="muted">
                  to execute
                </Typography>
              </div>
            </div>
          </CommandMenu>
        </div>
      </DialogContent>
    </Dialog>
  );
}
