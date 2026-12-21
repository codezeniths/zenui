"use client";

import { Calendar as CalendarIcon, ChevronDown, Clock } from "lucide-react";
import { format, setHours, setMinutes } from "date-fns";
import { useMemo, useState } from "react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "#components/overlay/popover";
import { Button } from "#components/primitives/button";
import { Calendar } from "#components/controls/calendar";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import { TimePicker, WheelTimePicker } from "./time-picker";
import { datePickerTriggerVariants } from "./date-picker.variants";
import type { DateTimePickerProps } from "./types";
import { MonthYearSelect } from "./date-picker-select";

/**
 * Combined date and time picker popover supporting select and 3D wheel time controls.
 */
export function DateTimePicker({
  ref,
  open,
  defaultOpen,
  onOpenChange,
  portal,
  selected,
  defaultDate,
  onSelect,
  placeholder = "Pick date and time",
  timeFormat = "12",
  enableYearMonthSelect = false,
  timePickerType = "select",
  timePlacement,
  fromYear,
  toYear,
  size = "md",
  variant = "default",
  disabled = false,
  isError = false,
  className,
}: DateTimePickerProps) {
  const [internalDate, setInternalDate] = useState<Date | undefined>(
    defaultDate,
  );
  const activeDate = selected !== undefined ? selected : internalDate;

  const [currentMonth, setCurrentMonth] = useState<Date>(
    activeDate ?? new Date(),
  );
  const [internalOpen, setInternalOpen] = useState(defaultOpen ?? false);
  const isOpen = open !== undefined ? open : internalOpen;

  const handleOpenChange = (nextOpen: boolean) => {
    if (open === undefined) setInternalOpen(nextOpen);
    onOpenChange?.(nextOpen);
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) {
      if (selected === undefined) setInternalDate(undefined);
      onSelect?.(undefined);
      return;
    }

    const currentHours = activeDate ? activeDate.getHours() : 12;
    const currentMinutes = activeDate ? activeDate.getMinutes() : 0;
    const updated = setMinutes(setHours(date, currentHours), currentMinutes);

    if (selected === undefined) setInternalDate(updated);
    onSelect?.(updated);
  };

  const handleTimePickerChange = (timeStr: string) => {
    const base = activeDate ?? new Date();
    const parts = timeStr.trim().split(/[:\s]+/);
    let h = parseInt(parts[0] || "12", 10);
    const m = parseInt(parts[1] || "0", 10);
    const period = parts[2]?.toUpperCase();

    if (timeFormat === "12") {
      if (period === "PM" && h < 12) h += 12;
      if (period === "AM" && h === 12) h = 0;
    }
    const updated = setMinutes(setHours(base, h), m);
    if (selected === undefined) setInternalDate(updated);
    onSelect?.(updated);
  };

  const handleWheelTimeChange = (val: {
    hour: string;
    minute: string;
    period?: string | undefined;
  }) => {
    const base = activeDate ?? new Date();
    let h = parseInt(val.hour, 10);
    const m = parseInt(val.minute, 10);
    const period = val.period?.toUpperCase();

    if (timeFormat === "12") {
      if (period === "PM" && h < 12) h += 12;
      if (period === "AM" && h === 12) h = 0;
    }
    const updated = setMinutes(setHours(base, h), m);
    if (selected === undefined) setInternalDate(updated);
    onSelect?.(updated);
  };

  const displayText = useMemo(() => {
    if (!activeDate) return placeholder;
    const datePart = format(activeDate, "LLL dd, y");
    const timePart =
      timeFormat === "12"
        ? format(activeDate, "hh:mm a")
        : format(activeDate, "HH:mm");
    return `${datePart} · ${timePart}`;
  }, [activeDate, placeholder, timeFormat]);

  const formattedTimeForPicker = useMemo(() => {
    if (!activeDate) return timeFormat === "12" ? "12:00 PM" : "12:00";
    return timeFormat === "12"
      ? format(activeDate, "hh:mm a")
      : format(activeDate, "HH:mm");
  }, [activeDate, timeFormat]);

  const wheelValue = useMemo(() => {
    if (!activeDate) return { hour: "12", minute: "00", period: "PM" as const };
    const h =
      timeFormat === "12" ? format(activeDate, "hh") : format(activeDate, "HH");
    const m = format(activeDate, "mm");
    const p = format(activeDate, "a").toUpperCase() as "AM" | "PM";
    return { hour: h, minute: m, period: p };
  }, [activeDate, timeFormat]);

  const effectivePlacement: "bottom" | "side" | "top" =
    timePlacement ?? (timePickerType === "wheel" ? "side" : "bottom");

  const renderTimeSection = () => (
    <div
      data-slot="datetime-time-bar"
      className={cn(
        "bg-section text-section-foreground flex items-center justify-between gap-3 px-3.5 py-2.5",
        effectivePlacement === "bottom"
          ? "border-line border-t"
          : "border-line border-b",
      )}
    >
      <div className="text-section-foreground-muted flex items-center gap-1.5 font-sans text-xs font-medium select-none">
        <Clock aria-hidden="true" className="text-primary-ink size-3.5" />
        <Typography as="span">Time</Typography>
      </div>

      {timePickerType === "wheel" ? (
        <WheelTimePicker
          value={wheelValue}
          onChange={handleWheelTimeChange}
          format={timeFormat}
        />
      ) : (
        <TimePicker
          value={formattedTimeForPicker}
          onChange={handleTimePickerChange}
          format={timeFormat}
          variant="subtle"
          className="border-line bg-card text-card-foreground h-7 border"
        />
      )}
    </div>
  );

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          ref={ref}
          variant="unstyled"
          size="unstyled"
          type="button"
          data-slot="datetime-picker-trigger"
          disabled={disabled}
          className={cn(
            datePickerTriggerVariants({ size, variant }),
            !activeDate && "text-foreground-subtle",
            isError && "border-destructive text-destructive-ink",
            className,
          )}
        >
          <div className="flex items-center gap-2">
            <CalendarIcon
              aria-hidden="true"
              className="text-foreground-muted size-4 shrink-0"
            />
            <Typography as="span" className="truncate">
              {displayText}
            </Typography>
          </div>
          <ChevronDown
            aria-hidden="true"
            className="text-foreground-muted size-3.5 shrink-0 opacity-70"
          />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        portal={portal}
        align="start"
        aria-label="Choose date and time"
        className="border-line bg-popover text-popover-foreground w-auto overflow-hidden p-0"
      >
        {effectivePlacement === "side" ? (
          <div className="divide-line flex flex-col divide-y sm:flex-row sm:divide-x sm:divide-y-0">
            <div className="p-3">
              {enableYearMonthSelect && (
                <MonthYearSelect
                  currentMonth={currentMonth}
                  onMonthChange={setCurrentMonth}
                  fromYear={fromYear}
                  toYear={toYear}
                />
              )}

              <Calendar
                mode="single"
                month={currentMonth}
                onMonthChange={setCurrentMonth}
                selected={activeDate}
                onSelect={handleDateSelect}
              />
            </div>

            <div
              data-slot="datetime-time-bar"
              className="zen-datetime-side bg-section text-section-foreground flex flex-col items-center justify-center p-4"
            >
              <div className="text-section-foreground-muted mb-3 flex items-center gap-1.5 font-sans text-xs font-semibold select-none">
                <Clock
                  aria-hidden="true"
                  className="text-primary-ink size-3.5"
                />
                <Typography as="span">
                  Time ({timeFormat === "24" ? "24h" : "12h"})
                </Typography>
              </div>
              {timePickerType === "wheel" ? (
                <WheelTimePicker
                  value={wheelValue}
                  onChange={handleWheelTimeChange}
                  format={timeFormat}
                />
              ) : (
                <TimePicker
                  value={formattedTimeForPicker}
                  onChange={handleTimePickerChange}
                  format={timeFormat}
                  variant="subtle"
                  className="border-line bg-card text-card-foreground h-7 border"
                />
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col">
            {effectivePlacement === "top" && renderTimeSection()}

            <div className="p-3">
              {enableYearMonthSelect && (
                <MonthYearSelect
                  currentMonth={currentMonth}
                  onMonthChange={setCurrentMonth}
                  fromYear={fromYear}
                  toYear={toYear}
                />
              )}

              <Calendar
                mode="single"
                month={currentMonth}
                onMonthChange={setCurrentMonth}
                selected={activeDate}
                onSelect={handleDateSelect}
              />
            </div>

            {effectivePlacement === "bottom" && renderTimeSection()}
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
