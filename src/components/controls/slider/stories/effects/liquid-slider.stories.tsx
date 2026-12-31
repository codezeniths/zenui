import { Droplets, Plus, RotateCcw } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  LiquidSlider,
  type LiquidSliderTone,
} from "../../effects/liquid-slider";

type VesselVariant = "default" | "surface" | "subtle" | "glass";
type VesselSize = "sm" | "md" | "lg";
type ScenarioKey = "cache" | "storage" | "water";

const VARIANT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "surface", label: "Surface" },
  { value: "subtle", label: "Subtle" },
  { value: "glass", label: "Glass" },
] as const satisfies ReadonlyArray<{ value: VesselVariant; label: string }>;

const SIZE_OPTIONS = [
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
] as const satisfies ReadonlyArray<{ value: VesselSize; label: string }>;

const SCENARIO_OPTIONS = [
  { value: "cache", label: "Redis RAM" },
  { value: "storage", label: "Bucket GB" },
  { value: "water", label: "Hydration ml" },
] as const satisfies ReadonlyArray<{ value: ScenarioKey; label: string }>;

const STEP_OPTIONS = [
  { value: "10", label: "10" },
  { value: "50", label: "50" },
  { value: "250", label: "250" },
] as const;

const SCENARIOS: Record<
  ScenarioKey,
  { label: string; unit: string; max: number; initial: number; bump: number }
> = {
  cache: {
    label: "Redis shard memory",
    unit: "MB",
    max: 2000,
    initial: 1150,
    bump: 500,
  },
  storage: {
    label: "Object vault quota",
    unit: "GB",
    max: 1000,
    initial: 620,
    bump: 150,
  },
  water: {
    label: "Hydration intake",
    unit: "ml",
    max: 2500,
    initial: 1250,
    bump: 500,
  },
};

function LiquidSliderWorkbench() {
  const [tone, setTone] = useState<LiquidSliderTone>("info");
  const [variant, setVariant] = useState<VesselVariant>("glass");
  const [size, setSize] = useState<VesselSize>("md");
  const [scenarioKey, setScenarioKey] = useState<ScenarioKey>("cache");
  const [stepChoice, setStepChoice] = useState<"10" | "50" | "250">("50");
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [isError, setIsError] = useState(false);

  const scenario = SCENARIOS[scenarioKey];
  const [value, setValue] = useState(scenario.initial);

  const handleScenarioChange = (next: ScenarioKey) => {
    setScenarioKey(next);
    setValue(SCENARIOS[next].initial);
  };

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-14"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<LiquidSliderTone>
              label="Color role"
              value={tone}
              onValueChange={setTone}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<VesselVariant>
              label="Vessel"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={setVariant}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<VesselSize>
              label="Size"
              value={size}
              options={SIZE_OPTIONS}
              onValueChange={setSize}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<ScenarioKey>
              label="Scenario"
              value={scenarioKey}
              options={SCENARIO_OPTIONS}
              onValueChange={handleScenarioChange}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs
              label="Step"
              value={stepChoice}
              options={STEP_OPTIONS}
              onValueChange={(next) => {
                setStepChoice(next);
                const step = Number(next);
                setValue((prev) =>
                  Math.min(scenario.max, Math.round(prev / step) * step),
                );
              }}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectField label="States">
              <BackgroundEffectToggle
                pressed={isError}
                onPressedChange={setIsError}
              >
                Error
              </BackgroundEffectToggle>
              <BackgroundEffectToggle
                pressed={readOnly}
                onPressedChange={setReadOnly}
              >
                Read only
              </BackgroundEffectToggle>
              <BackgroundEffectToggle
                pressed={disabled}
                onPressedChange={setDisabled}
              >
                Disabled
              </BackgroundEffectToggle>
            </BackgroundEffectField>
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Quick pour">
              <Button
                type="button"
                size="xs"
                variant="outline"
                disabled={disabled || readOnly}
                onClick={() =>
                  setValue((prev) => Math.min(scenario.max, prev + 250))
                }
              >
                <Plus aria-hidden="true" className="size-3.5" />
                +250 {scenario.unit}
              </Button>
              <Button
                type="button"
                size="xs"
                variant="outline"
                disabled={disabled || readOnly}
                onClick={() =>
                  setValue((prev) =>
                    Math.min(scenario.max, prev + scenario.bump),
                  )
                }
              >
                <Droplets aria-hidden="true" className="size-3.5" />+
                {scenario.bump} {scenario.unit}
              </Button>
              <Button
                type="button"
                size="xs"
                variant="outline"
                disabled={disabled || readOnly}
                onClick={() => setValue(0)}
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                Empty
              </Button>
            </BackgroundEffectField>
          </div>
        </div>
      }
    >
      <div className="flex flex-col items-center gap-5">
        <LiquidSlider
          label={scenario.label}
          value={Math.min(value, scenario.max)}
          onValueChange={setValue}
          min={0}
          max={scenario.max}
          step={Number(stepChoice)}
          unit={scenario.unit}
          tone={tone}
          variant={variant}
          size={size}
          disabled={disabled}
          readOnly={readOnly}
          isError={isError}
        />

        <div className="flex items-center gap-2">
          <Badge
            variant="tint"
            color={isError ? "destructive" : tone}
            size="xs"
          >
            {Math.min(value, scenario.max)} / {scenario.max} {scenario.unit}
          </Badge>
          <Typography as="span" variant="fineprint" color="muted">
            Drag vertically or use arrow keys to stir wave physics
          </Typography>
        </div>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("controls", "slider", "Effects", "liquid-slider"),
  component: LiquidSlider,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Liquid Slider",
  render: () => <LiquidSliderWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const slider = canvas.getByRole("slider", { name: "Redis shard memory" });
    await expect(slider).toHaveAttribute("aria-valuenow", "1150");

    await userEvent.click(canvas.getByRole("button", { name: /\+250 MB/i }));
    await waitFor(async () => {
      await expect(slider).toHaveAttribute("aria-valuenow", "1400");
    });

    await userEvent.click(canvas.getByRole("button", { name: "Empty" }));
    await waitFor(async () => {
      await expect(slider).toHaveAttribute("aria-valuenow", "0");
    });
  },
});
