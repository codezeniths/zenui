import type * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type { checkboxVariants } from "./checkbox.variants";

export type CheckboxVariantProps = VariantProps<typeof checkboxVariants>;
export type CheckboxVariant = NonNullable<CheckboxVariantProps["variant"]>;

export interface CheckboxProps
  extends
    React.ComponentProps<typeof CheckboxPrimitive.Root>,
    CheckboxVariantProps {
  /** Visually highlights checkbox with error styling. */
  isError?: boolean | undefined;
  /** Ref forwarded to the underlying checkbox button. */
  ref?:
    React.Ref<React.ComponentRef<typeof CheckboxPrimitive.Root>> | undefined;
}

export interface CheckboxCardProps extends Omit<
  CheckboxProps,
  "title" | "ref" | "children"
> {
  /** Card title heading. */
  title: React.ReactNode;
  /** Card description subtitle. */
  description?: React.ReactNode | undefined;
  /** Optional trailing badge or icon placed in the card header action slot. */
  badge?: React.ReactNode | undefined;
  /** Optional body content rendered inside `CardContent`. */
  children?: React.ReactNode | undefined;
  /** Optional footer metadata rendered inside `CardFooter`. */
  footer?: React.ReactNode | undefined;
  /** Outer card container className. */
  cardClassName?: string | undefined;
  /** Ref forwarded to the underlying checkbox root. */
  ref?:
    React.Ref<React.ComponentRef<typeof CheckboxPrimitive.Root>> | undefined;
}
