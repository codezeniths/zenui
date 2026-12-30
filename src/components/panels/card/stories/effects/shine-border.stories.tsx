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

import type { CardEffectTone } from "../../effects/_shared/tone-utils";
import { CloudServiceCardBody } from "../_shared/cloud-service-card";
import { getCloudService } from "../_shared/cloud-services";
import { ShineBorderCard } from "../../effects/shine-border";

type ShinePaletteKey =
  | "role"
  | "twilight"
  | "horizon"
  | "breeze"
  | "vernal"
  | "orchard"
  | "ember"
  | "prism"
  | "spectrum";

const SHINE_PALETTE_OPTIONS: ReadonlyArray<{
  value: ShinePaletteKey;
  label: string;
  stops?: readonly CardEffectTone[];
}> = [
  { value: "role", label: "Color Role (Single)" },
  {
    value: "twilight",
    label: "Twilight",
    stops: ["primary", "violet", "info"],
  },
  {
    value: "horizon",
    label: "Horizon",
    stops: ["primary", "info", "cyan"],
  },
  {
    value: "breeze",
    label: "Breeze",
    stops: ["info", "cyan", "teal"],
  },
  {
    value: "vernal",
    label: "Vernal",
    stops: ["emerald", "teal", "cyan"],
  },
  {
    value: "orchard",
    label: "Orchard",
    stops: ["gold", "olive", "emerald"],
  },
  {
    value: "ember",
    label: "Ember",
    stops: ["amber", "orange", "rose"],
  },
  {
    value: "prism",
    label: "Prism",
    stops: ["indigo", "violet", "fuchsia"],
  },
  {
    value: "spectrum",
    label: "Spectrum",
    stops: ["info", "violet", "fuchsia", "rose"],
  },
];

const DURATION_OPTIONS = [
  { value: "4", label: "Fast (4s)" },
  { value: "9", label: "Balanced (9s)" },
  { value: "16", label: "Slow (16s)" },
] as const;

const WIDTH_OPTIONS = [
  { value: "1", label: "1px" },
  { value: "1.5", label: "1.5px" },
  { value: "2.5", label: "2.5px" },
] as const;

function ShineBorderWorkbench() {
  const [tone, setTone] = useState<CardEffectTone>("primary");
  const [paletteKey, setPaletteKey] = useState<ShinePaletteKey>("twilight");
  const [durationChoice, setDurationChoice] = useState<"4" | "9" | "16">("9");
  const [widthChoice, setWidthChoice] = useState<"1" | "1.5" | "2.5">("1.5");

  const service = getCloudService(tone);
  const selectedPalette = SHINE_PALETTE_OPTIONS.find(
    (item) => item.value === paletteKey,
  );
  const resolvedShineColors: CardEffectTone[] = selectedPalette?.stops
    ? [...selectedPalette.stops]
    : [service.tone];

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
              Gradient palette
            </Typography>
            <Select
              value={paletteKey}
              onValueChange={(next) => setPaletteKey(next as ShinePaletteKey)}
            >
              <SelectTrigger
                aria-label="Gradient palette"
                size="sm"
                className="border-line bg-card text-card-foreground hover:border-control h-8 w-48 rounded-lg px-2.5"
              >
                <SelectValue placeholder="Gradient palette" />
              </SelectTrigger>
              <SelectContent className="min-w-48">
                {SHINE_PALETTE_OPTIONS.map((item) => (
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
            label="Speed"
            value={durationChoice}
            options={DURATION_OPTIONS}
            onValueChange={setDurationChoice}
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
      <ShineBorderCard
        tone={service.tone}
        shineColor={resolvedShineColors}
        duration={Number(durationChoice)}
        borderWidth={Number(widthChoice)}
        radius="xl"
        className="w-full max-w-md"
      >
        <CloudServiceCardBody service={service} />
      </ShineBorderCard>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "card", "Effects", "shine-border"),
  component: ShineBorderCard,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Shine Border",
  render: () => <ShineBorderWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("prod-api-fleet-04")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Fast (4s)" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("tab", { name: "Fast (4s)" }),
      ).toHaveAttribute("aria-selected", "true");
    });
  },
});
