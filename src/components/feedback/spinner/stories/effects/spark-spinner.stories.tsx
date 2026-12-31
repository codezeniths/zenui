import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import { type SparkPlayState, SparkSpinner } from "../../effects/spark-spinner";
import type { SpinnerEffectColor } from "../../effects/_shared/spinner-colors";

const SIZE_OPTIONS = [
  { value: "20", label: "20px" },
  { value: "36", label: "36px" },
  { value: "56", label: "56px" },
  { value: "72", label: "72px" },
] as const;

const DURATION_OPTIONS = [
  { value: "700", label: "Fast (0.7s)" },
  { value: "1400", label: "Balanced (1.4s)" },
  { value: "2400", label: "Slow (2.4s)" },
] as const;

const PLAY_OPTIONS = [
  { value: "running", label: "Running" },
  { value: "paused", label: "Paused" },
] as const satisfies ReadonlyArray<{ value: SparkPlayState; label: string }>;

const NEUTRALS = ["current", "neutral", "muted"] as const;

function SparkSpinnerWorkbench() {
  const [color, setColor] = useState<SpinnerEffectColor>("primary");
  const [sizeChoice, setSizeChoice] = useState<"20" | "36" | "56" | "72">("36");
  const [durationChoice, setDurationChoice] = useState<"700" | "1400" | "2400">(
    "1400",
  );
  const [playState, setPlayState] = useState<SparkPlayState>("running");

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <>
          <BackgroundEffectRoleSelect<SpinnerEffectColor>
            label="Color role"
            value={color}
            neutrals={NEUTRALS}
            onValueChange={setColor}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Size"
            value={sizeChoice}
            options={SIZE_OPTIONS}
            onValueChange={setSizeChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Duration"
            value={durationChoice}
            options={DURATION_OPTIONS}
            onValueChange={setDurationChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<SparkPlayState>
            label="Playback"
            value={playState}
            options={PLAY_OPTIONS}
            onValueChange={setPlayState}
          />
        </>
      }
    >
      <SparkSpinner
        key={durationChoice}
        color={color}
        size={Number(sizeChoice)}
        duration={Number(durationChoice)}
        playState={playState}
        label="Generating summary"
      />
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "spark-spinner"),
  component: SparkSpinner,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Spark Spinner",
  render: () => <SparkSpinnerWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("status")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Paused" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Paused" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
