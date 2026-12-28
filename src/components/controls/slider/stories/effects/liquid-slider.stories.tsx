import { Droplets, Plus, RotateCcw } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  LIQUID_SLIDER_TONES,
  LiquidSlider,
  type LiquidSliderTone,
} from "../../effects/liquid-slider";

const TONE_LABELS: Readonly<Record<LiquidSliderTone, string>> = {
  primary: "Primary",
  secondary: "Secondary",
  success: "Success",
  warning: "Warning",
  info: "Info",
  destructive: "Destructive",
  rose: "Rose",
  orange: "Orange",
  amber: "Amber",
  gold: "Gold",
  olive: "Olive",
  emerald: "Emerald",
  teal: "Teal",
  cyan: "Cyan",
  indigo: "Indigo",
  violet: "Violet",
  fuchsia: "Fuchsia",
};

const VESSEL_VARIANTS = ["default", "surface", "subtle", "glass"] as const;
const VESSEL_SIZES = ["sm", "md", "lg"] as const;

function ControlledPourDemo() {
  const [intake, setIntake] = useState(750);

  return (
    <div
      data-flow="liquid-slider-pour"
      className="flex flex-col items-center gap-6"
    >
      <LiquidSlider
        label="Hydration intake"
        value={intake}
        onValueChange={setIntake}
        min={0}
        max={2500}
        step={50}
        unit="ml"
        tone="info"
        variant="glass"
      />

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          leftIcon={<Plus aria-hidden="true" className="size-3.5" />}
          onClick={() => setIntake((prev) => Math.min(2500, prev + 250))}
        >
          +250 ml
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          leftIcon={
            <Droplets aria-hidden="true" className="text-info-ink size-3.5" />
          }
          onClick={() => setIntake((prev) => Math.min(2500, prev + 500))}
        >
          +500 ml
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          leftIcon={<RotateCcw aria-hidden="true" className="size-3.5" />}
          onClick={() => setIntake(0)}
        >
          Empty
        </Button>
      </div>
    </div>
  );
}

const meta = preview.meta({
  ...title("controls", "slider", "Effects", "liquid-slider"),
  component: LiquidSlider,
  tags: ["!autodocs"],
  args: {
    value: 1250,
    min: 0,
    max: 2000,
    step: 50,
    unit: "ml",
    label: "Water today",
    tone: "info",
    variant: "default",
    size: "md",
    isError: false,
    disabled: false,
    readOnly: false,
  },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 2000, step: 50 } },
    min: { control: "number" },
    max: { control: "number" },
    step: { control: "number" },
    unit: { control: "text" },
    label: { control: "text" },
    tone: { control: "select", options: [...LIQUID_SLIDER_TONES] },
    variant: { control: "inline-radio", options: [...VESSEL_VARIANTS] },
    size: { control: "inline-radio", options: [...VESSEL_SIZES] },
    isError: { control: "boolean" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Liquid Slider",
  render: ({ value, min, max, step, ...args }) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="LiquidSlider"
        title="Interactive Playground"
        description="Tune level, range, step, unit, label, semantic fluid tone, vessel finish, size, and error or locked states. Drag vertically inside the cylinder or use arrow keys."
        specs={["1D wave physics", "rising bubbles", "17 tones", "keyboard"]}
        surface="ambient"
        align="center"
        height="medium"
      >
        <LiquidSlider
          key={`${value}-${min}-${max}-${step}`}
          defaultValue={value}
          min={min}
          max={max}
          step={step}
          {...args}
        />
      </Stage>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Stage
          category="Stage 1"
          subtitle="Interactive pour & bubble physics"
          title="Controlled pour with quick-pour presets"
          description="Drag vertically inside the cylinder to stir the fluid surface or tap quick-pour presets to trigger spring-driven level rises and rising bubbles."
          specs={[
            "controlled value",
            "1D wave physics + bubbles",
            "keyboard accessible",
          ]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <Card variant="section" className="mx-auto w-full max-w-2xl">
            <CardContent className="flex justify-center py-8">
              <ControlledPourDemo />
            </CardContent>
          </Card>
        </Stage>

        <Stage
          category="Stage 2"
          subtitle="Full 17-role semantic & categorical palette"
          title="All 17 fluid tones"
          description="Fluid body, bright meniscus mix, and glass depth adapt automatically across every semantic and categorical palette token in both light and dark modes."
          specs={["17 palette roles", "automatic meniscus mix"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={4}>
            {LIQUID_SLIDER_TONES.map((tone, index) => (
              <Card key={tone} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-3 p-4">
                  <LiquidSlider
                    label={TONE_LABELS[tone]}
                    defaultValue={35 + ((index * 13) % 55)}
                    min={0}
                    max={100}
                    step={5}
                    unit="%"
                    tone={tone}
                    size="sm"
                  />
                  <Badge
                    variant="tint"
                    color={tone}
                    size="xs"
                    className="font-mono"
                  >
                    {tone}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </Stage>

        <Stage
          category="Stage 3"
          subtitle="Vessel finishes & dimensional ladder"
          title="Vessel variants & sizes"
          description="Compare default, surface, subtle, and glass vessel finishes alongside sm, md, and lg cylinder dimensions."
          specs={["default / surface / subtle / glass", "sm / md / lg"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="flex flex-col gap-8">
            <Matrix columns={4}>
              {VESSEL_VARIANTS.map((variant) => (
                <Card key={variant} variant="section" className="h-full">
                  <CardContent className="flex flex-col items-center gap-3 p-4">
                    <LiquidSlider
                      label={variant}
                      defaultValue={60}
                      min={0}
                      max={100}
                      step={5}
                      unit="%"
                      tone="cyan"
                      variant={variant}
                      size="sm"
                    />
                    <Typography variant="fineprint" family="mono" color="muted">
                      variant=&quot;{variant}&quot;
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Matrix>

            <div className="flex flex-wrap items-end justify-center gap-6">
              {VESSEL_SIZES.map((size) => (
                <div key={size} className="flex flex-col items-center gap-2">
                  <LiquidSlider
                    label={`Size ${size}`}
                    defaultValue={68}
                    min={0}
                    max={100}
                    step={2}
                    unit="%"
                    tone="primary"
                    size={size}
                  />
                  <Typography variant="fineprint" family="mono" color="muted">
                    size=&quot;{size}&quot;
                  </Typography>
                </div>
              ))}
            </div>
          </div>
        </Stage>

        <Stage
          category="Stage 4"
          subtitle="Validation & locked states"
          title="Error, read-only & disabled states"
          description="Inspect critical threshold highlighting with isError alongside non-interactive readOnly telemetry and disabled vessel states."
          specs={["isError", "readOnly", "disabled"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-3 p-5">
                <LiquidSlider
                  label="Thermal load"
                  defaultValue={92}
                  min={0}
                  max={100}
                  unit="%"
                  tone="destructive"
                  size="sm"
                  isError
                />
                <Badge variant="tint" color="destructive" size="xs">
                  isError
                </Badge>
              </CardContent>
            </Card>

            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-3 p-5">
                <LiquidSlider
                  label="Telemetry"
                  defaultValue={42}
                  min={0}
                  max={100}
                  unit="%"
                  tone="emerald"
                  size="sm"
                  readOnly
                />
                <Badge variant="tint" color="emerald" size="xs">
                  readOnly
                </Badge>
              </CardContent>
            </Card>

            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-3 p-5">
                <LiquidSlider
                  label="Locked level"
                  defaultValue={60}
                  min={0}
                  max={100}
                  unit="%"
                  tone="indigo"
                  size="sm"
                  disabled
                />
                <Badge variant="tint" color="neutral" size="xs">
                  disabled
                </Badge>
              </CardContent>
            </Card>
          </Matrix>
        </Stage>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const flowRoot = canvasElement.querySelector<HTMLElement>(
      '[data-flow="liquid-slider-pour"]',
    );
    await expect(flowRoot).toBeTruthy();
    if (!flowRoot) return;

    const canvas = within(flowRoot);
    const slider = canvas.getByRole("slider", { name: "Hydration intake" });
    await expect(slider).toHaveAttribute("aria-valuenow", "750");

    await userEvent.click(canvas.getByRole("button", { name: "+250 ml" }));
    await waitFor(async () => {
      await expect(slider).toHaveAttribute("aria-valuenow", "1000");
    });

    await userEvent.click(canvas.getByRole("button", { name: "+500 ml" }));
    await waitFor(async () => {
      await expect(slider).toHaveAttribute("aria-valuenow", "1500");
    });

    await userEvent.click(canvas.getByRole("button", { name: "Empty" }));
    await waitFor(async () => {
      await expect(slider).toHaveAttribute("aria-valuenow", "0");
    });
  },
});
