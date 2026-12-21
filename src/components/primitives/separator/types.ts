import type * as React from "react";
import type * as SeparatorPrimitive from "@radix-ui/react-separator";

export type SeparatorVariant =
  "default" | "subtle" | "strong" | "gradient" | "dashed";

export interface SeparatorProps extends React.ComponentProps<
  typeof SeparatorPrimitive.Root
> {
  variant?: SeparatorVariant | undefined;
  label?: React.ReactNode | undefined;
  className?: string | undefined;
  labelClassName?: string | undefined;
}
