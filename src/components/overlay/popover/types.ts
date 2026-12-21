import type * as PopoverPrimitive from "@radix-ui/react-popover";
import type * as React from "react";

export type PopoverVariant = "default" | "tinted";

export type PopoverProps = React.ComponentProps<typeof PopoverPrimitive.Root>;
export type PopoverTriggerProps = React.ComponentProps<
  typeof PopoverPrimitive.Trigger
>;
export type PopoverAnchorProps = React.ComponentProps<
  typeof PopoverPrimitive.Anchor
>;
export type PopoverPortalProps = React.ComponentProps<
  typeof PopoverPrimitive.Portal
>;

export interface PopoverContentProps extends React.ComponentProps<
  typeof PopoverPrimitive.Content
> {
  variant?: PopoverVariant | undefined;
  /**
   * Whether to portal popover content to document.body.
   * Set to false for headless testing or custom container rendering.
   * @defaultValue true
   */
  portal?: boolean | undefined;
}

export type PopoverHeaderProps = React.ComponentProps<"div">;
export type PopoverTitleProps = Omit<React.ComponentProps<"h4">, "color">;
export type PopoverDescriptionProps = Omit<React.ComponentProps<"p">, "color">;
export type PopoverCloseProps = React.ComponentProps<
  typeof PopoverPrimitive.Close
>;
export type PopoverArrowProps = React.ComponentProps<
  typeof PopoverPrimitive.Arrow
>;
