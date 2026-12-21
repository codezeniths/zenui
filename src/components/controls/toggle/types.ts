import type * as React from "react";
import type * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import type * as TogglePrimitive from "@radix-ui/react-toggle";
import type { VariantProps } from "class-variance-authority";

import type { toggleVariants } from "./toggle.variants";

export type ToggleVariantProps = VariantProps<typeof toggleVariants>;
export type ToggleVariant = NonNullable<ToggleVariantProps["variant"]>;
export type ToggleSize = NonNullable<ToggleVariantProps["size"]>;
export type ToggleShape = NonNullable<ToggleVariantProps["shape"]>;

export interface ToggleProps
  extends
    React.ComponentProps<typeof TogglePrimitive.Root>,
    ToggleVariantProps {
  ref?: React.Ref<React.ComponentRef<typeof TogglePrimitive.Root>> | undefined;
}

export interface ToggleGroupContextValue {
  size?: ToggleSize | null | undefined;
  variant?: ToggleVariant | null | undefined;
  shape?: ToggleShape | null | undefined;
  disabled?: boolean | undefined;
}

export type ToggleGroupProps = (
  | ToggleGroupPrimitive.ToggleGroupSingleProps
  | ToggleGroupPrimitive.ToggleGroupMultipleProps
) &
  ToggleVariantProps & {
    className?: string | undefined;
    children?: React.ReactNode | undefined;
    ref?:
      | React.Ref<React.ComponentRef<typeof ToggleGroupPrimitive.Root>>
      | undefined;
  };

export interface ToggleGroupItemProps
  extends
    React.ComponentProps<typeof ToggleGroupPrimitive.Item>,
    ToggleVariantProps {
  ref?:
    React.Ref<React.ComponentRef<typeof ToggleGroupPrimitive.Item>> | undefined;
}
