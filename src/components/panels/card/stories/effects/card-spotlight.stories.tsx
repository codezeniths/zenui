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
  CardSpotlight,
  type CardSpotlightDensity,
  type CardSpotlightMaskVariant,
} from "../../effects/card-spotlight";
import type { CardEffectTone } from "../../effects/_shared/tone-utils";
import { CloudServiceCardBody } from "../_shared/cloud-service-card";
import { getCloudService } from "../_shared/cloud-services";

const MASK_OPTIONS: ReadonlyArray<{
  value: CardSpotlightMaskVariant;
  label: string;
}> = [
  { value: "radial", label: "Radial" },
  { value: "ellipse", label: "Ellipse" },
  { value: "conic", label: "Conic" },
  { value: "linear-beam", label: "Linear Beam" },
  { value: "dot-grid", label: "Dot Grid" },
  { value: "line-grid", label: "Line Grid" },
];

const DENSITY_OPTIONS = [
  { value: "sparse", label: "Sparse" },
  { value: "balanced", label: "Balanced" },
  { value: "dense", label: "Dense" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: CardSpotlightDensity;
}>;

const RADIUS_OPTIONS = [
  { value: "220", label: "220px" },
  { value: "320", label: "320px" },
  { value: "440", label: "440px" },
] as const;

const SPEED_OPTIONS = [
  { value: "1", label: "Slow" },
  { value: "2.5", label: "Balanced" },
  { value: "5.5", label: "Fast" },
] as const;

function CardSpotlightWorkbench() {
  const [tone, setTone] = useState<CardEffectTone>("primary");
  const [maskVariant, setMaskVariant] =
    useState<CardSpotlightMaskVariant>("radial");
  const [density, setDensity] = useState<CardSpotlightDensity>("balanced");
  const [radiusChoice, setRadiusChoice] = useState<"220" | "320" | "440">(
    "320",
  );
  const [speedChoice, setSpeedChoice] = useState<"1" | "2.5" | "5.5">("2.5");
  const [showSpotlightGlow, setShowSpotlightGlow] = useState(true);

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
              Mask variant
            </Typography>
            <Select
              value={maskVariant}
              onValueChange={(next) =>
                setMaskVariant(next as CardSpotlightMaskVariant)
              }
            >
              <SelectTrigger
                aria-label="Mask variant"
                size="sm"
                className="border-line bg-card text-card-foreground hover:border-control h-8 w-40 rounded-lg px-2.5"
              >
                <SelectValue placeholder="Mask variant" />
              </SelectTrigger>
              <SelectContent className="min-w-40">
                {MASK_OPTIONS.map((item) => (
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
            label="Density"
            value={density}
            options={DENSITY_OPTIONS}
            onValueChange={setDensity}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Radius"
            value={radiusChoice}
            options={RADIUS_OPTIONS}
            onValueChange={setRadiusChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Speed"
            value={speedChoice}
            options={SPEED_OPTIONS}
            onValueChange={setSpeedChoice}
          />
          <BackgroundEffectDivider />
          <div className="flex shrink-0 flex-col gap-1">
            <Typography
              as="span"
              variant="fineprint"
              className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
            >
              Spotlight
            </Typography>
            <div className="flex h-8 items-center">
              <Button
                type="button"
                size="xs"
                variant={showSpotlightGlow ? "secondary" : "outline"}
                aria-pressed={showSpotlightGlow}
                onClick={() => setShowSpotlightGlow((prev) => !prev)}
              >
                Hover halo
              </Button>
            </div>
          </div>
        </>
      }
    >
      <CardSpotlight
        tone={service.tone}
        maskVariant={maskVariant}
        density={density}
        radius={Number(radiusChoice)}
        animationSpeed={Number(speedChoice)}
        showSpotlightGlow={showSpotlightGlow}
        cardRadius="xl"
        className="w-full max-w-md"
      >
        <CloudServiceCardBody service={service} />
      </CardSpotlight>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "card", "Effects", "card-spotlight"),
  component: CardSpotlight,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Card Spotlight",
  render: () => <CardSpotlightWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvasElement.querySelector('[data-effect="card-spotlight"]');
    await expect(card).toHaveAttribute("data-mask-variant", "radial");

    await userEvent.click(canvas.getByRole("tab", { name: "Dense" }));
    await userEvent.click(canvas.getByRole("tab", { name: "Slow" }));
    await userEvent.click(canvas.getByRole("button", { name: "Hover halo" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Hover halo" }),
      ).toHaveAttribute("aria-pressed", "false");
    });
  },
});
