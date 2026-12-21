import type * as React from "react";

import type { NavigationProgressBarVariantProps } from "./navigation-progress-bar.variants";

export type NavigationProgressBarHeight = "thin" | "default" | "thick";

export type NavigationProgressBarVariant =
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

export interface NavigationProgressBarProps
  extends React.ComponentProps<"div">, NavigationProgressBarVariantProps {
  /** Keeps the progress bar visible unconditionally for previews and tests. */
  forceVisible?: boolean | undefined;
  /** Initial completion percentage (`0` - `100`). */
  initialProgress?: number | undefined;
  /** Enables a subtle luminous halo and leading highlight tip. @defaultValue false */
  glow?: boolean | undefined;
  /** Optional emitter channel to scope programmatic events to this bar. @defaultValue "global" */
  channel?: string | undefined;
  className?: string | undefined;
  /** Additional classes applied to the inner progress indicator bar. */
  barClassName?: string | undefined;
}

export type NavigationListener = (
  status: "start" | "complete" | "reset",
  value?: number,
) => void;
