import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { RotateCw, ShieldCheck } from "lucide-react";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";
import { useState } from "react";

import {
  type CloudServiceCardData,
  getCloudService,
} from "../_shared/cloud-services";
import type { CardEffectTone } from "../../effects/_shared/tone-utils";
import { CardFlip } from "../../widgets/card-flip";
import { CloudServiceCardBody } from "../_shared/cloud-service-card";

const AXIS_OPTIONS = [
  { value: "y", label: "Horizontal (Y)" },
  { value: "x", label: "Vertical (X)" },
] as const;

const SIDE_OPTIONS = [
  { value: "front", label: "Front" },
  { value: "back", label: "Back" },
] as const;

const SURFACE_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "inset", label: "Inset" },
  { value: "section", label: "Section" },
] as const;

const FACE_SURFACE_MAP = {
  default: "bg-card",
  inset: "bg-card-inset",
  section: "bg-section",
} as const;

function CloudServiceBackFace({
  service,
  onFlipBack,
}: {
  service: CloudServiceCardData;
  onFlipBack: () => void;
}) {
  return (
    <div className="flex size-full flex-col justify-between p-5">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-lg border",
                service.theme.iconBoxClass,
              )}
            >
              <ShieldCheck aria-hidden="true" className="size-4" />
            </div>
            <div className="flex min-w-0 flex-col gap-0.5">
              <Typography
                as="span"
                variant="fineprint"
                weight="semibold"
                className={cn(
                  "tracking-wider uppercase",
                  service.theme.accentTextClass,
                )}
              >
                Diagnostics
              </Typography>
              <Typography
                as="span"
                variant="caption"
                family="mono"
                weight="semibold"
                className="text-card-foreground truncate"
              >
                {service.title}
              </Typography>
            </div>
          </div>
          <Badge variant="tint" color={service.tone} size="sm">
            Verified
          </Badge>
        </div>

        <div className="border-line bg-card-inset divide-line flex flex-col divide-y rounded-lg border">
          {service.metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex items-center justify-between gap-3 px-3 py-2.5"
            >
              <Typography as="span" variant="fineprint" color="muted">
                {metric.label}
              </Typography>
              <Typography
                as="span"
                variant="caption"
                family="mono"
                weight="semibold"
                className={cn(
                  metric.highlight
                    ? service.theme.accentTextClass
                    : "text-card-foreground",
                )}
              >
                {metric.value}
              </Typography>
            </div>
          ))}
          <div className="flex items-center justify-between gap-3 px-3 py-2.5">
            <Typography as="span" variant="fineprint" color="muted">
              Region
            </Typography>
            <Typography
              as="span"
              variant="caption"
              family="mono"
              className="text-card-foreground"
            >
              {service.region}
            </Typography>
          </div>
        </div>
      </div>

      <div className="border-line flex items-center justify-between gap-2 border-t pt-4">
        <Typography as="span" variant="fineprint" color="muted">
          Drag or press Enter to flip
        </Typography>
        <Button
          type="button"
          variant="unstyled"
          size="sm"
          onClick={onFlipBack}
          className={cn(
            "cursor-pointer gap-1.5 rounded-md border px-3 transition-colors",
            service.theme.secondaryButtonClass,
          )}
        >
          <RotateCw aria-hidden="true" className="size-3.5" />
          Front view
        </Button>
      </div>
    </div>
  );
}

function CardFlipWorkbench() {
  const [tone, setTone] = useState<CardEffectTone>("primary");
  const [axis, setAxis] = useState<"y" | "x">("y");
  const [surface, setSurface] = useState<"default" | "inset" | "section">(
    "default",
  );
  const [flipped, setFlipped] = useState(false);

  const service = getCloudService(tone);
  const faceClassName = cn(
    "border-line rounded-2xl",
    FACE_SURFACE_MAP[surface],
  );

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
            label="Axis"
            value={axis}
            options={AXIS_OPTIONS}
            onValueChange={setAxis}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Side"
            value={flipped ? "back" : "front"}
            options={SIDE_OPTIONS}
            onValueChange={(next) => setFlipped(next === "back")}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Surface"
            value={surface}
            options={SURFACE_OPTIONS}
            onValueChange={setSurface}
          />
          <BackgroundEffectDivider />
          <div className="flex shrink-0 flex-col gap-1">
            <Typography
              as="span"
              variant="fineprint"
              className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
            >
              Action
            </Typography>
            <div className="flex h-8 items-center">
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={() => setFlipped((prev) => !prev)}
              >
                <RotateCw aria-hidden="true" className="size-3.5" />
                Flip card
              </Button>
            </div>
          </div>
        </>
      }
    >
      <div className="flex w-full max-w-md flex-col items-center gap-6">
        <CardFlip
          axis={axis}
          flipped={flipped}
          onFlippedChange={setFlipped}
          label={`${service.title} flip card`}
          className="h-88 w-full max-w-md"
          faceClassName={faceClassName}
          front={
            <div className="zen-card flex size-full flex-col">
              <CloudServiceCardBody
                service={service}
                onPrimaryAction={() => setFlipped(true)}
                onSecondaryAction={() => setFlipped(true)}
              />
            </div>
          }
          back={
            <CloudServiceBackFace
              service={service}
              onFlipBack={() => setFlipped(false)}
            />
          }
        />
        <Typography as="span" variant="fineprint" color="muted">
          Drag, flick, click, or press Enter/Space to turn the card
        </Typography>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "card", "Widgets", "card-flip"),
  component: CardFlip,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Card Flip",
  render: () => <CardFlipWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole("button", {
      name: "prod-api-fleet-04 flip card",
    });
    await expect(card).toHaveAttribute("data-flipped", "false");

    await userEvent.click(canvas.getByRole("tab", { name: "Back" }));
    await waitFor(async () => {
      await expect(card).toHaveAttribute("data-flipped", "true");
    });

    await userEvent.click(canvas.getByRole("tab", { name: "Vertical (X)" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("tab", { name: "Vertical (X)" }),
      ).toHaveAttribute("aria-selected", "true");
    });
  },
});
