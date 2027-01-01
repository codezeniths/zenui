import type * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "#lib/cn";

import {
  type TypographyVariant,
  type TypographyVariantProps,
  typographyVariants,
} from "./typography.variants";

/**
 * Permitted semantic HTML element tags for typography polymorphism.
 * Interactive links or custom components should use `asChild`.
 */
export type TextTag =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span"
  | "div"
  | "label"
  | "small"
  | "code"
  | "kbd"
  | "blockquote"
  | "figcaption"
  | "legend"
  | "mark"
  | "s";

/**
 * Default semantic HTML tags mapped per typography variant.
 * The `label` variant defaults to `span`; use the `Label` wrapper for a native `<label>`.
 */
export const DEFAULT_TAG_MAP: Record<TypographyVariant, TextTag> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  lead: "p",
  paragraph: "p",
  prose: "p",
  subtext: "span",
  label: "span",
  caption: "span",
  text: "span",
  fineprint: "small",
  code: "code",
  kbd: "kbd",
  data: "span",
  blockquote: "blockquote",
  unstyled: "span",
};

/**
 * Own props for the polymorphic `Typography` component.
 */
export interface TypographyOwnProps extends TypographyVariantProps {
  /** Override the rendered semantic HTML element tag. */
  as?: TextTag | undefined;
  /** Merge props and styles directly onto the single child element via Slot. */
  asChild?: boolean | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

/**
 * Polymorphic props combining `TypographyOwnProps` with the target element's native props.
 */
export type TypographyProps<T extends TextTag = "p"> = TypographyOwnProps &
  Omit<React.ComponentProps<T>, keyof TypographyOwnProps>;

function resolveVariant(
  variant: TypographyVariantProps["variant"],
  as: TextTag | undefined,
): TypographyVariant {
  if (variant) return variant;
  if (!as || as === "p") return "paragraph";
  if (as === "span" || as === "div") return "text";
  if (as === "mark" || as === "s") return "unstyled";
  return as in DEFAULT_TAG_MAP ? (as as TypographyVariant) : "text";
}

/**
 * Universal polymorphic typography primitive supporting fluid scale tiers,
 * semantic token colors, theme font stacks, and `asChild` composition.
 */
export function Typography<T extends TextTag = "p">({
  as,
  asChild = false,
  variant,
  color,
  family,
  weight,
  align,
  truncate,
  transform,
  italic,
  underline,
  className,
  children,
  ...props
}: TypographyProps<T>) {
  const resolvedVariant = resolveVariant(variant, as);
  const Component: React.ElementType = asChild
    ? Slot
    : (as ?? DEFAULT_TAG_MAP[resolvedVariant]);

  return (
    <Component
      data-slot="typography"
      className={cn(
        typographyVariants({
          variant: resolvedVariant,
          color,
          family,
          weight,
          align,
          truncate,
          transform,
          italic,
          underline,
        }),
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
