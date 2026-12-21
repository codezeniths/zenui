import type * as React from "react";

import {
  type TextTag,
  Typography,
  type TypographyOwnProps,
  type TypographyProps,
} from "./typography";
import type { TypographyVariant } from "./typography.variants";

/**
 * Factory creating dedicated semantic typography wrappers bound to a default variant and tag.
 */
export function createTypography<T extends TextTag>(
  defaultVariant: TypographyVariant,
  defaultTag?: T,
) {
  return function TypographyElement({
    as,
    ...props
  }: TypographyOwnProps &
    Omit<React.ComponentProps<T>, keyof TypographyOwnProps>) {
    return (
      <Typography
        as={as ?? defaultTag}
        variant={defaultVariant}
        {...(props as TypographyProps<T>)}
      />
    );
  };
}

export type DisplayProps = TypographyOwnProps &
  Omit<React.ComponentProps<"h1">, keyof TypographyOwnProps>;
export type H1Props = TypographyOwnProps &
  Omit<React.ComponentProps<"h1">, keyof TypographyOwnProps>;
export type H2Props = TypographyOwnProps &
  Omit<React.ComponentProps<"h2">, keyof TypographyOwnProps>;
export type H3Props = TypographyOwnProps &
  Omit<React.ComponentProps<"h3">, keyof TypographyOwnProps>;
export type H4Props = TypographyOwnProps &
  Omit<React.ComponentProps<"h4">, keyof TypographyOwnProps>;
export type H5Props = TypographyOwnProps &
  Omit<React.ComponentProps<"h5">, keyof TypographyOwnProps>;
export type H6Props = TypographyOwnProps &
  Omit<React.ComponentProps<"h6">, keyof TypographyOwnProps>;
export type LeadProps = TypographyOwnProps &
  Omit<React.ComponentProps<"p">, keyof TypographyOwnProps>;
export type ParagraphProps = TypographyOwnProps &
  Omit<React.ComponentProps<"p">, keyof TypographyOwnProps>;
export type PProps = ParagraphProps;
export type TextProps = TypographyOwnProps &
  Omit<React.ComponentProps<"span">, keyof TypographyOwnProps>;
export type SubtextProps = TypographyOwnProps &
  Omit<React.ComponentProps<"span">, keyof TypographyOwnProps>;
export type CaptionProps = TypographyOwnProps &
  Omit<React.ComponentProps<"span">, keyof TypographyOwnProps>;
export type FineprintProps = TypographyOwnProps &
  Omit<React.ComponentProps<"small">, keyof TypographyOwnProps>;
export type CodeProps = TypographyOwnProps &
  Omit<React.ComponentProps<"code">, keyof TypographyOwnProps>;
export type KbdProps = TypographyOwnProps &
  Omit<React.ComponentProps<"kbd">, keyof TypographyOwnProps>;
export type BlockquoteProps = TypographyOwnProps &
  Omit<React.ComponentProps<"blockquote">, keyof TypographyOwnProps>;
export type LabelProps = TypographyOwnProps &
  Omit<React.ComponentProps<"label">, keyof TypographyOwnProps>;

/** Display headline (defaults to `h1`; override `as` when a page already has an `h1`). */
export const Display = createTypography<"h1">("display", "h1");

/** Major page title (`h1`). */
export const H1 = createTypography<"h1">("h1", "h1");

/** Section title (`h2`). */
export const H2 = createTypography<"h2">("h2", "h2");

/** Subsection title (`h3`). */
export const H3 = createTypography<"h3">("h3", "h3");

/** Group heading (`h4`). */
export const H4 = createTypography<"h4">("h4", "h4");

/** Card or panel subtitle (`h5`). */
export const H5 = createTypography<"h5">("h5", "h5");

/** Minor structural heading (`h6`). */
export const H6 = createTypography<"h6">("h6", "h6");

/** Lead paragraph for article or section introductions (`p`). */
export const Lead = createTypography<"p">("lead", "p");

/** Standard body paragraph (`p`). */
export const Paragraph = createTypography<"p">("paragraph", "p");

/** Shorthand alias for `Paragraph`. */
export const P = Paragraph;

/** Inline text container inheriting surrounding size and color by default (`span`). */
export const Text = createTypography<"span">("text", "span");

/** Supporting metadata text (`span`). */
export const Subtext = createTypography<"span">("subtext", "span");

/** Fine caption for media, figures, or table headers (`span`). */
export const Caption = createTypography<"span">("caption", "span");

/** Fineprint disclaimer or footnote (`small`). */
export const Fineprint = createTypography<"small">("fineprint", "small");

/** Inline code snippet (`code`). */
export const Code = createTypography<"code">("code", "code");

/** Keyboard shortcut badge (`kbd`). */
export const Kbd = createTypography<"kbd">("kbd", "kbd");

/** Pull quote block (`blockquote`). */
export const Blockquote = createTypography<"blockquote">(
  "blockquote",
  "blockquote",
);

/** Form label helper (`label`). */
export const Label = createTypography<"label">("label", "label");
