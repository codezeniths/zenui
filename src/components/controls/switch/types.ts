import type * as React from "react";
import type * as SwitchPrimitive from "@radix-ui/react-switch";
import type { VariantProps } from "class-variance-authority";

import type { switchVariants } from "./switch.variants";

export type SwitchVariantProps = VariantProps<typeof switchVariants>;

export interface SwitchProps
  extends
    Omit<React.ComponentProps<typeof SwitchPrimitive.Root>, "color">,
    SwitchVariantProps {
  /** Optional icon rendered inside the thumb when checked. */
  checkedIcon?: React.ReactNode | undefined;
  /** Optional icon rendered inside the thumb when unchecked. */
  uncheckedIcon?: React.ReactNode | undefined;
  /** Optional className applied to the thumb element. */
  thumbClassName?: string | undefined;
  /** Ref forwarded to the underlying switch button element. */
  ref?: React.Ref<React.ComponentRef<typeof SwitchPrimitive.Root>> | undefined;
}
