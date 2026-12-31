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

function CalendarRoot({
  className: rootClassName,
  rootRef,
  ...rootProps
}: {
  className?: string | undefined;
  rootRef?: React.Ref<HTMLDivElement> | undefined;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="calendar"
      ref={rootRef}
      className={cn(rootClassName)}
      {...rootProps}
    />
  );
}

function CalendarChevron({
  className: chevronClassName,
  orientation,
  size,
  ...chevronProps
}: {
  className?: string | undefined;
  size?: number | undefined;
  disabled?: boolean | undefined;
  orientation?: "left" | "right" | "up" | "down" | undefined;
}) {
  const iconProps = {
    ...(size !== undefined ? { size } : {}),
    className: cn("size-4 text-current", chevronClassName),
    ...chevronProps,
  };
  if (orientation === "left") {
    return <ChevronLeft {...iconProps} />;
  }
  if (orientation === "right") {
    return <ChevronRight {...iconProps} />;
  }
  return <ChevronDown {...iconProps} />;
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
        Root: CalendarRoot,
        Chevron: CalendarChevron,
        DayButton: CalendarDayButton,
        ...components,
      }}
      {...props}
    />
  );
}
