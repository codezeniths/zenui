import type * as React from "react";

import type { LoaderVariantProps } from "./loader.variants";

export type LoaderSize = "sm" | "md" | "lg";
export type LoaderColor =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "destructive"
  | "info"
  | "rose"
  | "orange"
  | "amber"
  | "gold"
  | "olive"
  | "emerald"
  | "teal"
  | "cyan"
  | "indigo"
  | "violet"
  | "fuchsia"
  | "neutral";

export interface LoaderProps
  extends
    Omit<React.ComponentProps<"div">, "title" | "color">,
    LoaderVariantProps {
  title?: string | undefined;
  subtitle?: string | undefined;
  size?: LoaderSize | undefined;
  color?: LoaderColor | undefined;
  speed?: number | undefined;
  className?: string | undefined;
}
