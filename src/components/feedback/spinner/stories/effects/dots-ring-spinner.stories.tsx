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

import { DotsRingSpinner } from "../../effects/dots-ring-spinner";
import type { SpinnerEffectColor } from "../../effects/_shared/spinner-colors";

const SIZE_OPTIONS = [
  { value: "32", label: "32px" },
  { value: "48", label: "48px" },
  { value: "72", label: "72px" },
  { value: "96", label: "96px" },
] as const;

const DOT_SIZE_OPTIONS = [
  { value: "4", label: "4px" },
  { value: "6", label: "6px" },
  { value: "9", label: "9px" },
] as const;

const DOT_COUNT_OPTIONS = [
  { value: "6", label: "6" },
  { value: "8", label: "8" },
  { value: "12", label: "12" },
  { value: "16", label: "16" },
] as const;

const DURATION_OPTIONS = [
  { value: "0.7", label: "Fast (0.7s)" },
  { value: "1.4", label: "Balanced (1.4s)" },
  { value: "2.4", label: "Slow (2.4s)" },
] as const;

const NEUTRALS = ["current", "neutral", "muted"] as const;

function DotsRingSpinnerWorkbench() {
  const [color, setColor] = useState<SpinnerEffectColor>("primary");
  const [sizeChoice, setSizeChoice] = useState<"32" | "48" | "72" | "96">("48");
  const [dotSizeChoice, setDotSizeChoice] = useState<"4" | "6" | "9">("6");
  const [dotCountChoice, setDotCountChoice] = useState<"6" | "8" | "12" | "16">(
    "8",
  );
  const [durationChoice, setDurationChoice] = useState<"0.7" | "1.4" | "2.4">(
    "1.4",
  );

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
            label="Dot size"
            value={dotSizeChoice}
            options={DOT_SIZE_OPTIONS}
            onValueChange={setDotSizeChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Dot count"
            value={dotCountChoice}
            options={DOT_COUNT_OPTIONS}
            onValueChange={setDotCountChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Duration"
            value={durationChoice}
            options={DURATION_OPTIONS}
            onValueChange={setDurationChoice}
          />
        </>
      }
    >
      <DotsRingSpinner
        key={`${dotCountChoice}-${durationChoice}`}
        color={color}
        size={Number(sizeChoice)}
        dotSize={Number(dotSizeChoice)}
        dotCount={Number(dotCountChoice)}
        duration={Number(durationChoice)}
        label="Polling health checks"
      />
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "dots-ring-spinner"),
  component: DotsRingSpinner,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Dots Ring Spinner",
  render: () => <DotsRingSpinnerWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("status")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "12" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "12" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
