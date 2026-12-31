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
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import {
  OrbitalSpinner,
  type OrbitalSpinnerMessagePlacement,
} from "../../effects/orbital-spinner";
import type { SpinnerEffectColor } from "../../effects/_shared/spinner-colors";

type RingOverride = "auto" | SpinnerEffectColor;

const SIZE_OPTIONS = [
  { value: "36", label: "36px" },
  { value: "56", label: "56px" },
  { value: "80", label: "80px" },
] as const;

const STROKE_OPTIONS = [
  { value: "1.5", label: "1.5px" },
  { value: "2", label: "2px" },
  { value: "3.5", label: "3.5px" },
] as const;

const SPEED_OPTIONS = [
  { value: "0.6", label: "Fast (0.6s)" },
  { value: "1.2", label: "Balanced (1.2s)" },
  { value: "2.4", label: "Slow (2.4s)" },
] as const;

const PLACEMENT_OPTIONS = [
  { value: "top", label: "Top" },
  { value: "bottom", label: "Bottom" },
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
] as const satisfies ReadonlyArray<{
  value: OrbitalSpinnerMessagePlacement;
  label: string;
}>;

const NEUTRALS = ["current", "neutral", "muted"] as const;
const OVERRIDE_NEUTRALS = ["auto", "current", "neutral", "muted"] as const;

function OrbitalSpinnerWorkbench() {
  const [color, setColor] = useState<SpinnerEffectColor>("primary");
  const [outerColor, setOuterColor] = useState<RingOverride>("auto");
  const [middleColor, setMiddleColor] = useState<RingOverride>("auto");
  const [innerColor, setInnerColor] = useState<RingOverride>("auto");
  const [sizeChoice, setSizeChoice] = useState<"36" | "56" | "80">("56");
  const [strokeChoice, setStrokeChoice] = useState<"1.5" | "2" | "3.5">("2");
  const [speedChoice, setSpeedChoice] = useState<"0.6" | "1.2" | "2.4">("1.2");
  const [showMessage, setShowMessage] = useState(true);
  const [placement, setPlacement] =
    useState<OrbitalSpinnerMessagePlacement>("bottom");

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
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Message">
              <BackgroundEffectToggle
                pressed={showMessage}
                onPressedChange={setShowMessage}
              >
                Show label
              </BackgroundEffectToggle>
            </BackgroundEffectField>
            {showMessage && (
              <>
                <BackgroundEffectDivider />
                <BackgroundEffectTabs<OrbitalSpinnerMessagePlacement>
                  label="Placement"
                  value={placement}
                  options={PLACEMENT_OPTIONS}
                  onValueChange={setPlacement}
                />
              </>
            )}
          </div>
        </div>
      }
    >
      <OrbitalSpinner
        key={speedChoice}
        color={color}
        outerColor={outerColor === "auto" ? undefined : outerColor}
        middleColor={middleColor === "auto" ? undefined : middleColor}
        innerColor={innerColor === "auto" ? undefined : innerColor}
        size={Number(sizeChoice)}
        strokeWidth={Number(strokeChoice)}
        speed={Number(speedChoice)}
        message={showMessage ? "Syncing edge replicas..." : undefined}
        messagePlacement={placement}
        label="Syncing edge replicas"
      />
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "orbital-spinner"),
  component: OrbitalSpinner,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Orbital Spinner",
  render: () => <OrbitalSpinnerWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Syncing edge replicas...")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Right" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Right" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
