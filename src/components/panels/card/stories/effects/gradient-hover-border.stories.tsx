import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { expect, userEvent, waitFor, within } from "storybook/test";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { useState } from "react";

import {
  type GradientHoverBorderSpeed,
  GradientHoverCard,
} from "../../effects/gradient-hover-border";
import type { CardEffectTone } from "../../effects/_shared/tone-utils";
import { CloudServiceCardBody } from "../_shared/cloud-service-card";
import { getCloudService } from "../_shared/cloud-services";

const SPEED_OPTIONS = [
  { value: "slow", label: "Slow" },
  { value: "balanced", label: "Balanced" },
  { value: "fast", label: "Fast" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: GradientHoverBorderSpeed;
}>;

const SIZE_OPTIONS = [
  { value: "120", label: "120px" },
  { value: "180", label: "180px" },
  { value: "260", label: "260px" },
] as const;

const OPACITY_OPTIONS = [
  { value: "0.4", label: "Subtle" },
  { value: "0.65", label: "Balanced" },
  { value: "0.9", label: "Vivid" },
] as const;

const WIDTH_OPTIONS = [
  { value: "1", label: "1px" },
  { value: "1.5", label: "1.5px" },
  { value: "2.5", label: "2.5px" },
] as const;

function GradientHoverBorderWorkbench() {
  const [tone, setTone] = useState<CardEffectTone>("primary");
  const [speed, setSpeed] = useState<GradientHoverBorderSpeed>("balanced");
  const [sizeChoice, setSizeChoice] = useState<"120" | "180" | "260">("180");
  const [opacityChoice, setOpacityChoice] = useState<"0.4" | "0.65" | "0.9">(
    "0.65",
  );
  const [widthChoice, setWidthChoice] = useState<"1" | "1.5" | "2.5">("1.5");

  const service = getCloudService(tone);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-14"
      controls={
        <>
          <BackgroundEffectRoleSelect<CardEffectTone>
            label="Color role"
            value={tone}
            onValueChange={setTone}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Speed"
            value={speed}
            options={SPEED_OPTIONS}
            onValueChange={setSpeed}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Spotlight size"
            value={sizeChoice}
            options={SIZE_OPTIONS}
            onValueChange={setSizeChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Intensity"
            value={opacityChoice}
            options={OPACITY_OPTIONS}
            onValueChange={setOpacityChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Stroke"
            value={widthChoice}
            options={WIDTH_OPTIONS}
            onValueChange={setWidthChoice}
          />
        </>
      }
    >
      <GradientHoverCard
        tone={service.tone}
        speed={speed}
        gradientSize={Number(sizeChoice)}
        gradientOpacity={Number(opacityChoice)}
        borderWidth={Number(widthChoice)}
        radius="xl"
        className="w-full max-w-md"
      >
        <CloudServiceCardBody service={service} />
      </GradientHoverCard>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "card", "Effects", "gradient-hover-border"),
  component: GradientHoverCard,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Gradient Hover Border",
  render: () => <GradientHoverBorderWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("prod-api-fleet-04")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Slow" }));
    await userEvent.click(canvas.getByRole("tab", { name: "Vivid" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Vivid" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
