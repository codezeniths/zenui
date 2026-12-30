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

import type { CardEffectTone } from "../../effects/_shared/tone-utils";
import { CloudServiceCardBody } from "../_shared/cloud-service-card";
import { getCloudService } from "../_shared/cloud-services";
import { MagicCard } from "../../effects/magic-card";

const MODE_OPTIONS = [
  { value: "gradient", label: "Torch Gradient" },
  { value: "orb", label: "Kinetic Orb" },
] as const;

const SIZE_OPTIONS = [
  { value: "200", label: "200px" },
  { value: "280", label: "280px" },
  { value: "360", label: "360px" },
] as const;

const INTENSITY_OPTIONS = [
  { value: "0.45", label: "Subtle" },
  { value: "0.7", label: "Balanced" },
  { value: "0.95", label: "Vivid" },
] as const;

function MagicCardWorkbench() {
  const [tone, setTone] = useState<CardEffectTone>("primary");
  const [mode, setMode] = useState<"gradient" | "orb">("gradient");
  const [sizeChoice, setSizeChoice] = useState<"200" | "280" | "360">("280");
  const [intensityChoice, setIntensityChoice] = useState<
    "0.45" | "0.7" | "0.95"
  >("0.7");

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
            label="Mode"
            value={mode}
            options={MODE_OPTIONS}
            onValueChange={setMode}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label={mode === "orb" ? "Orb size" : "Spotlight size"}
            value={sizeChoice}
            options={SIZE_OPTIONS}
            onValueChange={setSizeChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Intensity"
            value={intensityChoice}
            options={INTENSITY_OPTIONS}
            onValueChange={setIntensityChoice}
          />
        </>
      }
    >
      {mode === "orb" ? (
        <MagicCard
          tone={service.tone}
          mode="orb"
          glowSize={Number(sizeChoice)}
          glowOpacity={Number(intensityChoice)}
          radius="xl"
          className="w-full max-w-md"
        >
          <CloudServiceCardBody service={service} />
        </MagicCard>
      ) : (
        <MagicCard
          tone={service.tone}
          mode="gradient"
          gradientSize={Number(sizeChoice)}
          gradientOpacity={Number(intensityChoice)}
          radius="xl"
          className="w-full max-w-md"
        >
          <CloudServiceCardBody service={service} />
        </MagicCard>
      )}
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "card", "Effects", "magic-card"),
  component: MagicCard,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Magic Card",
  render: () => <MagicCardWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("prod-api-fleet-04")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Kinetic Orb" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("tab", { name: "Kinetic Orb" }),
      ).toHaveAttribute("aria-selected", "true");
    });
  },
});
