"use client";

import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { type ComponentProps, type ReactNode, useMemo } from "react";

import { cn } from "#lib/cn";

export function CompactPickerSelect(props: SelectPrimitive.SelectProps) {
  return <SelectPrimitive.Root {...props} />;
}

export interface CompactPickerTriggerProps extends ComponentProps<
  typeof SelectPrimitive.Trigger
> {
  className?: string | undefined;
  children?: ReactNode | undefined;
}

export function CompactPickerTrigger({
  className,
  children,
  ...props
}: CompactPickerTriggerProps) {
  return (
    <SelectPrimitive.Trigger
      className={cn(
        "border-line bg-card text-card-foreground inline-flex h-7 items-center justify-between gap-1.5 rounded-md border px-2 text-xs font-medium transition-colors duration-150",
        "hover:bg-section hover:text-section-foreground",
        "focus-visible:outline-halo focus-visible:outline-2 focus-visible:outline-offset-1",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDown className="text-foreground-muted size-3 shrink-0 opacity-70" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export function CompactPickerValue(props: SelectPrimitive.SelectValueProps) {
  return <SelectPrimitive.Value {...props} />;
}

export interface CompactPickerContentProps extends ComponentProps<
  typeof SelectPrimitive.Content
> {
  className?: string | undefined;
  children?: ReactNode | undefined;
  portalled?: boolean | undefined;
  showScrollButtons?: boolean | undefined;
}

export function CompactPickerContent({
  className,
  children,
  position = "popper",
  sideOffset = 4,
  portalled = true,
  showScrollButtons = false,
  ...props
}: CompactPickerContentProps) {
  const content = (
    <SelectPrimitive.Content
      position={position}
      sideOffset={sideOffset}
      className={cn(
        "z-popover border-line bg-popover text-popover-foreground relative max-h-56 overflow-hidden rounded-lg border p-1",
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
        position === "popper" && "zen-compact-picker-content",
        className,
      )}
      {...props}
    >
      {showScrollButtons && (
        <SelectPrimitive.ScrollUpButton className="text-popover-foreground-muted flex cursor-default items-center justify-center py-1">
          <ChevronUp className="size-3" />
        </SelectPrimitive.ScrollUpButton>
      )}
      <SelectPrimitive.Viewport className="zen-compact-picker-viewport space-y-0.5 p-0.5">
        {children}
      </SelectPrimitive.Viewport>
      {showScrollButtons && (
        <SelectPrimitive.ScrollDownButton className="text-popover-foreground-muted flex cursor-default items-center justify-center py-1">
          <ChevronDown className="size-3" />
        </SelectPrimitive.ScrollDownButton>
      )}
    </SelectPrimitive.Content>
  );

  return portalled ? (
    <SelectPrimitive.Portal>{content}</SelectPrimitive.Portal>
  ) : (
    content
  );
}

export interface CompactPickerItemProps extends ComponentProps<
  typeof SelectPrimitive.Item
> {
  className?: string | undefined;
  centered?: boolean | undefined;
  children?: ReactNode | undefined;
}

export function CompactPickerItem({
  className,
  centered = false,
  children,
  ...props
}: CompactPickerItemProps) {
  return (
    <SelectPrimitive.Item
      className={cn(
        "text-popover-foreground relative flex h-7 w-full cursor-pointer items-center rounded-md px-2 font-sans text-xs transition-colors duration-150 outline-none select-none",
        centered
          ? "justify-center text-center font-mono"
          : "justify-between text-left",
        "hover:bg-section hover:text-section-foreground",
        "data-[state=checked]:bg-primary-subtle data-[state=checked]:text-primary-ink data-[state=checked]:font-semibold",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      {!centered && (
        <SelectPrimitive.ItemIndicator className="text-primary-ink ml-1.5 inline-flex items-center">
          <Check className="size-3" />
        </SelectPrimitive.ItemIndicator>
      )}
    </SelectPrimitive.Item>
  );
}

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export interface MonthYearSelectProps {
  currentMonth: Date;
  onMonthChange: (nextMonth: Date) => void;
  fromYear?: number | undefined;
  toYear?: number | undefined;
  className?: string | undefined;
}

/**
 * Month and year dual select header for DatePicker and DateTimePicker.
 */
export function MonthYearSelect({
  currentMonth,
  onMonthChange,
  fromYear,
  toYear,
  className,
}: MonthYearSelectProps) {
  const currentYearNow = new Date().getFullYear();
  const maxYear = toYear ?? currentYearNow;
  const minYear = fromYear ?? currentYearNow - 100;

  const years = useMemo(() => {
    const list: number[] = [];
    for (let y = maxYear; y >= minYear; y--) {
      list.push(y);
    }
    return list;
  }, [minYear, maxYear]);

  return (
    <div
      data-slot="month-year-select"
      className={cn(
        "border-line mb-2 flex items-center gap-2 border-b pb-2.5",
        className,
      )}
    >
      <CompactPickerSelect
        value={String(currentMonth.getMonth())}
        onValueChange={(val) => {
          const nextMonth = parseInt(val, 10);
          onMonthChange(new Date(currentMonth.getFullYear(), nextMonth, 1));
        }}
      >
        <CompactPickerTrigger
          aria-label="Month"
          className="zen-compact-picker-month-trigger"
        >
          <CompactPickerValue>
            {MONTH_NAMES[currentMonth.getMonth()]}
          </CompactPickerValue>
        </CompactPickerTrigger>
        <CompactPickerContent className="zen-compact-picker-month-content">
          {MONTH_NAMES.map((name, idx) => (
            <CompactPickerItem key={name} value={String(idx)}>
              {name}
            </CompactPickerItem>
          ))}
        </CompactPickerContent>
      </CompactPickerSelect>

      <CompactPickerSelect
        value={String(currentMonth.getFullYear())}
        onValueChange={(val) => {
          const nextYear = parseInt(val, 10);
          onMonthChange(new Date(nextYear, currentMonth.getMonth(), 1));
        }}
      >
        <CompactPickerTrigger
          aria-label="Year"
          className="zen-compact-picker-year-trigger font-mono"
        >
          <CompactPickerValue>{currentMonth.getFullYear()}</CompactPickerValue>
        </CompactPickerTrigger>
        <CompactPickerContent className="zen-compact-picker-year-content">
          {years.map((y) => (
            <CompactPickerItem key={y} value={String(y)} centered>
              {y}
            </CompactPickerItem>
          ))}
        </CompactPickerContent>
      </CompactPickerSelect>
    </div>
  );
}
