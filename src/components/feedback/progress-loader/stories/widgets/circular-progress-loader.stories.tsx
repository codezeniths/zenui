import { expect, userEvent, waitFor, within } from "storybook/test";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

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
import { Typography } from "#components/primitives/typography";

import {
  CircularProgressLoader,
  type CircularProgressLoaderSize,
  type CircularProgressLoaderTint,
  type CircularProgressLoaderVariant,
} from "../../widgets/circular-progress-loader";

const VARIANT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "glass", label: "Glass" },
  { value: "glow", label: "Glow" },
] as const satisfies ReadonlyArray<{
  value: CircularProgressLoaderVariant;
  label: string;
}>;

const SIZE_OPTIONS = [
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
  { value: "xl", label: "XL" },
] as const satisfies ReadonlyArray<{
  value: CircularProgressLoaderSize;
  label: string;
}>;

const STROKE_OPTIONS = [
  { value: "auto", label: "Auto" },
  { value: "3", label: "3px" },
  { value: "5.5", label: "5.5px" },
  { value: "8", label: "8px" },
] as const;

const JUMP_OPTIONS = [
  { value: "0", label: "0%" },
  { value: "25", label: "25%" },
  { value: "58", label: "58%" },
  { value: "86", label: "86%" },
  { value: "100", label: "100%" },
] as const;

type JumpChoice = (typeof JUMP_OPTIONS)[number]["value"];

function CircularProgressLoaderWorkbench() {
  const [tint, setTint] = useState<CircularProgressLoaderTint>("primary");
  const [variant, setVariant] = useState<CircularProgressLoaderVariant>("glow");
  const [size, setSize] = useState<CircularProgressLoaderSize>("lg");
  const [strokeChoice, setStrokeChoice] = useState<"auto" | "3" | "5.5" | "8">(
    "auto",
  );
  const [showValue, setShowValue] = useState(true);
  const [showTipGlow, setShowTipGlow] = useState(true);
  const [indeterminate, setIndeterminate] = useState(false);
  const [value, setValue] = useState(58);
  const [isRunning, setIsRunning] = useState(false);
  const [rampStart, setRampStart] = useState(58);

  useEffect(() => {
    if (!isRunning || indeterminate) return;
    let raf = 0;
    const startTime = performance.now();
    const totalMs = Math.max(400, 3400 * ((100 - rampStart) / 100));

    const frame = (now: number) => {
      const t = Math.min(1, (now - startTime) / totalMs);
      const eased = -(Math.cos(Math.PI * t) - 1) / 2;
      setValue(Math.round(rampStart + (100 - rampStart) * eased));
      if (t < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        setIsRunning(false);
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [indeterminate, isRunning, rampStart]);

  const activeJump: JumpChoice = JUMP_OPTIONS.some(
    (opt) => Number(opt.value) === value,
  )
    ? (String(value) as JumpChoice)
    : "58";

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<CircularProgressLoaderTint>
              label="Color role"
              value={tint}
              neutrals={["default", "neutral"]}
              onValueChange={setTint}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<CircularProgressLoaderVariant>
              label="Variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={setVariant}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<CircularProgressLoaderSize>
              label="Size"
              value={size}
              options={SIZE_OPTIONS}
              onValueChange={setSize}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Stroke"
              value={strokeChoice}
              options={STROKE_OPTIONS}
              onValueChange={setStrokeChoice}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs<JumpChoice>
              label="Target"
              value={activeJump}
              options={JUMP_OPTIONS}
              onValueChange={(next) => {
                setIndeterminate(false);
                setIsRunning(false);
                setValue(Number(next));
              }}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Options">
              <BackgroundEffectToggle
                pressed={showValue}
                disabled={indeterminate}
                onPressedChange={setShowValue}
              >
                Show value
              </BackgroundEffectToggle>
              <BackgroundEffectToggle
                pressed={showTipGlow}
                disabled={indeterminate || value <= 0 || value >= 100}
                onPressedChange={setShowTipGlow}
              >
                Tip glow
              </BackgroundEffectToggle>
              <BackgroundEffectToggle
                pressed={indeterminate}
                onPressedChange={(next) => {
                  setIsRunning(false);
                  setIndeterminate(next);
                }}
              >
                Indeterminate
              </BackgroundEffectToggle>
            </BackgroundEffectField>
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Playback">
              <Button
                type="button"
                size="xs"
                variant={isRunning ? "secondary" : "primary"}
                disabled={indeterminate}
                onClick={() => {
                  if (isRunning) {
                    setIsRunning(false);
                    return;
                  }
                  const nextStart = value >= 100 ? 0 : value;
                  setValue(nextStart);
                  setRampStart(nextStart);
                  setIsRunning(true);
                }}
              >
                {isRunning ? (
                  <Pause aria-hidden="true" className="size-3.5" />
                ) : (
                  <Play aria-hidden="true" className="size-3.5" />
                )}
                <Typography as="span" color="inherit">
                  {isRunning ? "Pause" : "Animate 100%"}
                </Typography>
              </Button>
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={() => {
                  setIsRunning(false);
                  setIndeterminate(false);
                  setValue(0);
                }}
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                Reset
              </Button>
            </BackgroundEffectField>
          </div>
        </div>
      }
    >
      <CircularProgressLoader
        value={value}
        size={size}
        tint={tint}
        variant={variant}
        strokeWidth={strokeChoice === "auto" ? undefined : Number(strokeChoice)}
        showValue={showValue}
        showTipGlow={showTipGlow}
        indeterminate={indeterminate}
        label={value >= 100 && !indeterminate ? "Synced" : "Cluster sync"}
      />
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title(
    "feedback",
    "progress-loader",
    "Widgets",
    "circular-progress-loader",
  ),
  component: CircularProgressLoader,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Circular Progress Loader",
  render: () => <CircularProgressLoaderWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByRole("progressbar");
    await expect(bar).toHaveAttribute("aria-valuenow", "58");

    await userEvent.click(canvas.getByRole("tab", { name: "86%" }));
    await waitFor(async () => {
      await expect(bar).toHaveAttribute("aria-valuenow", "86");
    });

    await userEvent.click(canvas.getByRole("tab", { name: "Glass" }));
    await waitFor(async () => {
      await expect(bar).toHaveAttribute("data-variant", "glass");
    });
  },
});
