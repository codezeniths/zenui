import {
  DatePicker,
  DateRangePicker,
  DateTimePicker,
  TimePicker,
  WheelTimePicker,
} from "../index";
import { Badge } from "#components/primitives/badge";
import { Label } from "#components/fields/label";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS = [
  {
    variant: "default" as const,
    label: "Default (outline)",
    usage: "Standard bordered trigger matching Input density",
  },
  {
    variant: "subtle" as const,
    label: "Subtle",
    usage: "Quiet section surface for sidebars and compact filters",
  },
  {
    variant: "ghost" as const,
    label: "Ghost",
    usage: "Frameless trigger suited for inline calendar headers",
  },
];

const SIZES = [
  { size: "sm" as const, px: "32px" },
  { size: "md" as const, px: "40px" },
  { size: "lg" as const, px: "48px" },
];

const meta = preview.meta({
  ...title("controls", "datetime-picker", "Base"),
  component: DateTimePicker,
  args: {
    placeholder: "Pick date and time",
    size: "md",
    variant: "default",
    timeFormat: "12",
    timePickerType: "select",
    disabled: false,
    isError: false,
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    variant: { control: "select", options: ["default", "subtle", "ghost"] },
    timeFormat: { control: "select", options: ["12", "24"] },
    timePickerType: { control: "select", options: ["select", "wheel"] },
    disabled: { control: "boolean" },
    isError: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="DateTimePicker playground"
      description="Modular date, date-range, time, and 3D drum wheel pickers with flat named exports and shared density variants."
      specs={["DatePicker", "DateRangePicker", "TimePicker", "WheelTimePicker"]}
      surface="ambient"
      height="medium"
    >
      <div className="flex w-full max-w-xs flex-col gap-1.5">
        <Label>Schedule window</Label>
        <DateTimePicker {...args} />
      </div>
    </Stage>
  ),
});

export const FamilyComponents = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Parts"
      subtitle="All exported picker primitives"
      title="Date, range, time, and wheel pickers"
      description="Structured overview of every picker utility exported from the datetime-picker family."
      specs={["single", "range + presets", "12h / 24h", "wheel"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card mx-auto w-full max-w-4xl overflow-hidden rounded-xl border">
        <div className="border-line bg-section hidden items-center gap-4 border-b px-6 py-3 md:grid md:grid-cols-12">
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-3"
          >
            Component
          </Typography>
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-4"
          >
            Purpose
          </Typography>
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-5"
          >
            Preview
          </Typography>
        </div>

        <div className="divide-line divide-y">
          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-3 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                DatePicker
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                enableYearMonthSelect
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Single-date popover with optional month/year jump dropdowns
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <DatePicker enableYearMonthSelect placeholder="Pick a date" />
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-3 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                DateRangePicker
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                presets
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Start/end range picker with quick relative date presets
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <DateRangePicker presets placeholder="Pick a range" />
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-3 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                TimePicker
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                format=&apos;12&apos; | &apos;24&apos;
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Compact time selector supporting 12-hour and 24-hour clocks
            </Typography>
            <div className="flex flex-wrap items-center gap-3 md:col-span-5">
              <TimePicker format="12" defaultValue="09:30 AM" />
              <TimePicker format="24" defaultValue="18:45" />
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-3 px-5 py-5 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                WheelTimePicker
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                3D drum scroll
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Scrollable column drum picker usable standalone or in popovers
            </Typography>
            <div className="flex justify-start md:col-span-5">
              <WheelTimePicker
                defaultValue={{ hour: "09", minute: "30", period: "AM" }}
              />
            </div>
          </Grid>
        </div>
      </div>
    </Stage>
  ),
});

export const VariantsAndSizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Scales"
      subtitle="Triggers, heights & states"
      title="DateTimePicker variants, sizes, and states"
      description="Compare default, subtle, and ghost triggers across sm, md, lg heights plus error and disabled states."
      specs={["default / subtle / ghost", "sm–lg", "isError / disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <Grid
          cols="none"
          gap="none"
          className="grid-cols-1 gap-5 sm:grid-cols-3"
        >
          {VARIANTS.map((row) => (
            <div key={row.variant} className="flex flex-col gap-2">
              <DatePicker variant={row.variant} placeholder={row.label} />
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                variant=&apos;{row.variant}&apos;
              </Typography>
            </div>
          ))}
        </Grid>

        <Grid
          cols="none"
          gap="none"
          className="border-line grid-cols-1 items-end gap-5 border-t pt-6 sm:grid-cols-3"
        >
          {SIZES.map(({ size, px }) => (
            <div key={size} className="flex flex-col gap-2">
              <DatePicker size={size} placeholder={`Size ${size}`} />
              <div className="flex items-center justify-between px-0.5">
                <Typography
                  as="span"
                  className="text-foreground font-mono text-xs font-medium"
                >
                  {size}
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {px}
                </Typography>
              </div>
            </div>
          ))}
        </Grid>

        <div className="border-line bg-section divide-line flex flex-col divide-y rounded-xl border">
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="flex items-center gap-2">
              <Label>Invalid deadline</Label>
              <Badge variant="tint" color="destructive" size="xs">
                Error
              </Badge>
            </div>
            <DateTimePicker isError placeholder="Required date" />
          </div>
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="flex items-center gap-2">
              <Label>Locked schedule</Label>
              <Badge variant="tint" color="neutral" size="xs">
                Disabled
              </Badge>
            </div>
            <DateTimePicker disabled placeholder="Unavailable" />
          </div>
        </div>
      </div>
    </Stage>
  ),
});
