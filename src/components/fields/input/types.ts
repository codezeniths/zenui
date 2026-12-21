import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type { inputVariants } from "./input.variants";

export type InputVariantProps = VariantProps<typeof inputVariants>;

export interface InputProps
  extends Omit<React.ComponentProps<"input">, "size">, InputVariantProps {
  /** Visually highlights the input with error styling and sets `aria-invalid="true"`. */
  isError?: boolean | undefined;
  /** Ref forwarded to the native input element. */
  ref?: React.Ref<HTMLInputElement> | undefined;
}

export interface FloatingLabelInputProps extends InputProps {
  /** Floating label text rendered above or inside the input. */
  label: React.ReactNode;
  /** Displays a required asterisk next to the label. */
  required?: boolean | undefined;
  /** Optional className for the outer relative container. */
  containerClassName?: string | undefined;
  /** Optional className for the floating label element. */
  labelClassName?: string | undefined;
}
