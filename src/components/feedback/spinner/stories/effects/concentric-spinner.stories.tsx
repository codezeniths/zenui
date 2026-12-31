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

import { ConcentricSpinner } from "../../effects/concentric-spinner";
import type { SpinnerEffectColor } from "../../effects/_shared/spinner-colors";

type RingOverride = "auto" | SpinnerEffectColor;

const SIZE_OPTIONS = [
  { value: "28", label: "28px" },
  { value: "48", label: "48px" },
  { value: "72", label: "72px" },
  { value: "96", label: "96px" },
] as const;

const STROKE_OPTIONS = [
  { value: "1.5", label: "1.5px" },
  { value: "2.5", label: "2.5px" },
  { value: "4", label: "4px" },
] as const;

const SPEED_OPTIONS = [
  { value: "0.8", label: "Fast (0.8s)" },
  { value: "2", label: "Balanced (2s)" },
  { value: "3.5", label: "Slow (3.5s)" },
] as const;

const NEUTRALS = ["current", "neutral", "muted"] as const;
const OVERRIDE_NEUTRALS = ["auto", "current", "neutral", "muted"] as const;

function ConcentricSpinnerWorkbench() {
  const [color, setColor] = useState<SpinnerEffectColor>("primary");
  const [outerColor, setOuterColor] = useState<RingOverride>("auto");
  const [middleColor, setMiddleColor] = useState<RingOverride>("auto");
  const [innerColor, setInnerColor] = useState<RingOverride>("auto");
  const [sizeChoice, setSizeChoice] = useState<"28" | "48" | "72" | "96">("48");
  const [strokeChoice, setStrokeChoice] = useState<"1.5" | "2.5" | "4">("2.5");
  const [speedChoice, setSpeedChoice] = useState<"0.8" | "2" | "3.5">("2");

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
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
              label="Stroke"
              value={strokeChoice}
              options={STROKE_OPTIONS}
              onValueChange={setStrokeChoice}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Speed"
              value={speedChoice}
              options={SPEED_OPTIONS}
              onValueChange={setSpeedChoice}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<RingOverride>
              label="Outer ring"
              value={outerColor}
              neutrals={OVERRIDE_NEUTRALS}
              onValueChange={setOuterColor}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectRoleSelect<RingOverride>
              label="Middle ring"
              value={middleColor}
              neutrals={OVERRIDE_NEUTRALS}
              onValueChange={setMiddleColor}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectRoleSelect<RingOverride>
              label="Inner ring"
              value={innerColor}
              neutrals={OVERRIDE_NEUTRALS}
              onValueChange={setInnerColor}
            />
          </div>
        </div>
      }
    >
      <ConcentricSpinner
        key={speedChoice}
        color={color}
        outerColor={outerColor === "auto" ? undefined : outerColor}
        middleColor={middleColor === "auto" ? undefined : middleColor}
        innerColor={innerColor === "auto" ? undefined : innerColor}
        size={Number(sizeChoice)}
        strokeWidth={Number(strokeChoice)}
        speed={Number(speedChoice)}
        label="Synchronizing replicas"
      />
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "concentric-spinner"),
  component: ConcentricSpinner,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Concentric Spinner",
  render: () => <ConcentricSpinnerWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("status")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "72px" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "72px" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
