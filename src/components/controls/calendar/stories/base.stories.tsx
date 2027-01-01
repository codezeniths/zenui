import { Badge } from "#components/primitives/badge";
import { Calendar } from "../index";
import type { DateRange } from "react-day-picker";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

import { useState } from "react";

import { Grid } from "#components/layout/grid";

const meta = preview.meta({
  ...title("controls", "calendar", "Base"),
  component: Calendar,
});

export default meta;

function SingleCalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 0, 14));
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="border-line bg-card rounded-xl border p-3">
        <Calendar mode="single" selected={date} onSelect={setDate} />
      </div>
      <Badge variant="surface" size="xs" className="font-mono">
        {date ? date.toDateString() : "No date selected"}
      </Badge>
    </div>
  );
}

function RangeCalendarDemo() {
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2026, 0, 10),
    to: new Date(2026, 0, 18),
  });
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="border-line bg-card rounded-xl border p-3">
        <Calendar
          mode="range"
          selected={range}
          onSelect={setRange}
          defaultMonth={new Date(2026, 0, 1)}
        />
      </div>
      <Badge variant="tint" color="primary" size="xs" className="font-mono">
        {range?.from
          ? `${range.from.toLocaleDateString()} → ${range.to ? range.to.toLocaleDateString() : "…"}`
          : "Select range"}
      </Badge>
    </div>
  );
}

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Calendar playground"
      description="Accessible calendar grid built on react-day-picker supporting single, multiple, range, and multi-month selection."
      specs={["single", "multiple", "range", "numberOfMonths"]}
      surface="ambient"
      height="fit"
    >
      <SingleCalendarDemo />
    </Stage>
  ),
});

export const SelectionModes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Single & range modes"
      title="Calendar selection modes"
      description="Compare single-date and date-range selection calendars with live selection readouts."
      specs={["mode='single'", "mode='range'"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid
        cols="none"
        gap="lg"
        className="mx-auto max-w-4xl grid-cols-1 md:grid-cols-2"
      >
        <div className="border-line bg-section flex flex-col items-center gap-3 rounded-xl border p-5">
          <Typography as="span" className="text-foreground text-sm font-medium">
            Single date
          </Typography>
          <SingleCalendarDemo />
        </div>

        <div className="border-line bg-section flex flex-col items-center gap-3 rounded-xl border p-5">
          <Typography as="span" className="text-foreground text-sm font-medium">
            Date range
          </Typography>
          <RangeCalendarDemo />
        </div>
      </Grid>
    </Stage>
  ),
});
