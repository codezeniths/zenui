import { expect, userEvent, waitFor, within } from "storybook/test";
import { RotateCcw } from "lucide-react";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectRoleSelect,
  BackgroundEffectSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import {
  MotionLoader,
  type MotionLoaderVariant,
} from "../../effects/motion-loader";
import type { SpinnerEffectColor } from "../../effects/_shared/spinner-colors";

const VARIANT_OPTIONS = [
  { value: "spinner", label: "Spinner" },
  { value: "dots", label: "Dots" },
  { value: "bars", label: "Bars" },
  { value: "dot-matrix", label: "Dot Matrix" },
  { value: "dither", label: "Dither" },
  { value: "ascii", label: "ASCII" },
  { value: "ascii-line", label: "ASCII Line" },
  { value: "ascii-braille", label: "ASCII Braille" },
  { value: "ascii-blocks", label: "ASCII Blocks" },
  { value: "ascii-bounce", label: "ASCII Bounce" },
  { value: "morph", label: "Morph" },
  { value: "comet", label: "Comet" },
  { value: "scramble", label: "Scramble" },
  { value: "metaballs", label: "Metaballs" },
  { value: "newton", label: "Newton" },
  { value: "helix", label: "Helix" },
  { value: "percent", label: "Percent" },
] as const satisfies ReadonlyArray<{
  value: MotionLoaderVariant;
  label: string;
}>;

const SIZE_OPTIONS = [
  { value: "24", label: "24px" },
  { value: "36", label: "36px" },
  { value: "56", label: "56px" },
  { value: "72", label: "72px" },
] as const;

const SPEED_OPTIONS = [
  { value: "0.5", label: "Fast (0.5s)" },
  { value: "1", label: "Balanced (1s)" },
  { value: "2", label: "Slow (2s)" },
] as const;

const SCRAMBLE_PRESETS = [
  { value: "LOADING", label: "LOADING" },
  { value: "SYNCING", label: "SYNCING" },
  { value: "DEPLOY", label: "DEPLOY" },
] as const;

const NEUTRALS = ["current", "neutral", "muted"] as const;

function MotionLoaderWorkbench() {
  const [variant, setVariant] = useState<MotionLoaderVariant>("helix");
  const [color, setColor] = useState<SpinnerEffectColor>("primary");
  const [sizeChoice, setSizeChoice] = useState<"24" | "36" | "56" | "72">("36");
  const [speedChoice, setSpeedChoice] = useState<"0.5" | "1" | "2">("1");
  const [scrambleText, setScrambleText] = useState<
    "LOADING" | "SYNCING" | "DEPLOY"
  >("LOADING");
  const [round, setRound] = useState(0);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <>
          <BackgroundEffectSelect<MotionLoaderVariant>
            label="Mode"
            value={variant}
            options={VARIANT_OPTIONS}
            onValueChange={setVariant}
            triggerClassName="w-40"
          />
          <BackgroundEffectDivider />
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
            label="Speed"
            value={speedChoice}
            options={SPEED_OPTIONS}
            onValueChange={setSpeedChoice}
          />
          {variant === "scramble" && (
            <>
              <BackgroundEffectDivider />
              <BackgroundEffectTabs
                label="Word"
                value={scrambleText}
                options={SCRAMBLE_PRESETS}
                onValueChange={setScrambleText}
              />
            </>
          )}
          {(variant === "scramble" || variant === "percent") && (
            <>
              <BackgroundEffectDivider />
              <BackgroundEffectField label="Playback">
                <Button
                  type="button"
                  size="xs"
                  variant="outline"
                  onClick={() => setRound((prev) => prev + 1)}
                >
                  <RotateCcw aria-hidden="true" className="size-3.5" />
                  Replay
                </Button>
              </BackgroundEffectField>
            </>
          )}
        </>
      }
    >
      <MotionLoader
        key={`${variant}-${speedChoice}-${scrambleText}-${sizeChoice}-${round}`}
        variant={variant}
        color={color}
        size={Number(sizeChoice)}
        speed={Number(speedChoice)}
        scrambleText={scrambleText}
        label={`Loading (${variant})`}
      />
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "motion-loader"),
  component: MotionLoader,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Motion Loader",
  render: () => <MotionLoaderWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("status")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "56px" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "56px" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
