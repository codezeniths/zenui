import type * as React from "react";
import type { DayButton, DayPicker } from "react-day-picker";

export type CalendarProps = React.ComponentProps<typeof DayPicker> & {
  /** Optional button variant for navigation controls. */
  navButtonVariant?: "default" | "secondary" | "outline" | "ghost" | undefined;
};

export type CalendarDayButtonProps = React.ComponentProps<typeof DayButton>;
