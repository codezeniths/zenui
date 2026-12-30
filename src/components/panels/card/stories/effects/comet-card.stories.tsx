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
import { CometCard } from "../../effects/comet-card";
import { getCloudService } from "../_shared/cloud-services";

const ROTATE_OPTIONS = [
  { value: "10", label: "Subtle (10°)" },
  { value: "17.5", label: "Balanced (17.5°)" },
  { value: "26", label: "Deep (26°)" },
] as const;

const SHADOW_OPTIONS = [
  { value: "none", label: "None" },
  { value: "subtle", label: "Subtle" },
  { value: "medium", label: "Medium" },
  { value: "deep", label: "Deep" },
] as const;

const GLARE_OPTIONS = [
  { value: "0.25", label: "Soft" },
  { value: "0.55", label: "Balanced" },
  { value: "0.9", label: "Bright" },
] as const;

function CometCardWorkbench() {
  const [tone, setTone] = useState<CardEffectTone>("primary");
  const [rotateChoice, setRotateChoice] = useState<"10" | "17.5" | "26">(
    "17.5",
  );
  const [shadowDepth, setShadowDepth] = useState<
    "none" | "subtle" | "medium" | "deep"
  >("deep");
  const [glareChoice, setGlareChoice] = useState<"0.25" | "0.55" | "0.9">(
    "0.55",
  );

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
            label="Tilt depth"
            value={rotateChoice}
            options={ROTATE_OPTIONS}
            onValueChange={setRotateChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Shadow"
            value={shadowDepth}
            options={SHADOW_OPTIONS}
            onValueChange={setShadowDepth}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Glare"
            value={glareChoice}
            options={GLARE_OPTIONS}
            onValueChange={setGlareChoice}
          />
        </>
      }
    >
      <div className="w-full max-w-md">
        <CometCard
          tone={service.tone}
          rotateDepth={Number(rotateChoice)}
          glareOpacity={Number(glareChoice)}
          shadowDepth={shadowDepth}
          radius="xl"
          className="w-full"
        >
          <CloudServiceCardBody service={service} />
        </CometCard>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "card", "Effects", "comet-card"),
  component: CometCard,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Comet Card",
  render: () => <CometCardWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("prod-api-fleet-04")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Medium" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Medium" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
