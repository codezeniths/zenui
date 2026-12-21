import type * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type { radioItemVariants } from "./radio.variants";

export type RadioItemVariantProps = VariantProps<typeof radioItemVariants>;

export interface RadioGroupProps extends React.ComponentProps<
  typeof RadioGroupPrimitive.Root
> {
  ref?:
    React.Ref<React.ComponentRef<typeof RadioGroupPrimitive.Root>> | undefined;
}

export interface RadioGroupItemProps
  extends
    React.ComponentProps<typeof RadioGroupPrimitive.Item>,
    RadioItemVariantProps {
  /** Visually highlights the radio item with error border styling. */
  isError?: boolean | undefined;
  ref?:
    React.Ref<React.ComponentRef<typeof RadioGroupPrimitive.Item>> | undefined;
}

export interface RadioGroupCardProps extends Omit<
  RadioGroupItemProps,
  "title" | "ref"
> {
  title: React.ReactNode;
  description?: React.ReactNode | undefined;
  badge?: React.ReactNode | undefined;
  cardClassName?: string | undefined;
  ref?:
    React.Ref<React.ComponentRef<typeof RadioGroupPrimitive.Item>> | undefined;
}

export interface RadioGroupPillProps extends Omit<RadioGroupItemProps, "ref"> {
  children?: React.ReactNode | undefined;
  pillClassName?: string | undefined;
  ref?:
    React.Ref<React.ComponentRef<typeof RadioGroupPrimitive.Item>> | undefined;
}
