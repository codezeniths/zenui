import type * as React from "react";
import type * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
import type { VariantProps } from "class-variance-authority";

import type { scrollBarVariants } from "./scrollable.variants";

export interface ScrollAreaProps extends React.ComponentProps<
  typeof ScrollAreaPrimitive.Root
> {
  scrollbarClassName?: string | undefined;
  onScroll?: React.UIEventHandler<HTMLDivElement> | undefined;
}

export interface ScrollBarProps
  extends
    Omit<
      React.ComponentProps<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>,
      "orientation"
    >,
    VariantProps<typeof scrollBarVariants> {}

export type ScrollAreaViewportProps = React.ComponentProps<
  typeof ScrollAreaPrimitive.Viewport
>;
export type ScrollAreaThumbProps = React.ComponentProps<
  typeof ScrollAreaPrimitive.ScrollAreaThumb
>;
export type ScrollAreaCornerProps = React.ComponentProps<
  typeof ScrollAreaPrimitive.Corner
>;
