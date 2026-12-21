import type * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import type * as React from "react";

export type HoverCardVariant = "default" | "tinted";

export type HoverCardProps = React.ComponentProps<
  typeof HoverCardPrimitive.Root
>;

export type HoverCardTriggerProps = React.ComponentProps<
  typeof HoverCardPrimitive.Trigger
>;

export type HoverCardPortalProps = React.ComponentProps<
  typeof HoverCardPrimitive.Portal
>;

export interface HoverCardContentProps extends React.ComponentProps<
  typeof HoverCardPrimitive.Content
> {
  variant?: HoverCardVariant | undefined;
  /**
   * Whether to portal hover card content to document.body.
   * Set to false for headless testing or custom container rendering.
   * @defaultValue true
   */
  portal?: boolean | undefined;
}

export type HoverCardArrowProps = React.ComponentProps<
  typeof HoverCardPrimitive.Arrow
>;
