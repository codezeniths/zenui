import type * as React from "react";
import type * as SelectPrimitive from "@radix-ui/react-select";
import type { VariantProps } from "class-variance-authority";

import type { selectTriggerVariants } from "./select.variants";

export type SelectTriggerVariantProps = VariantProps<
  typeof selectTriggerVariants
>;

export type SelectProps = React.ComponentProps<typeof SelectPrimitive.Root>;

export interface SelectTriggerProps
  extends
    React.ComponentProps<typeof SelectPrimitive.Trigger>,
    SelectTriggerVariantProps {
  /** Visually highlights trigger with error styling. */
  isError?: boolean | undefined;
}

export interface SelectContentProps extends React.ComponentProps<
  typeof SelectPrimitive.Content
> {
  /** Portals content inside Radix Portal. @defaultValue true */
  portal?: boolean | undefined;
  /** Renders scroll up/down arrow buttons when content overflows. @defaultValue false */
  showScrollButtons?: boolean | undefined;
}

export type SelectItemProps = React.ComponentProps<typeof SelectPrimitive.Item>;
export type SelectGroupProps = React.ComponentProps<
  typeof SelectPrimitive.Group
>;
export type SelectLabelProps = React.ComponentProps<
  typeof SelectPrimitive.Label
>;
export type SelectSeparatorProps = React.ComponentProps<
  typeof SelectPrimitive.Separator
>;
export type SelectValueProps = React.ComponentProps<
  typeof SelectPrimitive.Value
>;
export type SelectScrollUpButtonProps = React.ComponentProps<
  typeof SelectPrimitive.ScrollUpButton
>;
export type SelectScrollDownButtonProps = React.ComponentProps<
  typeof SelectPrimitive.ScrollDownButton
>;
