"use client";

import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { DayButton, DayPicker } from "react-day-picker";

import { cn } from "#lib/cn";

import type { CalendarDayButtonProps, CalendarProps } from "./types";
import { getCalendarClassNames } from "./calendar.variants";

export function CalendarDayButton({
  day,
  modifiers,
  className,
  children,
  ...props
}: CalendarDayButtonProps) {
  return (
    <DayButton
      day={day}
      modifiers={modifiers}
      className={cn("relative", className)}
      {...props}
    >
      {children}
      {modifiers.activity && (
        <span
          aria-hidden="true"
          data-slot="calendar-activity-dot"
          className={cn(
            "absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full",
            modifiers.selected && !modifiers.range_middle
              ? "bg-primary-foreground"
              : "bg-primary",
          )}
        />
      )}
    </DayButton>
  );
}

export function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  navButtonVariant = "outline",
  components,
  ...props
}: CalendarProps) {
  const mergedClassNames = getCalendarClassNames(classNames, navButtonVariant);

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(className)}
      classNames={mergedClassNames}
      components={{
        Root: ({ className: rootClassName, rootRef, ...rootProps }) => (
          <div
            data-slot="calendar"
            ref={rootRef}
            className={cn(rootClassName)}
            {...rootProps}
          />
        ),
        Chevron: ({
          className: chevronClassName,
          orientation,
          ...chevronProps
        }) => {
          if (orientation === "left") {
            return (
              <ChevronLeft
                className={cn("size-4 text-current", chevronClassName)}
                {...chevronProps}
              />
            );
          }
          if (orientation === "right") {
            return (
              <ChevronRight
                className={cn("size-4 text-current", chevronClassName)}
                {...chevronProps}
              />
            );
          }
          return (
            <ChevronDown
              className={cn("size-4 text-current", chevronClassName)}
              {...chevronProps}
            />
          );
        },
        DayButton: CalendarDayButton,
        ...components,
      }}
      {...props}
    />
  );
}
