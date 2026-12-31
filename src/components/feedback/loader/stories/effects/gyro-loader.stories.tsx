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

import { GyroLoader } from "../../effects/gyro-loader";
import type { LoaderEffectColor } from "../../effects/_shared/loader-colors";
import type { LoaderSize } from "../../types";

const SIZE_OPTIONS = [
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
] as const satisfies ReadonlyArray<{ value: LoaderSize; label: string }>;

const SPEED_OPTIONS = [
  { value: "auto", label: "Differential" },
  { value: "0.8", label: "Fast (0.8s)" },
  { value: "1.8", label: "Balanced (1.8s)" },
  { value: "3.5", label: "Slow (3.5s)" },
] as const;

function GyroLoaderWorkbench() {
  const [color, setColor] = useState<LoaderEffectColor>("primary");
  const [size, setSize] = useState<LoaderSize>("md");
  const [speedChoice, setSpeedChoice] = useState<
    "auto" | "0.8" | "1.8" | "3.5"
  >("auto");
  const [showCopy, setShowCopy] = useState(true);

  const speed = speedChoice === "auto" ? undefined : Number(speedChoice);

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
          <BackgroundEffectTabs<LoaderSize>
            label="Size"
            value={size}
            options={SIZE_OPTIONS}
            onValueChange={setSize}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Speed"
            value={speedChoice}
            options={SPEED_OPTIONS}
            onValueChange={setSpeedChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Display">
            <BackgroundEffectToggle
              pressed={showCopy}
              onPressedChange={setShowCopy}
            >
              Status copy
            </BackgroundEffectToggle>
          </BackgroundEffectField>
        </>
      }
    >
      <GyroLoader
        key={speedChoice}
        color={color}
        size={size}
        speed={speed}
        title={showCopy ? "Provisioning cluster..." : ""}
        subtitle={
          showCopy ? "Initializing multi-AZ nodes and TLS certificates" : ""
        }
        label="Loading cluster"
      />
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("feedback", "loader", "Effects", "gyro-loader"),
  component: GyroLoader,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Gyro Loader",
  render: () => <GyroLoaderWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Provisioning cluster...")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "LG" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "LG" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
