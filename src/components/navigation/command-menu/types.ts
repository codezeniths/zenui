import type * as React from "react";
import type { Command as CommandPrimitive } from "cmdk";

import type { DialogProps } from "#components/overlay/dialog";

export type CommandMenuProps = React.ComponentProps<typeof CommandPrimitive>;

export interface CommandMenuDialogProps extends DialogProps {
  className?: string | undefined;
}

export type CommandMenuInputProps = React.ComponentProps<
  typeof CommandPrimitive.Input
>;
export type CommandMenuListProps = React.ComponentProps<
  typeof CommandPrimitive.List
>;
export type CommandMenuEmptyProps = React.ComponentProps<
  typeof CommandPrimitive.Empty
>;
export type CommandMenuGroupProps = React.ComponentProps<
  typeof CommandPrimitive.Group
>;
export type CommandMenuItemProps = React.ComponentProps<
  typeof CommandPrimitive.Item
>;
export type CommandMenuShortcutProps = Omit<
  React.ComponentProps<"span">,
  "color"
>;
export type CommandMenuSeparatorProps = React.ComponentProps<
  typeof CommandPrimitive.Separator
>;
