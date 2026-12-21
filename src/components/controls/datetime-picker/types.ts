import type * as React from "react";
import type { DateRange } from "react-day-picker";
import type { VariantProps } from "class-variance-authority";

import type { datePickerTriggerVariants } from "./date-picker.variants";
import type { timePickerVariants } from "./time-picker.variants";

export type DateTimePickerVariantProps = VariantProps<
  typeof datePickerTriggerVariants
>;
export type DatePickerVariantProps = VariantProps<
  typeof datePickerTriggerVariants
>;
export type TimePickerVariantProps = VariantProps<typeof timePickerVariants>;

export interface DateTimePickerProps extends DateTimePickerVariantProps {
  /** Controlled open state of the popover. */
  open?: boolean | undefined;
  /** Initial open state of the popover for uncontrolled usage. */
  defaultOpen?: boolean | undefined;
  /** Callback fired when the open state changes. */
  onOpenChange?: ((open: boolean) => void) | undefined;
  /** Whether to render inside a Radix Portal. Defaults to true. */
  portal?: boolean | undefined;
  /** Selected Date with hours and minutes. */
  selected?: Date | undefined;
  /** Initial selected date for uncontrolled usage. */
  defaultDate?: Date | undefined;
  /** Callback fired when date or time changes. */
  onSelect?: ((date: Date | undefined) => void) | undefined;
  /** Placeholder text. Defaults to "Pick date and time". */
  placeholder?: string | undefined;
  /** 12-hour or 24-hour time format. Defaults to 12. */
  timeFormat?: "12" | "24" | undefined;
  /** Enable Month and Year dropdown Selects in the calendar. */
  enableYearMonthSelect?: boolean | undefined;
  /** Time picker layout type: "select" or "wheel". Defaults to "select". */
  timePickerType?: "select" | "wheel" | undefined;
  /** Positioning of the time selector section. */
  timePlacement?: "bottom" | "side" | "top" | undefined;
  /** Earliest selectable year when year dropdown is active. */
  fromYear?: number | undefined;
  /** Latest selectable year when year dropdown is active. */
  toYear?: number | undefined;
  /** Disabled state. */
  disabled?: boolean | undefined;
  /** Error state highlight. */
  isError?: boolean | undefined;
  /** Container className. */
  className?: string | undefined;
  /** Ref forwarded to the trigger button. */
  ref?: React.Ref<HTMLButtonElement> | undefined;
}

export interface DatePickerProps extends DatePickerVariantProps {
  /** Controlled open state of the popover. */
  open?: boolean | undefined;
  /** Initial open state of the popover for uncontrolled usage. */
  defaultOpen?: boolean | undefined;
  /** Callback fired when the open state changes. */
  onOpenChange?: ((open: boolean) => void) | undefined;
  /** Whether to render inside a Radix Portal. Defaults to true. */
  portal?: boolean | undefined;
  /** Selected date value. */
  selected?: Date | undefined;
  /** Initial selected date for uncontrolled usage. */
  defaultDate?: Date | undefined;
  /** Callback fired when date is selected. */
  onSelect?: ((date: Date | undefined) => void) | undefined;
  /** Placeholder text when no date selected. */
  placeholder?: string | undefined;
  /** date-fns format string. Defaults to "PPP". */
  formatStr?: string | undefined;
  /** Enable Month and Year dropdown Selects in the calendar header. */
  enableYearMonthSelect?: boolean | undefined;
  /** Earliest selectable year when year dropdown is active. */
  fromYear?: number | undefined;
  /** Latest selectable year when year dropdown is active. */
  toYear?: number | undefined;
  /** Disabled state. */
  disabled?: boolean | undefined;
  /** Error state highlight. */
  isError?: boolean | undefined;
  /** Additional container className. */
  className?: string | undefined;
  /** Ref forwarded to the trigger button. */
  ref?: React.Ref<HTMLButtonElement> | undefined;
}

export interface DateRangePreset {
  label: string;
  getRange: () => DateRange;
}

export interface DateRangePickerProps extends DatePickerVariantProps {
  /** Controlled open state of the popover. */
  open?: boolean | undefined;
  /** Initial open state of the popover for uncontrolled usage. */
  defaultOpen?: boolean | undefined;
  /** Callback fired when the open state changes. */
  onOpenChange?: ((open: boolean) => void) | undefined;
  /** Whether to render inside a Radix Portal. Defaults to true. */
  portal?: boolean | undefined;
  /** Selected date range value. */
  selected?: DateRange | undefined;
  /** Initial selected date range for uncontrolled usage. */
  defaultRange?: DateRange | undefined;
  /** Callback fired when date range is selected. */
  onSelect?: ((range: DateRange | undefined) => void) | undefined;
  /** Placeholder text when no range selected. */
  placeholder?: string | undefined;
  /** Currently displayed month for the calendar view. */
  month?: Date | undefined;
  /** Default month for uncontrolled usage. */
  defaultMonth?: Date | undefined;
  /** Callback fired when navigating months. */
  onMonthChange?: ((month: Date) => void) | undefined;
  /** Quick range preset buttons. Defaults to true. */
  presets?: boolean | DateRangePreset[] | undefined;
  /** Disabled state. */
  disabled?: boolean | undefined;
  /** Error state highlight. */
  isError?: boolean | undefined;
  /** Additional container className. */
  className?: string | undefined;
  /** Ref forwarded to the trigger button. */
  ref?: React.Ref<HTMLButtonElement> | undefined;
}

export interface TimePickerProps extends TimePickerVariantProps {
  /** Current time string, e.g. "14:30" or "02:30 PM". */
  value?: string | undefined;
  /** Default time string for uncontrolled usage. */
  defaultValue?: string | undefined;
  /** Callback fired when time changes. */
  onChange?: ((time: string) => void) | undefined;
  /** 12-hour (with AM/PM) or 24-hour clock format. Defaults to 12. */
  format?: "12" | "24" | undefined;
  /** Step increment for minutes. Defaults to 5. */
  minuteStep?: number | undefined;
  /** Disabled state. */
  disabled?: boolean | undefined;
  /** Error state highlight. */
  isError?: boolean | undefined;
  /** Container className. */
  className?: string | undefined;
  /** Ref forwarded to the container element. */
  ref?: React.Ref<HTMLDivElement> | undefined;
}

export interface WheelTimeValue {
  hour: string;
  minute: string;
  period?: "AM" | "PM" | "am" | "pm" | undefined;
}

export interface WheelTimePickerProps {
  /** Current value object with hour, minute, and period. */
  value?: WheelTimeValue | undefined;
  /** Default value for uncontrolled usage. */
  defaultValue?: WheelTimeValue | undefined;
  /** Callback fired when wheel selection settles. */
  onChange?:
    | ((val: {
        hour: string;
        minute: string;
        period?: string | undefined;
      }) => void)
    | undefined;
  /** 12-hour or 24-hour format. Defaults to 12. */
  format?: "12" | "24" | undefined;
  /** Container className. */
  className?: string | undefined;
  /** Ref forwarded to the container element. */
  ref?: React.Ref<HTMLDivElement> | undefined;
}
