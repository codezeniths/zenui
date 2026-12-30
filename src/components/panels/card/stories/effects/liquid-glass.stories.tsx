import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { Move, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "#components/primitives/button";
import { motion } from "motion/react";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import type { CardEffectTone } from "../../effects/_shared/tone-utils";
import { CloudServiceCardBody } from "../_shared/cloud-service-card";
import { DotPattern } from "../../../../layout/background/effects/dot-pattern";
import { getCloudService } from "../_shared/cloud-services";
import { GridPattern } from "../../../../layout/background/effects/grid-pattern";
import { LiquidGlassCard } from "../../effects/liquid-glass";
import { StripedPattern } from "../../../../layout/background/effects/striped-pattern";

type BackdropChoice = "grid" | "dots" | "stripes" | "none";

const BACKDROP_OPTIONS = [
  { value: "grid", label: "Grid" },
  { value: "dots", label: "Dots" },
  { value: "stripes", label: "Stripes" },
  { value: "none", label: "None" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: BackdropChoice;
}>;

const FROST_OPTIONS = [
  { value: "0.06", label: "Clear" },
  { value: "0.18", label: "Light" },
  { value: "0.42", label: "Frosted" },
] as const;

const DISPERSION_OPTIONS = [
  { value: "0", label: "Off" },
  { value: "0.35", label: "Subtle" },
  { value: "0.85", label: "Prism" },
] as const;

function LiquidGlassWorkbench() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [tone, setTone] = useState<CardEffectTone>("primary");
  const [backdrop, setBackdrop] = useState<BackdropChoice>("stripes");
  const [frostChoice, setFrostChoice] = useState<"0.06" | "0.18" | "0.42">(
    "0.18",
  );
  const [dispersionChoice, setDispersionChoice] = useState<
    "0" | "0.35" | "0.85"
  >("0.35");
  const [tilt, setTilt] = useState(true);
  const [dragKey, setDragKey] = useState(0);

  const service = getCloudService(tone);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-0"
      controls={
        <>
          <BackgroundEffectRoleSelect<CardEffectTone>
            label="Color role"
            value={tone}
            onValueChange={setTone}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Background"
            value={backdrop}
            options={BACKDROP_OPTIONS}
            onValueChange={setBackdrop}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Frost"
            value={frostChoice}
            options={FROST_OPTIONS}
            onValueChange={setFrostChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Dispersion"
            value={dispersionChoice}
            options={DISPERSION_OPTIONS}
            onValueChange={setDispersionChoice}
          />
          <BackgroundEffectDivider />
          <div className="flex shrink-0 flex-col gap-1">
            <Typography
              as="span"
              variant="fineprint"
              className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
            >
              Physics
            </Typography>
            <div className="flex h-8 items-center gap-1.5">
              <Button
                type="button"
                size="xs"
                variant={tilt ? "secondary" : "outline"}
                aria-pressed={tilt}
                onClick={() => setTilt((prev) => !prev)}
              >
                Tilt
              </Button>
              <Button
                type="button"
                size="xs"
                variant="outline"
                aria-label="Reset card position"
                onClick={() => setDragKey((prev) => prev + 1)}
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                Center
              </Button>
            </div>
          </div>
        </>
      }
    >
      <div
        ref={viewportRef}
        className="bg-background relative flex min-h-128 w-full flex-1 items-center justify-center overflow-hidden p-8 sm:p-14"
      >
        {backdrop === "stripes" && (
          <StripedPattern
            variant={service.tone}
            width={20}
            height={20}
            fade="edges"
          />
        )}
        {backdrop === "dots" && (
          <DotPattern
            variant={service.tone}
            width={22}
            height={22}
            cr={1.5}
            fade="radial"
          />
        )}
        {backdrop === "grid" && (
          <GridPattern
            variant={service.tone}
            width={36}
            height={36}
            fade="radial"
          />
        )}

        <motion.div
          key={dragKey}
          drag
          dragMomentum={false}
          dragElastic={0.08}
          dragConstraints={viewportRef}
          className="z-raised w-full max-w-md cursor-grab active:cursor-grabbing"
        >
          <LiquidGlassCard
            tone={service.tone}
            frost={Number(frostChoice)}
            dispersion={Number(dispersionChoice)}
            tilt={tilt}
            cornerRadius={20}
            className="w-full"
          >
            <CloudServiceCardBody service={service} />
          </LiquidGlassCard>
        </motion.div>

        <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
          <Move
            aria-hidden="true"
            className="text-foreground-subtle size-3.5"
          />
          <Typography as="span" variant="fineprint" color="muted">
            Drag the card across the background to inspect refraction
          </Typography>
        </div>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "card", "Effects", "liquid-glass"),
  component: LiquidGlassCard,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Liquid Glass",
  render: () => <LiquidGlassWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("prod-api-fleet-04")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Dots" }));
    await userEvent.click(canvas.getByRole("tab", { name: "Prism" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Prism" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
