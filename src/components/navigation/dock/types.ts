import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type { dockItemVariants, dockRootVariants } from "./dock.variants";

export interface DockProps
  extends React.ComponentProps<"div">, VariantProps<typeof dockRootVariants> {}

export interface DockItemProps
  extends React.ComponentProps<"div">, VariantProps<typeof dockItemVariants> {}
