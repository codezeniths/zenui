import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { ArrowUpRight } from "lucide-react";
import { AspectRatio } from "#components/layout/aspect-ratio";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";

import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";
import { useState } from "react";

import {
  CardBody,
  CardItem,
  PerspectiveCard,
  PerspectiveCardContent,
  PerspectiveCardDescription,
  PerspectiveCardFooter,
  PerspectiveCardHeader,
  PerspectiveCardTitle,
} from "../../effects/perspective-card";
import type { CardEffectTone } from "../../effects/_shared/tone-utils";
import { getCloudService } from "../_shared/cloud-services";

import { Grid } from "#components/layout/grid";

const DEPTH_OPTIONS = [
  { value: "subtle", label: "Subtle", zScale: 0.6 },
  { value: "balanced", label: "Balanced", zScale: 1 },
  { value: "deep", label: "Deep", zScale: 1.5 },
] as const;

type DepthPreset = (typeof DEPTH_OPTIONS)[number]["value"];

const VARIANT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "elevated", label: "Elevated" },
  { value: "section", label: "Section" },
] as const;

function PerspectiveCardWorkbench() {
  const [tone, setTone] = useState<CardEffectTone>("primary");
  const [depth, setDepth] = useState<DepthPreset>("balanced");
  const [surface, setSurface] = useState<"default" | "elevated" | "section">(
    "elevated",
  );

  const service = getCloudService(tone);
  const Icon = service.icon;
  const zScale =
    DEPTH_OPTIONS.find((item) => item.value === depth)?.zScale ?? 1;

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
            label="Z elevation"
            value={depth}
            options={DEPTH_OPTIONS}
            onValueChange={setDepth}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Surface"
            value={surface}
            options={VARIANT_OPTIONS}
            onValueChange={setSurface}
          />
        </>
      }
    >
      <PerspectiveCard
        className="w-full max-w-md"
        containerClassName="py-0 w-full max-w-md"
      >
        <CardBody variant={surface} radius="xl" className="w-full">
          <PerspectiveCardHeader translateZ={30 * zScale}>
            <div className="flex w-full items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <CardItem translateZ={55 * zScale}>
                  <div
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-lg border",
                      service.theme.iconBoxClass,
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </div>
                </CardItem>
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
                    {service.serviceKind}
                  </Typography>
                  <PerspectiveCardTitle
                    translateZ={50 * zScale}
                    className="truncate font-mono text-sm"
                  >
                    {service.title}
                  </PerspectiveCardTitle>
                </div>
              </div>
              <CardItem translateZ={45 * zScale}>
                <Badge variant="tint" color={service.tone} size="sm">
                  {service.statusLabel}
                </Badge>
              </CardItem>
            </div>
            <PerspectiveCardDescription
              translateZ={40 * zScale}
              className="pt-1.5"
            >
              {service.description}
            </PerspectiveCardDescription>
          </PerspectiveCardHeader>

          <PerspectiveCardContent
            translateZ={45 * zScale}
            className="flex flex-col gap-3"
          >
            <CardItem translateZ={70 * zScale} className="w-full">
              <AspectRatio
                ratio={2.2}
                role="img"
                aria-label="Cloud infrastructure fiber network rack"
                className="border-line bg-card-inset w-full overflow-hidden rounded-lg border bg-cover bg-center"
                style={{
                  backgroundImage:
                    'url("https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=800&auto=format&fit=crop")',
                }}
              />
            </CardItem>
            <Grid
              cols="none"
              gap="sm"
              className="border-line bg-card-inset grid-cols-3 rounded-lg border p-3"
            >
              {service.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex min-w-0 flex-col gap-0.5"
                >
                  <Typography
                    as="span"
                    variant="fineprint"
                    color="muted"
                    className="truncate"
                  >
                    {metric.label}
                  </Typography>
                  <Typography
                    as="span"
                    variant="caption"
                    family="mono"
                    weight="semibold"
                    className={cn(
                      "truncate",
                      metric.highlight
                        ? service.theme.accentTextClass
                        : "text-card-foreground",
                    )}
                  >
                    {metric.value}
                  </Typography>
                </div>
              ))}
            </Grid>
            <Typography
              as="span"
              variant="fineprint"
              family="mono"
              color="muted"
              className="px-0.5"
            >
              Region · {service.region}
            </Typography>
          </PerspectiveCardContent>

          <PerspectiveCardFooter translateZ={25 * zScale}>
            <CardItem translateZ={35 * zScale} asChild>
              <Button
                type="button"
                variant="unstyled"
                size="sm"
                className={cn(
                  "cursor-pointer rounded-md border px-3 transition-colors",
                  service.theme.secondaryButtonClass,
                )}
              >
                {service.secondaryAction}
              </Button>
            </CardItem>
            <CardItem translateZ={45 * zScale} asChild>
              <Button
                type="button"
                variant="unstyled"
                size="sm"
                className={cn(
                  "cursor-pointer gap-1.5 rounded-md border px-3 transition-colors",
                  service.theme.primaryButtonClass,
                )}
              >
                {service.primaryAction}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Button>
            </CardItem>
          </PerspectiveCardFooter>
        </CardBody>
      </PerspectiveCard>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "card", "Effects", "perspective-card"),
  component: PerspectiveCard,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Perspective Card",
  render: () => <PerspectiveCardWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("prod-api-fleet-04")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Deep" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Deep" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
