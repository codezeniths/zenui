import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";
import { useState } from "react";

import { BorderBeamCard } from "../../effects/border-beam";
import type { CardEffectTone } from "../../effects/_shared/tone-utils";
import { CloudServiceCardBody } from "../_shared/cloud-service-card";
import { getCloudService } from "../_shared/cloud-services";

const DURATION_OPTIONS = [
  { value: "3", label: "Fast (3s)" },
  { value: "6", label: "Balanced (6s)" },
  { value: "10", label: "Slow (10s)" },
] as const;

const SIZE_OPTIONS = [
  { value: "80", label: "80px" },
  { value: "120", label: "120px" },
  { value: "180", label: "180px" },
] as const;

const WIDTH_OPTIONS = [
  { value: "1", label: "1px" },
  { value: "1.5", label: "1.5px" },
  { value: "2.5", label: "2.5px" },
] as const;

function BorderBeamWorkbench() {
  const [tone, setTone] = useState<CardEffectTone>("primary");
  const [durationChoice, setDurationChoice] = useState<"3" | "6" | "10">("6");
  const [sizeChoice, setSizeChoice] = useState<"80" | "120" | "180">("120");
  const [widthChoice, setWidthChoice] = useState<"1" | "1.5" | "2.5">("1.5");
  const [reverse, setReverse] = useState(false);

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
            value={durationChoice}
            options={DURATION_OPTIONS}
            onValueChange={setDurationChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Beam length"
            value={sizeChoice}
            options={SIZE_OPTIONS}
            onValueChange={setSizeChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Stroke"
            value={widthChoice}
            options={WIDTH_OPTIONS}
            onValueChange={setWidthChoice}
          />
          <BackgroundEffectDivider />
          <div className="flex shrink-0 flex-col gap-1">
            <Typography
              as="span"
              variant="fineprint"
              className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
            >
              Direction
            </Typography>
            <div className="flex h-8 items-center">
              <Button
                type="button"
                size="xs"
                variant={reverse ? "secondary" : "outline"}
                aria-pressed={reverse}
                onClick={() => setReverse((prev) => !prev)}
              >
                Reverse
              </Button>
            </div>
          </div>
        </>
      }
    >
      <BorderBeamCard
        tone={service.tone}
        duration={Number(durationChoice)}
        beamSize={Number(sizeChoice)}
        borderWidth={Number(widthChoice)}
        reverse={reverse}
        radius="xl"
        className="w-full max-w-md"
      >
        <CloudServiceCardBody service={service} />
      </BorderBeamCard>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "card", "Effects", "border-beam"),
  component: BorderBeamCard,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Border Beam",
  render: () => <BorderBeamWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("prod-api-fleet-04")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reverse" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Reverse" }),
      ).toHaveAttribute("aria-pressed", "true");
    });
  },
});
