import type * as MenubarPrimitive from "@radix-ui/react-menubar";
import type * as React from "react";

export type MenubarProps = React.ComponentProps<typeof MenubarPrimitive.Root>;
export type MenubarMenuProps = React.ComponentProps<
  typeof MenubarPrimitive.Menu
>;
export type MenubarTriggerProps = React.ComponentProps<
  typeof MenubarPrimitive.Trigger
>;

export interface MenubarContentProps extends React.ComponentProps<
  typeof MenubarPrimitive.Content
> {
  portal?: boolean | undefined;
}

export interface MenubarItemProps extends React.ComponentProps<
  typeof MenubarPrimitive.Item
> {
  inset?: boolean | undefined;
}

export type MenubarCheckboxItemProps = React.ComponentProps<
  typeof MenubarPrimitive.CheckboxItem
>;
export type MenubarRadioItemProps = React.ComponentProps<
  typeof MenubarPrimitive.RadioItem
>;

export interface MenubarLabelProps extends React.ComponentProps<
  typeof MenubarPrimitive.Label
> {
  inset?: boolean | undefined;
}

export type MenubarSeparatorProps = React.ComponentProps<
  typeof MenubarPrimitive.Separator
>;
export type MenubarShortcutProps = Omit<React.ComponentProps<"span">, "color">;

export interface MenubarSubTriggerProps extends React.ComponentProps<
  typeof MenubarPrimitive.SubTrigger
> {
  inset?: boolean | undefined;
}

export type MenubarSubContentProps = React.ComponentProps<
  typeof MenubarPrimitive.SubContent
>;
