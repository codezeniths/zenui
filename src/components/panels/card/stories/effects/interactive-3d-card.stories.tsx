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
import { Interactive3DCard } from "../../effects/interactive-3d-card";

const TILT_OPTIONS = [
  { value: "8", label: "Subtle (8°)" },
  { value: "15", label: "Balanced (15°)" },
  { value: "24", label: "Expressive (24°)" },
] as const;

const GLARE_OPTIONS = [
  { value: "0.1", label: "Soft" },
  { value: "0.2", label: "Balanced" },
  { value: "0.35", label: "Vivid" },
] as const;

function Interactive3DWorkbench() {
  const [tone, setTone] = useState<CardEffectTone>("primary");
  const [tiltChoice, setTiltChoice] = useState<"8" | "15" | "24">("15");
  const [glareChoice, setGlareChoice] = useState<"0.1" | "0.2" | "0.35">("0.2");

  const service = getCloudService(tone);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <>
          <BackgroundEffectRoleSelect<CardEffectTone>
            label="Color role"
            value={tone}
            onValueChange={setTone}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Tilt angle"
            value={tiltChoice}
            options={TILT_OPTIONS}
            onValueChange={setTiltChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Specular sheen"
            value={glareChoice}
            options={GLARE_OPTIONS}
            onValueChange={setGlareChoice}
          />
        </>
      }
    >
      <div className="w-full max-w-md">
        <Interactive3DCard
          tone={service.tone}
          rotateDepth={Number(tiltChoice)}
          glareOpacity={Number(glareChoice)}
          radius="xl"
          className="w-full"
        >
          <CloudServiceCardBody service={service} />
        </Interactive3DCard>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "card", "Effects", "interactive-3d-card"),
  component: Interactive3DCard,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Interactive 3D Card",
  render: () => <Interactive3DWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("prod-api-fleet-04")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Vivid" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Vivid" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
