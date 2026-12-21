import type * as React from "react";

import type { ThemeTogglerVariantProps } from "./theme-toggler.variants";

export interface TransitionCoordinates {
  clientX: number;
  clientY: number;
}

export interface ThemeTogglerProps
  extends React.ComponentProps<"button">, ThemeTogglerVariantProps {
  /** Animation duration (in milliseconds) for the View Transition ripple. */
  duration?: number | undefined;
  /** Render a descriptive text label ("Light" / "Dark") alongside the icon. */
  showLabel?: boolean | undefined;
  /** Accessible label for the button. */
  "aria-label"?: string | undefined;
  /** Callback fired when the theme toggle initiates. */
  onThemeToggle?: ((newIsDark: boolean) => void) | undefined;
}
