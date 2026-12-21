import type * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";
import type * as React from "react";

export type AspectRatioPreset =
  "video" | "square" | "portrait" | "ultrawide" | "story";

export interface AspectRatioProps extends React.ComponentProps<
  typeof AspectRatioPrimitive.Root
> {
  /** Semantic ratio preset (`video`, `square`, `portrait`, `ultrawide`, `story`). */
  preset?: AspectRatioPreset | undefined;
}
