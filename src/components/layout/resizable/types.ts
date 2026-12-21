import type * as ResizablePrimitive from "react-resizable-panels";

export interface ResizablePanelGroupProps extends Omit<
  ResizablePrimitive.GroupProps,
  "orientation"
> {
  orientation?: "horizontal" | "vertical" | undefined;
  /** Alias for orientation supporting classic direction prop. */
  direction?: "horizontal" | "vertical" | undefined;
}

export type ResizablePanelProps = ResizablePrimitive.PanelProps;

export interface ResizableHandleProps
  extends ResizablePrimitive.SeparatorProps {
  /** Renders a centered tactile grip pill indicator. */
  withHandle?: boolean | undefined;
}
