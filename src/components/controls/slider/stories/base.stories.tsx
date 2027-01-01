import { useState } from "react";

import { Badge } from "#components/primitives/badge";
import { Label } from "#components/fields/label";
import preview from "#.storybook/preview";
import { Slider } from "../index";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const meta = preview.meta({
  ...title("controls", "slider", "Base"),
  component: Slider,
  args: {
    defaultValue: [45],
    min: 0,
    max: 100,
    step: 5,
    orientation: "horizontal",
    disabled: false,
  },
  argTypes: {
    min: { control: "number" },
    max: { control: "number" },
    step: { control: "number" },
    orientation: { control: "select", options: ["horizontal", "vertical"] },
    disabled: { control: "boolean" },
  },
});

export default meta;

function ControlledReadout() {
  const [value, setValue] = useState([60]);
  return (
    <Grid cols="none" gap="sm">
      <div className="flex items-center justify-between">
        <Label>Volume</Label>
        <Typography variant="data" color="primary-ink">
          {value[0]}%
        </Typography>
      </div>
      <Slider
        value={value}
        onValueChange={setValue}
        max={100}
        aria-label="Volume"
      />
    </Grid>
  );
}

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Slider playground"
      description="Accessible range control built on Radix UI Slider supporting single thumbs, dual-thumb ranges, step marks, orientation, and disabled states."
      specs={["single", "range", "marks", "vertical"]}
      surface="ambient"
      height="medium"
    >
      <div
        className={
          args.orientation === "vertical"
            ? "flex h-44 items-center justify-center"
            : "w-full max-w-sm"
        }
      >
        <Slider {...args} aria-label="Slider value" />
      </div>
    </Stage>
  ),
});

export const Configurations = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Thumb modes, marks & orientation"
      title="Slider configurations"
      description="Structured reference comparing single thumb, dual-thumb range, step marks, controlled readout, and vertical orientation."
      specs={["single", "range", "marks", "controlled", "vertical"]}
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
            Mode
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
                Single value
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                defaultValue=[40]
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Standard scalar adjustment such as opacity or volume
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <Slider defaultValue={[40]} aria-label="Single value" />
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
                Dual-thumb range
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                defaultValue=[25, 75]
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Min/max window selection for price or duration filters
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <Slider defaultValue={[25, 75]} aria-label="Price range" />
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-3 px-5 py-6 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Step marks
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                marks=[...]
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Anchored labels positioned along the horizontal scale
            </Typography>
            <div className="min-w-0 pb-3 md:col-span-5">
              <Slider
                defaultValue={[50]}
                step={25}
                marks={[
                  { value: 0, label: "0" },
                  { value: 50, label: "50" },
                  { value: 100, label: "100" },
                ]}
                aria-label="Marked slider"
              />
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
                Controlled readout
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                value + onValueChange
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Live numeric readout paired with a semantic Label
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <ControlledReadout />
            </div>
          </Grid>
        </div>
      </div>
    </Stage>
  ),
});

export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="States"
      subtitle="Orientation & disabled feedback"
      title="Slider states"
      description="Compare active, discrete step, vertical orientation, and disabled slider states."
      specs={["active", "step", "vertical", "disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-section divide-line mx-auto flex w-full max-w-2xl flex-col divide-y rounded-xl border">
        <div className="flex flex-col gap-2 px-5 py-4">
          <div className="flex items-center justify-between gap-2">
            <Label>Active range</Label>
            <Badge variant="tint" color="primary" size="xs">
              Active
            </Badge>
          </div>
          <Slider defaultValue={[35, 80]} aria-label="Active range" />
        </div>

        <div className="flex flex-col gap-2 px-5 py-4">
          <div className="flex items-center justify-between gap-2">
            <Label>Locked threshold</Label>
            <Badge variant="tint" color="neutral" size="xs">
              Disabled
            </Badge>
          </div>
          <Slider defaultValue={[60]} disabled aria-label="Disabled slider" />
        </div>

        <div className="flex items-center justify-between gap-4 px-5 py-5">
          <div className="flex flex-col gap-1">
            <Label>Vertical orientation</Label>
            <Typography as="span" className="text-foreground-muted text-xs">
              orientation=&apos;vertical&apos; for mixer and level controls.
            </Typography>
          </div>
          <div className="flex h-36 items-center gap-6 pr-4">
            <Slider
              orientation="vertical"
              defaultValue={[30]}
              aria-label="Channel 1"
            />
            <Slider
              orientation="vertical"
              defaultValue={[70]}
              aria-label="Channel 2"
            />
          </div>
        </div>
      </div>
    </Stage>
  ),
});
