import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { expect, userEvent, waitFor, within } from "storybook/test";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "#components/controls/select";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";
import { useState } from "react";

import {
  GradientWashCard,
  type GradientWashDirection,
  type GradientWashIntensity,
  type GradientWashTrigger,
} from "../../effects/gradient-wash";
import type { CardEffectTone } from "../../effects/_shared/tone-utils";
import { CloudServiceCardBody } from "../_shared/cloud-service-card";
import { getCloudService } from "../_shared/cloud-services";

const DIRECTION_OPTIONS: ReadonlyArray<{
  value: GradientWashDirection;
  label: string;
}> = [
  { value: "right", label: "Left → Right" },
  { value: "left", label: "Right → Left" },
  { value: "bottom", label: "Top → Bottom" },
  { value: "top", label: "Bottom → Top" },
  { value: "bottom-right", label: "Top Left → Bottom Right" },
  { value: "bottom-left", label: "Top Right → Bottom Left" },
  { value: "top-right", label: "Bottom Left → Top Right" },
  { value: "top-left", label: "Bottom Right → Top Left" },
  { value: "radial-tr", label: "Radial Top Right" },
  { value: "radial-tl", label: "Radial Top Left" },
  { value: "radial-br", label: "Radial Bottom Right" },
  { value: "radial-center", label: "Radial Center" },
];

const TRIGGER_OPTIONS = [
  { value: "always", label: "Always" },
  { value: "hover-boost", label: "Hover Boost" },
  { value: "hover", label: "Hover" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: GradientWashTrigger;
}>;

const INTENSITY_OPTIONS = [
  { value: "whisper", label: "Whisper" },
  { value: "subtle", label: "Subtle" },
  { value: "soft", label: "Soft" },
  { value: "vivid", label: "Vivid" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: GradientWashIntensity;
}>;

function GradientWashWorkbench() {
  const [tone, setTone] = useState<CardEffectTone>("primary");
  const [direction, setDirection] = useState<GradientWashDirection>("right");
  const [trigger, setTrigger] = useState<GradientWashTrigger>("always");
  const [intensity, setIntensity] = useState<GradientWashIntensity>("soft");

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
          <div className="flex w-fit shrink-0 flex-col gap-1">
            <Typography
              as="span"
              variant="fineprint"
              className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
            >
              Direction
            </Typography>
            <Select
              value={direction}
              onValueChange={(next) =>
                setDirection(next as GradientWashDirection)
              }
            >
              <SelectTrigger
                aria-label="Direction"
                size="sm"
                className="border-line bg-card text-card-foreground hover:border-control h-8 w-52 rounded-lg px-2.5"
              >
                <SelectValue placeholder="Direction" />
              </SelectTrigger>
              <SelectContent className="min-w-52">
                {DIRECTION_OPTIONS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    <Typography as="span" variant="caption">
                      {item.label}
                    </Typography>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Trigger"
            value={trigger}
            options={TRIGGER_OPTIONS}
            onValueChange={setTrigger}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Intensity"
            value={intensity}
            options={INTENSITY_OPTIONS}
            onValueChange={setIntensity}
          />
        </>
      }
    >
      <GradientWashCard
        tone={service.tone}
        direction={direction}
        trigger={trigger}
        intensity={intensity}
        radius="xl"
        className="w-full max-w-md"
      >
        <CloudServiceCardBody service={service} />
      </GradientWashCard>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "card", "Effects", "gradient-wash"),
  component: GradientWashCard,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Gradient Wash",
  render: () => <GradientWashWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("prod-api-fleet-04")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Hover" }));
    await waitFor(async () => {
      await expect(
        canvasElement.querySelector('[data-effect="gradient-wash"]'),
      ).toHaveClass("cursor-pointer");
    });
  },
});
