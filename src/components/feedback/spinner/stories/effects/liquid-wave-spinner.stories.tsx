import { expect, userEvent, waitFor, within } from "storybook/test";
import { RotateCcw } from "lucide-react";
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
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import {
  LiquidWaveSpinner,
  type LiquidWaveSpinnerSize,
} from "../../effects/liquid-wave-spinner";
import type { SpinnerEffectColor } from "../../effects/_shared/spinner-colors";

const SIZE_OPTIONS = [
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
] as const satisfies ReadonlyArray<{
  value: LiquidWaveSpinnerSize;
  label: string;
}>;

const INTERVAL_OPTIONS = [
  { value: "1200", label: "Fast (1.2s)" },
  { value: "2200", label: "Balanced (2.2s)" },
  { value: "3600", label: "Slow (3.6s)" },
] as const;

const NEUTRALS = ["current", "neutral", "muted"] as const;

function LiquidWaveSpinnerWorkbench() {
  const [color, setColor] = useState<SpinnerEffectColor>("primary");
  const [size, setSize] = useState<LiquidWaveSpinnerSize>("md");
  const [intervalChoice, setIntervalChoice] = useState<
    "1200" | "2200" | "3600"
  >("2200");
  const [hideText, setHideText] = useState(false);
  const [round, setRound] = useState(0);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-12 sm:p-20"
      controls={
        <>
          <BackgroundEffectRoleSelect<SpinnerEffectColor>
            label="Color role"
            value={color}
            neutrals={NEUTRALS}
            onValueChange={setColor}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<LiquidWaveSpinnerSize>
            label="Size"
            value={size}
            options={SIZE_OPTIONS}
            onValueChange={setSize}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Phrase interval"
            value={intervalChoice}
            options={INTERVAL_OPTIONS}
            onValueChange={setIntervalChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Options">
            <BackgroundEffectToggle
              pressed={hideText}
              onPressedChange={setHideText}
            >
              Hide text
            </BackgroundEffectToggle>
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={() => setRound((prev) => prev + 1)}
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Replay fill
            </Button>
          </BackgroundEffectField>
        </>
      }
    >
      <LiquidWaveSpinner
        key={round}
        color={color}
        size={size}
        interval={Number(intervalChoice)}
        hideText={hideText}
        label="Calibrating edge cluster"
      />
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "liquid-wave-spinner"),
  component: LiquidWaveSpinner,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Liquid Wave Spinner",
  render: () => <LiquidWaveSpinnerWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("status")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Hide text" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Hide text" }),
      ).toHaveAttribute("aria-pressed", "true");
    });
  },
});
