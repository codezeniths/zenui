import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type { textareaVariants } from "./textarea.variants";

export type TextareaVariantProps = VariantProps<typeof textareaVariants>;

export interface TextareaProps
  extends React.ComponentProps<"textarea">, TextareaVariantProps {
  /** Visually highlights the textarea with error styling and sets `aria-invalid="true"`. */
  isError?: boolean | undefined;
  /** Displays live character counter when enabled or `maxLength` is set. */
  showCount?: boolean | undefined;
  /** Optional wrapper className when counter is displayed. */
  wrapperClassName?: string | undefined;
  /** Ref forwarded to the underlying textarea element. */
  ref?: React.Ref<HTMLTextAreaElement> | undefined;
}

export interface FloatingLabelTextareaProps extends TextareaProps {
  /** Floating label text rendered above or inside the textarea. */
  label: React.ReactNode;
  /** Displays a required asterisk next to the label. */
  required?: boolean | undefined;
  /** Optional className for the outer relative container. */
  containerClassName?: string | undefined;
  /** Optional className for the floating label element. */
  labelClassName?: string | undefined;
}
