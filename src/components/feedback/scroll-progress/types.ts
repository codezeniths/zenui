import type { ComponentProps, Ref, RefObject } from "react";
import type { MotionProps, SpringOptions } from "motion/react";
import type { VariantProps } from "class-variance-authority";

import type { scrollProgressVariants } from "./scroll-progress.variants";

export type ScrollProgressPosition = "top" | "bottom" | "left" | "right";
export type ScrollProgressOrientation = "horizontal" | "vertical";
export type ScrollProgressSize = "hairline" | "thin" | "default" | "thick";
export type ScrollProgressVariant =
  | "primary"
  | "subtle"
  | "twilight"
  | "horizon"
  | "breeze"
  | "vernal"
  | "orchard"
  | "ember"
  | "prism"
  | "spectrum";

export interface ScrollProgressProps
  extends
    Omit<ComponentProps<"div">, "ref" | "style" | keyof MotionProps>,
    VariantProps<typeof scrollProgressVariants> {
  ref?: Ref<HTMLDivElement> | undefined;
  style?: MotionProps["style"] | undefined;
  container?: RefObject<HTMLElement | null> | undefined;
  target?: RefObject<HTMLElement | null> | undefined;
  spring?: boolean | SpringOptions | undefined;
  position?: ScrollProgressPosition | undefined;
  size?: ScrollProgressSize | undefined;
  variant?: ScrollProgressVariant | undefined;
  /** Enables a subtle luminous halo derived from the active variant tokens. @defaultValue false */
  glow?: boolean | undefined;
  /** Optional static percentage (`0` - `100`) overriding live scroll tracking for previews and tests. */
  progress?: number | undefined;
  axis?: ("x" | "y") | undefined;
  isAbsolute?: boolean | undefined;
}
