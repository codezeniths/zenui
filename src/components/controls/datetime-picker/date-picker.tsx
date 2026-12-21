"use client";

import { Calendar as CalendarIcon, ChevronDown } from "lucide-react";
import {
  endOfMonth,
  format as formatDate,
  startOfMonth,
  subDays,
  subMonths,
} from "date-fns";
import { useMemo, useState } from "react";
import type { DateRange } from "react-day-picker";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "#components/overlay/popover";
import { Button } from "#components/primitives/button";
import { Calendar } from "#components/controls/calendar";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  DatePickerProps,
  DateRangePickerProps,
  DateRangePreset,
} from "./types";
import { datePickerTriggerVariants } from "./date-picker.variants";
import { MonthYearSelect } from "./date-picker-select";

/**
 * Single-date picker popover with optional month and year selects.
 */
export function DatePicker({
  ref,
  open,
  defaultOpen,
  onOpenChange,
  portal,
  selected,
  defaultDate,
  onSelect,
  placeholder = "Pick a date",
  formatStr = "PPP",
  enableYearMonthSelect = false,
  fromYear,
  toYear,
  size = "md",
  variant = "default",
  disabled = false,
  isError = false,
  className,
}: DatePickerProps) {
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

  const handleSelect = (date: Date | undefined) => {
    if (selected === undefined) {
      setInternalDate(date);
    }
    onSelect?.(date);
    handleOpenChange(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          ref={ref}
          variant="unstyled"
          size="unstyled"
          type="button"
          data-slot="date-picker-trigger"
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
              {activeDate ? formatDate(activeDate, formatStr) : placeholder}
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
        aria-label="Choose date"
        className="border-line bg-popover text-popover-foreground w-auto p-3"
      >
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
          onSelect={handleSelect}
        />
      </PopoverContent>
    </Popover>
  );
}

const DEFAULT_RANGE_PRESETS: DateRangePreset[] = [
  {
    label: "Today",
    getRange: () => {
      const now = new Date();
      return { from: now, to: now };
    },
  },
  {
    label: "Yesterday",
    getRange: () => {
      const yesterday = subDays(new Date(), 1);
      return { from: yesterday, to: yesterday };
    },
  },
  {
    label: "Last 7 Days",
    getRange: () => ({
      from: subDays(new Date(), 6),
      to: new Date(),
    }),
  },
  {
    label: "Last 30 Days",
    getRange: () => ({
      from: subDays(new Date(), 29),
      to: new Date(),
    }),
  },
  {
    label: "This Month",
    getRange: () => {
      const now = new Date();
      return { from: startOfMonth(now), to: endOfMonth(now) };
    },
  },
  {
    label: "Last Month",
    getRange: () => {
      const last = subMonths(new Date(), 1);
      return { from: startOfMonth(last), to: endOfMonth(last) };
    },
  },
];

/**
 * Dual-calendar date range picker popover with optional quick presets.
 */
export function DateRangePicker({
  ref,
  open,
  defaultOpen,
  onOpenChange,
  portal,
  selected,
  defaultRange,
  onSelect,
  placeholder = "Pick a date range",
  month,
  defaultMonth,
  onMonthChange,
  presets = true,
  size = "md",
  variant = "default",
  disabled = false,
  isError = false,
  className,
}: DateRangePickerProps) {
  const [internalRange, setInternalRange] = useState<DateRange | undefined>(
    defaultRange,
  );
  const activeRange = selected !== undefined ? selected : internalRange;
  const [internalOpen, setInternalOpen] = useState(defaultOpen ?? false);
  const isOpen = open !== undefined ? open : internalOpen;

  const [internalMonth, setInternalMonth] = useState<Date>(
    defaultMonth ?? activeRange?.from ?? new Date(),
  );
  const currentMonth = month !== undefined ? month : internalMonth;

  const handleOpenChange = (nextOpen: boolean) => {
    if (open === undefined) setInternalOpen(nextOpen);
    onOpenChange?.(nextOpen);
  };

  const handleMonthChange = (nextMonth: Date) => {
    if (month === undefined) {
      setInternalMonth(nextMonth);
    }
    onMonthChange?.(nextMonth);
  };

  const handleSelect = (range: DateRange | undefined) => {
    if (selected === undefined) {
      setInternalRange(range);
    }
    onSelect?.(range);
  };

  const presetList = Array.isArray(presets)
    ? presets
    : presets
      ? DEFAULT_RANGE_PRESETS
      : [];

  const displayText = useMemo(() => {
    if (!activeRange?.from) return placeholder;
    if (!activeRange.to) {
      return `${formatDate(activeRange.from, "LLL dd, y")} - ...`;
    }
    return `${formatDate(activeRange.from, "LLL dd, y")} - ${formatDate(activeRange.to, "LLL dd, y")}`;
  }, [activeRange, placeholder]);

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          ref={ref}
          variant="unstyled"
          size="unstyled"
          type="button"
          data-slot="date-range-picker-trigger"
          disabled={disabled}
          className={cn(
            datePickerTriggerVariants({ size, variant }),
            !activeRange?.from && "text-foreground-subtle",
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
        aria-label="Choose date range"
        className="border-line bg-popover text-popover-foreground w-auto overflow-hidden p-0"
      >
        <div className="flex flex-col sm:flex-row">
          {presetList.length > 0 && (
            <div className="zen-datetime-presets border-line bg-section text-section-foreground flex flex-col gap-1 border-b p-3 sm:border-r sm:border-b-0">
              <Typography
                as="span"
                className="text-section-foreground-muted px-2 py-1 font-sans text-xs font-semibold tracking-wider uppercase select-none"
              >
                Presets
              </Typography>
              {presetList.map((preset) => (
                <Button
                  key={preset.label}
                  variant="unstyled"
                  size="unstyled"
                  type="button"
                  onClick={() => {
                    handleSelect(preset.getRange());
                  }}
                  className="text-section-foreground hover:bg-card hover:text-card-foreground h-auto w-full cursor-pointer justify-start rounded-md px-2.5 py-1.5 text-left font-sans text-xs font-normal transition-colors"
                >
                  {preset.label}
                </Button>
              ))}
            </div>
          )}

          <div className="p-3">
            <Calendar
              mode="range"
              numberOfMonths={2}
              month={currentMonth}
              onMonthChange={handleMonthChange}
              selected={activeRange}
              onSelect={handleSelect}
              classNames={{
                months: "flex flex-col sm:flex-row gap-6 sm:gap-8",
              }}
            />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
