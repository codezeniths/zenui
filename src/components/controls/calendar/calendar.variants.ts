import { getDefaultClassNames } from "react-day-picker";

import { cn } from "#lib/cn";

import type { CalendarProps } from "./types";

const NAV_BUTTON_VARIANT_CLASSES: Record<
  NonNullable<CalendarProps["navButtonVariant"]>,
  string
> = {
  default:
    "border border-transparent bg-primary text-primary-foreground hover:bg-primary-emphasis active:bg-primary-emphasis",
  secondary:
    "border border-line bg-secondary text-secondary-foreground hover:bg-highlight hover:border-control active:bg-section",
  outline:
    "border border-line bg-card text-card-foreground hover:bg-highlight hover:border-control active:bg-section",
  ghost:
    "border border-transparent bg-transparent text-card-foreground hover:bg-highlight active:bg-section",
};

export function getCalendarClassNames(
  customClassNames?: Record<string, string | undefined>,
  navButtonVariant: NonNullable<CalendarProps["navButtonVariant"]> = "outline",
) {
  const defaults = getDefaultClassNames();
  const navButtonClass = cn(
    "pointer-events-auto size-7 p-0 flex items-center justify-center rounded-md transition-colors duration-150 aria-disabled:opacity-40 aria-disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-halo",
    NAV_BUTTON_VARIANT_CLASSES[navButtonVariant],
  );

  return {
    root: cn(
      "w-fit bg-card text-card-foreground border border-line rounded-xl p-3",
      defaults.root,
      customClassNames?.root,
    ),
    months: cn(
      "relative flex flex-col sm:flex-row gap-4",
      defaults.months,
      customClassNames?.months,
    ),
    month: cn(
      "flex flex-col gap-4 w-full",
      defaults.month,
      customClassNames?.month,
    ),
    month_caption: cn(
      "flex justify-center items-center h-8 relative font-sans text-sm font-semibold text-card-foreground select-none pointer-events-none",
      defaults.month_caption,
      customClassNames?.month_caption,
    ),
    caption_label: cn(
      "text-sm font-semibold text-card-foreground select-none",
      defaults.caption_label,
      customClassNames?.caption_label,
    ),
    nav: cn(
      "z-raised flex items-center gap-1 absolute inset-x-0 top-0 justify-between px-1 pointer-events-none",
      defaults.nav,
      customClassNames?.nav,
    ),
    button_previous: cn(
      navButtonClass,
      defaults.button_previous,
      customClassNames?.button_previous,
    ),
    button_next: cn(
      navButtonClass,
      defaults.button_next,
      customClassNames?.button_next,
    ),
    month_grid: cn(
      "w-full border-collapse space-y-1",
      defaults.month_grid,
      customClassNames?.month_grid,
    ),
    weekdays: cn("flex", defaults.weekdays, customClassNames?.weekdays),
    weekday: cn(
      "flex-1 text-center font-sans text-xs font-medium text-card-foreground-muted uppercase tracking-wider py-1 select-none",
      defaults.weekday,
      customClassNames?.weekday,
    ),
    week: cn("flex w-full mt-1.5", defaults.week, customClassNames?.week),
    day: cn(
      "relative h-9 w-9 p-0 text-center text-xs font-sans text-card-foreground rounded-md transition-colors select-none " +
        "[&:has([aria-selected].zen-day-range-end)]:rounded-r-md " +
        "[&:has([aria-selected].zen-day-range-start)]:rounded-l-md " +
        "first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md",
      defaults.day,
      customClassNames?.day,
    ),
    day_button: cn(
      "size-full p-0 flex items-center justify-center rounded-md text-inherit hover:bg-highlight font-normal transition-colors duration-150 relative focus-visible:outline-2 focus-visible:outline-halo",
      defaults.day_button,
      customClassNames?.day_button,
    ),
    selected: cn(
      "[&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:hover:bg-primary-emphasis [&>button]:hover:text-primary-foreground [&>button]:focus-visible:bg-primary-emphasis [&>button]:focus-visible:text-primary-foreground [&>button]:font-semibold rounded-md",
      customClassNames?.selected,
    ),
    range_start: cn(
      "rounded-l-md zen-day-range-start [&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:hover:bg-primary-emphasis [&>button]:hover:text-primary-foreground [&>button]:rounded-l-md [&>button]:rounded-r-none [&>button]:font-semibold",
      defaults.range_start,
      customClassNames?.range_start,
    ),
    range_end: cn(
      "rounded-r-md zen-day-range-end [&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:hover:bg-primary-emphasis [&>button]:hover:text-primary-foreground [&>button]:rounded-r-md [&>button]:rounded-l-none [&>button]:font-semibold",
      defaults.range_end,
      customClassNames?.range_end,
    ),
    range_middle: cn(
      "rounded-none bg-primary-subtle text-primary-ink font-medium [&>button]:rounded-none [&>button]:bg-primary-subtle [&>button]:text-primary-ink [&>button]:hover:bg-primary-muted [&>button]:hover:text-primary-ink",
      defaults.range_middle,
      customClassNames?.range_middle,
    ),
    today: cn(
      "[&>button]:bg-inset [&>button]:text-foreground-emphasis [&>button]:font-semibold [&>button]:border [&>button]:border-control rounded-md",
      defaults.today,
      customClassNames?.today,
    ),
    outside: cn(
      "text-card-foreground-muted opacity-50 aria-selected:opacity-70 zen-day-outside select-none",
      defaults.outside,
      customClassNames?.outside,
    ),
    disabled: cn(
      "text-card-foreground-muted opacity-40 pointer-events-none",
      defaults.disabled,
      customClassNames?.disabled,
    ),
    hidden: cn("invisible", defaults.hidden, customClassNames?.hidden),
  };
}
