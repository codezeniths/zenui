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

import { BlurProgressCount } from "../../effects/blur-progress-count";
import { ProgressBar } from "../../progress-bar";
import type { ProgressLoaderTint } from "../../types";

const UNIT_OPTIONS = [
  { value: "%", label: "%" },
  { value: " MB", label: "MB" },
  { value: " ms", label: "ms" },
  { value: " req", label: "req" },
] as const;

const JUMP_OPTIONS = [
  { value: "0", label: "0" },
  { value: "24", label: "24" },
  { value: "62", label: "62" },
  { value: "88", label: "88" },
  { value: "100", label: "100" },
] as const;

function BlurProgressCountWorkbench() {
  const [tint, setTint] = useState<ProgressLoaderTint>("primary");
  const [unit, setUnit] = useState<string>("%");
  const [blur, setBlur] = useState(true);
  const [inheritColor, setInheritColor] = useState(false);
  const [showBar, setShowBar] = useState(true);
  const [value, setValue] = useState(58);
  const [isRunning, setIsRunning] = useState(false);
  const [rampStart, setRampStart] = useState(58);

  useEffect(() => {
    if (!isRunning) return;
    let raf = 0;
    const startTime = performance.now();
    const totalMs = Math.max(400, 3200 * ((100 - rampStart) / 100));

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

  const activeJump: string = JUMP_OPTIONS.some(
    (opt) => Number(opt.value) === value,
  )
    ? String(value)
    : "";

  const handleToggleRamp = () => {
    if (isRunning) {
      setIsRunning(false);
      return;
    }
    const nextStart = value >= 100 ? 0 : value;
    setValue(nextStart);
    setRampStart(nextStart);
    setIsRunning(true);
  };

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-14"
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
            <BackgroundEffectTabs
              label="Unit"
              value={unit}
              options={UNIT_OPTIONS}
              onValueChange={setUnit}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<string>
              label="Target"
              value={activeJump}
              options={JUMP_OPTIONS}
              onValueChange={(next) => {
                setIsRunning(false);
                setValue(Number(next));
              }}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectField label="Options">
              <BackgroundEffectToggle pressed={blur} onPressedChange={setBlur}>
                Motion blur
              </BackgroundEffectToggle>
              <BackgroundEffectToggle
                pressed={inheritColor}
                onPressedChange={setInheritColor}
              >
                Inherit color
              </BackgroundEffectToggle>
              <BackgroundEffectToggle
                pressed={showBar}
                onPressedChange={setShowBar}
              >
                Progress bar
              </BackgroundEffectToggle>
            </BackgroundEffectField>
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Playback">
              <Button
                type="button"
                size="xs"
                variant={isRunning ? "secondary" : "primary"}
                onClick={handleToggleRamp}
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
      <div className="flex w-full max-w-lg flex-col items-center gap-8">
        <div
          className={
            inheritColor
              ? "text-foreground-emphasis flex flex-col items-center gap-2"
              : "flex flex-col items-center gap-2"
          }
        >
          <BlurProgressCount
            value={value}
            unit={unit}
            blur={blur}
            tint={tint}
            inheritColor={inheritColor}
            className="text-6xl"
            unitClassName="text-2xl"
          />
          <Typography as="span" variant="fineprint" color="muted">
            Click target presets or Animate 100% to see velocity-coupled blur
          </Typography>
        </div>

        {showBar && (
          <div className="border-line bg-card w-full rounded-xl border p-5">
            <ProgressBar
              value={value}
              variant="linear"
              appearance="solid"
              tint={tint}
              showValue
              aria-label="Sync progress"
              renderValue={(val) => (
                <BlurProgressCount
                  value={val}
                  unit={unit}
                  blur={blur}
                  tint={tint}
                  inheritColor={inheritColor}
                  className="shrink-0 font-mono text-xs font-medium"
                  unitClassName="text-xs"
                />
              )}
            />
          </div>
        )}
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("feedback", "progress-loader", "Effects", "blur-progress-count"),
  component: BlurProgressCount,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Blur Progress Count",
  render: () => <BlurProgressCountWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "88" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "88" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
