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
import { GridPattern } from "../../../../layout/background/effects/grid-pattern";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import {
  type TileShiftFinish,
  TileShiftLoader,
} from "../../effects/tile-shift-loader";
import type { LoaderEffectColor } from "../../effects/_shared/loader-colors";
import type { LoaderSize } from "../../types";

type SizeChoice = LoaderSize | "1.6";

const FINISH_OPTIONS = [
  { value: "matte", label: "Matte" },
  { value: "frosted", label: "Frosted" },
  { value: "glow", label: "Glow" },
] as const satisfies ReadonlyArray<{ value: TileShiftFinish; label: string }>;

const SIZE_OPTIONS = [
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
  { value: "1.6", label: "1.6×" },
] as const satisfies ReadonlyArray<{ value: SizeChoice; label: string }>;

const DURATION_OPTIONS = [
  { value: "1.2", label: "Brisk (1.2s)" },
  { value: "2.4", label: "Balanced (2.4s)" },
  { value: "3.8", label: "Calm (3.8s)" },
] as const;

function TileShiftLoaderWorkbench() {
  const [color, setColor] = useState<LoaderEffectColor>("primary");
  const [finish, setFinish] = useState<TileShiftFinish>("matte");
  const [sizeChoice, setSizeChoice] = useState<SizeChoice>("lg");
  const [durationChoice, setDurationChoice] = useState<"1.2" | "2.4" | "3.8">(
    "2.4",
  );
  const [showGrid, setShowGrid] = useState(false);

  const size = sizeChoice === "1.6" ? 1.6 : sizeChoice;

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <>
          <BackgroundEffectRoleSelect<LoaderEffectColor>
            label="Color role"
            value={color}
            neutrals={["neutral"]}
            onValueChange={setColor}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<TileShiftFinish>
            label="Finish"
            value={finish}
            options={FINISH_OPTIONS}
            onValueChange={setFinish}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<SizeChoice>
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
          <BackgroundEffectField label="Backdrop">
            <BackgroundEffectToggle
              pressed={showGrid}
              onPressedChange={setShowGrid}
            >
              Grid
            </BackgroundEffectToggle>
          </BackgroundEffectField>
        </>
      }
    >
      {showGrid && (
        <GridPattern
          variant={color === "neutral" ? "subtle" : color}
          width={28}
          height={28}
          fade="radial"
        />
      )}
      <div className="z-raised relative">
        <TileShiftLoader
          key={durationChoice}
          color={color}
          finish={finish}
          size={size}
          duration={Number(durationChoice)}
          label="Rebalancing pipeline tiles"
        />
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("feedback", "loader", "Effects", "tile-shift-loader"),
  component: TileShiftLoader,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Tile Shift Loader",
  render: () => <TileShiftLoaderWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "Frosted" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("tab", { name: "Frosted" }),
      ).toHaveAttribute("aria-selected", "true");
    });
    await userEvent.click(canvas.getByRole("button", { name: "Grid" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Grid" }),
      ).toHaveAttribute("aria-pressed", "true");
    });
  },
});
