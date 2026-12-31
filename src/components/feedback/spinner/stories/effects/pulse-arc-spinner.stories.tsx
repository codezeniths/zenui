import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectRoleSelect,
  BackgroundEffectSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  type PulseArcIcon,
  type PulseArcMode,
  type PulseArcRole,
  PulseArcSpinner,
} from "../../effects/pulse-arc-spinner";
import type { SpinnerEffectColor } from "../../effects/_shared/spinner-colors";

type AccentOverride = "auto" | SpinnerEffectColor;
type IconChoice = "auto" | PulseArcIcon;

const MODE_OPTIONS = [
  { value: "inline", label: "Inline" },
  { value: "overlay", label: "Overlay" },
] as const satisfies ReadonlyArray<{ value: PulseArcMode; label: string }>;

const SIZE_OPTIONS = [
  { value: "16", label: "16px" },
  { value: "24", label: "24px" },
  { value: "40", label: "40px" },
] as const;

const SPEED_OPTIONS = [
  { value: "auto", label: "Preset" },
  { value: "0.6", label: "Fast (0.6s)" },
  { value: "1.2", label: "Balanced (1.2s)" },
  { value: "2.2", label: "Slow (2.2s)" },
] as const;

const INTERVAL_OPTIONS = [
  { value: "800", label: "Fast (0.8s)" },
  { value: "1400", label: "Balanced (1.4s)" },
  { value: "2400", label: "Slow (2.4s)" },
] as const;

const ICON_OPTIONS = [
  { value: "auto", label: "Auto (role)" },
  { value: "activity", label: "Activity" },
  { value: "alert", label: "Alert" },
  { value: "alert-triangle", label: "Alert Triangle" },
  { value: "check", label: "Check" },
  { value: "compass", label: "Compass" },
  { value: "diamond", label: "Diamond" },
  { value: "flame", label: "Flame" },
  { value: "flower", label: "Flower" },
  { value: "hexagon", label: "Hexagon" },
  { value: "info", label: "Info" },
  { value: "layers", label: "Layers" },
  { value: "orbit", label: "Orbit" },
  { value: "radio", label: "Radio" },
  { value: "shield", label: "Shield" },
  { value: "sparkles", label: "Sparkles" },
  { value: "sun", label: "Sun" },
  { value: "trash", label: "Trash" },
  { value: "waves", label: "Waves" },
  { value: "zap", label: "Zap" },
] as const satisfies ReadonlyArray<{ value: IconChoice; label: string }>;

function PulseArcSpinnerWorkbench() {
  const [color, setColor] = useState<PulseArcRole>("primary");
  const [accentColor, setAccentColor] = useState<AccentOverride>("auto");
  const [mode, setMode] = useState<PulseArcMode>("overlay");
  const [iconChoice, setIconChoice] = useState<IconChoice>("auto");
  const [sizeChoice, setSizeChoice] = useState<"16" | "24" | "40">("24");
  const [speedChoice, setSpeedChoice] = useState<
    "auto" | "0.6" | "1.2" | "2.2"
  >("auto");
  const [intervalChoice, setIntervalChoice] = useState<"800" | "1400" | "2400">(
    "1400",
  );
  const [showSteps, setShowSteps] = useState(true);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<PulseArcRole>
              label="Color role"
              value={color}
              neutrals={["neutral"]}
              onValueChange={setColor}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectRoleSelect<AccentOverride>
              label="Accent ring"
              value={accentColor}
              neutrals={["auto", "current", "neutral", "muted"]}
              onValueChange={setAccentColor}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<PulseArcMode>
              label="Mode"
              value={mode}
              options={MODE_OPTIONS}
              onValueChange={setMode}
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
            {mode === "inline" ? (
              <BackgroundEffectTabs
                label="Size"
                value={sizeChoice}
                options={SIZE_OPTIONS}
                onValueChange={setSizeChoice}
              />
            ) : (
              <>
                <BackgroundEffectSelect<IconChoice>
                  label="Icon"
                  value={iconChoice}
                  options={ICON_OPTIONS}
                  onValueChange={setIconChoice}
                  triggerClassName="w-40"
                />
                <BackgroundEffectDivider />
                <BackgroundEffectTabs
                  label="Step interval"
                  value={intervalChoice}
                  options={INTERVAL_OPTIONS}
                  onValueChange={setIntervalChoice}
                />
                <BackgroundEffectDivider />
                <BackgroundEffectField label="Display">
                  <BackgroundEffectToggle
                    pressed={showSteps}
                    onPressedChange={setShowSteps}
                  >
                    Show steps
                  </BackgroundEffectToggle>
                </BackgroundEffectField>
              </>
            )}
          </div>
        </div>
      }
    >
      {mode === "inline" ? (
        <div className="border-line bg-card flex items-center gap-3 rounded-xl border px-5 py-3.5">
          <PulseArcSpinner
            key={`${color}-${speedChoice}`}
            color={color}
            accentColor={accentColor === "auto" ? undefined : accentColor}
            mode="inline"
            size={Number(sizeChoice)}
            speed={speedChoice === "auto" ? undefined : Number(speedChoice)}
          />
          <Typography as="span" variant="caption" weight="medium">
            Processing {color} check...
          </Typography>
        </div>
      ) : (
        <PulseArcSpinner
          key={`${color}-${accentColor}-${iconChoice}-${speedChoice}-${intervalChoice}`}
          color={color}
          accentColor={accentColor === "auto" ? undefined : accentColor}
          mode="overlay"
          icon={iconChoice === "auto" ? undefined : iconChoice}
          speed={speedChoice === "auto" ? undefined : Number(speedChoice)}
          stepInterval={Number(intervalChoice)}
          showSteps={showSteps}
        />
      )}
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "pulse-arc-spinner"),
  component: PulseArcSpinner,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Pulse Arc Spinner",
  render: () => <PulseArcSpinnerWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "Inline" }));
    await waitFor(async () => {
      await expect(
        canvas.getByText("Processing primary check..."),
      ).toBeVisible();
    });
  },
});
