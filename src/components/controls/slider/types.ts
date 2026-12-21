import type * as React from "react";
import type * as SliderPrimitive from "@radix-ui/react-slider";

export interface SliderMark {
  value: number;
  label?: string | undefined;
}

export interface SliderProps extends React.ComponentProps<
  typeof SliderPrimitive.Root
> {
  /** Optional custom step marks rendered beneath horizontal sliders. */
  marks?: SliderMark[] | undefined;
  trackClassName?: string | undefined;
  rangeClassName?: string | undefined;
  thumbClassName?: string | undefined;
}
