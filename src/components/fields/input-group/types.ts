import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type {
  inputGroupAddonVariants,
  inputGroupVariants,
} from "./input-group.variants";

export type InputGroupVariantProps = VariantProps<typeof inputGroupVariants>;
export type InputGroupAddonVariantProps = VariantProps<
  typeof inputGroupAddonVariants
>;

export interface InputGroupProps
  extends React.ComponentProps<"div">, InputGroupVariantProps {
  /** Visually highlights container with error border styling and propagates aria-invalid. */
  isError?: boolean | undefined;
}

export type InputGroupPrefixProps = React.ComponentProps<"div">;
export type InputGroupSuffixProps = React.ComponentProps<"div">;

export interface InputGroupAddonProps
  extends React.ComponentProps<"div">, InputGroupAddonVariantProps {}

export interface InputGroupClearProps extends React.ComponentProps<"button"> {
  /** Optional custom click handler invoked before or in place of auto-clearing input. */
  onClear?: (() => void) | undefined;
}
