import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type {
  signatureCanvasVariants,
  signaturePadVariants,
} from "./signature-pad.variants";

export type SignaturePadVariantProps = VariantProps<
  typeof signaturePadVariants
>;
export type SignatureCanvasVariantProps = VariantProps<
  typeof signatureCanvasVariants
>;

export interface SignaturePoint {
  x: number;
  y: number;
  w: number;
}

export type SignatureStroke = SignaturePoint[];

export interface SignaturePadProps
  extends
    Omit<React.ComponentProps<"div">, "onChange" | "defaultValue">,
    SignaturePadVariantProps,
    SignatureCanvasVariantProps {
  /** Controlled SVG string value. Clears strokes when set to `null` or `""`. */
  value?: string | null | undefined;
  /** Fired after each stroke, undo, or clear with standalone SVG markup or `null`. */
  onChange?: ((svg: string | null) => void) | undefined;
  /** Accessible name of the drawing canvas. @defaultValue "Signature" */
  label?: string | undefined;
  /** Prompt displayed along the signing baseline when empty. @defaultValue "Sign here" */
  placeholder?: string | undefined;
  /** Footer status text while empty. @defaultValue "Draw your signature" */
  emptyStatusText?: string | undefined;
  /** Footer status text when signed. @defaultValue "Signed" */
  signedStatusText?: string | undefined;
  /** Undo button label. @defaultValue "Undo" */
  undoLabel?: string | undefined;
  /** Clear button label. @defaultValue "Clear" */
  clearLabel?: string | undefined;
  /** Renders horizontal guide line inside the canvas. @defaultValue true */
  showGuideLine?: boolean | undefined;
  /** Renders footer status bar and undo/clear actions. @defaultValue true */
  showFooter?: boolean | undefined;
  /** Optional custom CSS color token override for ink strokes. */
  inkColor?: string | undefined;
  disabled?: boolean | undefined;
  readOnly?: boolean | undefined;
  isError?: boolean | undefined;
  ref?: React.Ref<HTMLDivElement> | undefined;
}
