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
  LiquidWaveProgressLoader,
  type LiquidWaveProgressLoaderShape,
  type LiquidWaveProgressLoaderVariant,
} from "../../widgets/liquid-wave-progress-loader";
import type { ProgressGaugeSize, ProgressLoaderTint } from "../../types";

const VARIANT_OPTIONS = [
  { value: "liquid-glass", label: "Liquid Glass" },
  { value: "default", label: "Default" },
] as const satisfies ReadonlyArray<{
  value: LiquidWaveProgressLoaderVariant;
  label: string;
}>;

const SHAPE_OPTIONS = [
  { value: "circle", label: "Circle" },
  { value: "rounded", label: "Rounded" },
] as const satisfies ReadonlyArray<{
  value: LiquidWaveProgressLoaderShape;
  label: string;
}>;

const SIZE_OPTIONS = [
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
  { value: "xl", label: "XL" },
] as const satisfies ReadonlyArray<{
  value: ProgressGaugeSize;
  label: string;
}>;

const JUMP_OPTIONS = [
  { value: "0", label: "0%" },
  { value: "30", label: "30%" },
  { value: "58", label: "58%" },
  { value: "88", label: "88%" },
  { value: "100", label: "100%" },
] as const;

type JumpChoice = (typeof JUMP_OPTIONS)[number]["value"];

function LiquidWaveProgressLoaderWorkbench() {
  const [tint, setTint] = useState<ProgressLoaderTint>("primary");
  const [variant, setVariant] =
    useState<LiquidWaveProgressLoaderVariant>("liquid-glass");
  const [shape, setShape] = useState<LiquidWaveProgressLoaderShape>("circle");
  const [size, setSize] = useState<ProgressGaugeSize>("lg");
  const [showValue, setShowValue] = useState(true);
  const [showBubbles, setShowBubbles] = useState(true);
  const [value, setValue] = useState(58);
  const [isRunning, setIsRunning] = useState(false);
  const [rampStart, setRampStart] = useState(58);

  useEffect(() => {
    if (!isRunning) return;
    let raf = 0;
    const startTime = performance.now();
    const totalMs = Math.max(400, 4200 * ((100 - rampStart) / 100));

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
  }, [isRunning, rampStart]);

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
            <BackgroundEffectRoleSelect<ProgressLoaderTint>
              label="Color role"
              value={tint}
              neutrals={["default", "neutral"]}
              onValueChange={setTint}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<LiquidWaveProgressLoaderVariant>
              label="Variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={setVariant}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<LiquidWaveProgressLoaderShape>
              label="Shape"
              value={shape}
              options={SHAPE_OPTIONS}
              onValueChange={setShape}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<ProgressGaugeSize>
              label="Size"
              value={size}
              options={SIZE_OPTIONS}
              onValueChange={setSize}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs<JumpChoice>
              label="Target"
              value={activeJump}
              options={JUMP_OPTIONS}
              onValueChange={(next) => {
                setIsRunning(false);
                setValue(Number(next));
              }}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Options">
              <BackgroundEffectToggle
                pressed={showValue}
                onPressedChange={setShowValue}
              >
                Show value
              </BackgroundEffectToggle>
              <BackgroundEffectToggle
                pressed={showBubbles}
                onPressedChange={setShowBubbles}
              >
                Bubbles
              </BackgroundEffectToggle>
            </BackgroundEffectField>
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Playback">
              <Button
                type="button"
                size="xs"
                variant={isRunning ? "secondary" : "primary"}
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
                  {isRunning ? "Pause" : "Fill 100%"}
                </Typography>
              </Button>
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={() => {
                  setIsRunning(false);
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
      <LiquidWaveProgressLoader
        value={value}
        size={size}
        tint={tint}
        variant={variant}
        shape={shape}
        showValue={showValue}
        showBubbles={showBubbles}
        label={value >= 100 ? "Complete" : "Snapshot upload"}
      />
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title(
    "feedback",
    "progress-loader",
    "Widgets",
    "liquid-wave-progress-loader",
  ),
  component: LiquidWaveProgressLoader,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Liquid Wave Progress Loader",
  render: () => <LiquidWaveProgressLoaderWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByRole("progressbar");
    await expect(bar).toHaveAttribute("aria-valuenow", "58");
    await userEvent.click(canvas.getByRole("tab", { name: "88%" }));
    await waitFor(async () => {
      await expect(bar).toHaveAttribute("aria-valuenow", "88");
    });
  },
});
