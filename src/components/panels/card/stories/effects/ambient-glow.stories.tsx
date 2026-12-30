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
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";
import { useState } from "react";

import {
  AmbientGlowCard,
  type AmbientGlowIntensity,
  type AmbientGlowPreset,
  type AmbientGlowSize,
} from "../../effects/ambient-glow";
import type { CardEffectTone } from "../../effects/_shared/tone-utils";
import { CloudServiceCardBody } from "../_shared/cloud-service-card";
import { getCloudService } from "../_shared/cloud-services";

const PRESET_OPTIONS: ReadonlyArray<{
  value: AmbientGlowPreset;
  label: string;
}> = [
  { value: "top-right", label: "Top Right" },
  { value: "top-left", label: "Top Left" },
  { value: "bottom-right", label: "Bottom Right" },
  { value: "bottom-left", label: "Bottom Left" },
  { value: "top-center", label: "Top Center Cone" },
  { value: "diagonal", label: "Diagonal" },
  { value: "diagonal-reverse", label: "Diagonal Reverse" },
  { value: "podium", label: "Podium" },
];

const INTENSITY_OPTIONS = [
  { value: "whisper", label: "Whisper" },
  { value: "subtle", label: "Subtle" },
  { value: "soft", label: "Soft" },
  { value: "vivid", label: "Vivid" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: AmbientGlowIntensity;
}>;

const SIZE_OPTIONS = [
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: AmbientGlowSize;
}>;

function AmbientGlowWorkbench() {
  const [tone, setTone] = useState<CardEffectTone>("primary");
  const [preset, setPreset] = useState<AmbientGlowPreset>("diagonal");
  const [intensity, setIntensity] = useState<AmbientGlowIntensity>("soft");
  const [glowSize, setGlowSize] = useState<AmbientGlowSize>("md");
  const [hoverBoost, setHoverBoost] = useState(true);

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
              Glow preset
            </Typography>
            <Select
              value={preset}
              onValueChange={(next) => setPreset(next as AmbientGlowPreset)}
            >
              <SelectTrigger
                aria-label="Glow preset"
                size="sm"
                className="border-line bg-card text-card-foreground hover:border-control h-8 w-44 rounded-lg px-2.5"
              >
                <SelectValue placeholder="Glow preset" />
              </SelectTrigger>
              <SelectContent className="min-w-44">
                {PRESET_OPTIONS.map((item) => (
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
            label="Intensity"
            value={intensity}
            options={INTENSITY_OPTIONS}
            onValueChange={setIntensity}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Spread"
            value={glowSize}
            options={SIZE_OPTIONS}
            onValueChange={setGlowSize}
          />
          <BackgroundEffectDivider />
          <div className="flex shrink-0 flex-col gap-1">
            <Typography
              as="span"
              variant="fineprint"
              className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
            >
              Interaction
            </Typography>
            <div className="flex h-8 items-center">
              <Button
                type="button"
                size="xs"
                variant={hoverBoost ? "secondary" : "outline"}
                aria-pressed={hoverBoost}
                onClick={() => setHoverBoost((prev) => !prev)}
              >
                Hover boost
              </Button>
            </div>
          </div>
        </>
      }
    >
      <AmbientGlowCard
        tone={service.tone}
        glowPreset={preset}
        intensity={intensity}
        glowSize={glowSize}
        hoverBoost={hoverBoost}
        radius="xl"
        className="w-full max-w-md"
      >
        <CloudServiceCardBody service={service} />
      </AmbientGlowCard>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "card", "Effects", "ambient-glow"),
  component: AmbientGlowCard,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Ambient Glow",
  render: () => <AmbientGlowWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("prod-api-fleet-04")).toBeVisible();

    await userEvent.click(canvas.getByRole("tab", { name: "Vivid" }));
    await userEvent.click(canvas.getByRole("tab", { name: "LG" }));
    await userEvent.click(canvas.getByRole("button", { name: "Hover boost" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Hover boost" }),
      ).toHaveAttribute("aria-pressed", "false");
    });
  },
});
