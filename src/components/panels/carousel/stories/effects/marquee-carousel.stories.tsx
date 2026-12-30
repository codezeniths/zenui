import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { CarouselContent, CarouselItem } from "../../index";
import { cn, type ColorRole } from "#lib/cn";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { Card } from "#components/panels/card";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { BrandLogoMark, CLOUD_BRAND_LOGOS } from "../_shared/brand-logos";
import { CAROUSEL_ROLE_THEMES } from "../_shared/cloud-slides";
import { MarqueeCarousel } from "../../effects/marquee-carousel";

const DIRECTION_OPTIONS = [
  { value: "forward", label: "Forward" },
  { value: "backward", label: "Backward" },
] as const;

const SPEED_OPTIONS = [
  { value: "0.8", label: "Slow" },
  { value: "1.6", label: "Balanced" },
  { value: "3", label: "Fast" },
  { value: "4.5", label: "Rapid" },
] as const;

const HOVER_OPTIONS = [
  { value: "off", label: "Off" },
  { value: "600", label: "Quick" },
  { value: "2500", label: "Smooth" },
  { value: "6000", label: "Coast" },
] as const;

const ORIENTATION_OPTIONS = [
  { value: "horizontal", label: "Horizontal" },
  { value: "vertical", label: "Vertical" },
] as const;

function MarqueeWorkbench() {
  const [tone, setTone] = useState<ColorRole>("primary");
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [speed, setSpeed] = useState<"0.8" | "1.6" | "3" | "4.5">("1.6");
  const [hoverMode, setHoverMode] = useState<"off" | "600" | "2500" | "6000">(
    "2500",
  );
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">(
    "horizontal",
  );
  const [showMeta, setShowMeta] = useState(true);

  const theme = CAROUSEL_ROLE_THEMES[tone];
  const stopOnHover = hoverMode !== "off";
  const hoverStopDuration = stopOnHover ? Number(hoverMode) : 0;
  const marqueeKey = orientation;

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="overflow-x-hidden overflow-y-visible px-4 py-10 sm:px-10 sm:py-14"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<ColorRole>
              label="Color role"
              value={tone}
              onValueChange={setTone}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Direction"
              value={direction}
              options={DIRECTION_OPTIONS}
              onValueChange={setDirection}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Speed"
              value={speed}
              options={SPEED_OPTIONS}
              onValueChange={setSpeed}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Hover deceleration"
              value={hoverMode}
              options={HOVER_OPTIONS}
              onValueChange={setHoverMode}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs
              label="Orientation"
              value={orientation}
              options={ORIENTATION_OPTIONS}
              onValueChange={setOrientation}
            />
            <BackgroundEffectDivider />
            <div className="flex shrink-0 flex-col gap-1">
              <Typography
                as="span"
                variant="fineprint"
                className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
              >
                Display
              </Typography>
              <div className="flex h-8 items-center">
                <Button
                  type="button"
                  size="xs"
                  variant={showMeta ? "secondary" : "outline"}
                  aria-pressed={showMeta}
                  onClick={() => setShowMeta((prev) => !prev)}
                >
                  Tags & roles
                </Button>
              </div>
            </div>
          </div>
        </div>
      }
    >
      <div
        className={cn(
          "mx-auto flex w-full flex-col items-center gap-4",
          orientation === "vertical" ? "max-w-sm" : "max-w-6xl",
        )}
      >
        <MarqueeCarousel
          key={marqueeKey}
          direction={direction}
          speed={Number(speed)}
          stopOnHover={stopOnHover}
          hoverStopDuration={hoverStopDuration}
          hoverResumeDuration={900}
          startDelay={200}
          orientation={orientation}
          aria-label="Cloud ecosystem brand logo marquee"
          className={orientation === "vertical" ? "h-96" : "w-full"}
        >
          <CarouselContent className={orientation === "vertical" ? "h-96" : ""}>
            {CLOUD_BRAND_LOGOS.map((brand) => (
              <CarouselItem
                key={brand.id}
                className={cn(
                  "shrink-0",
                  orientation === "vertical" ? "basis-1/4" : "basis-auto pr-1",
                )}
              >
                <Card
                  radius="lg"
                  className={cn(
                    "border-line bg-card hover:border-control flex flex-row items-center gap-3.5 border px-5 py-4 transition-colors",
                    orientation === "vertical" ? "w-full" : "w-64",
                  )}
                >
                  <div
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-lg border",
                      theme.iconBoxClass,
                    )}
                  >
                    <BrandLogoMark path={brand.path} className="size-5" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <Typography
                        as="span"
                        variant="caption"
                        weight="semibold"
                        className="text-card-foreground truncate"
                      >
                        {brand.name}
                      </Typography>
                      {showMeta && (
                        <Badge variant="tint" color={tone} size="xs">
                          {brand.tag}
                        </Badge>
                      )}
                    </div>
                    {showMeta && (
                      <Typography
                        as="span"
                        variant="fineprint"
                        color="muted"
                        className="truncate"
                      >
                        {brand.category}
                      </Typography>
                    )}
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </MarqueeCarousel>

        <Typography as="span" variant="fineprint" color="muted">
          Logos from Simple Icons (CC0) · Drag freely or hover to feel momentum
          braking
        </Typography>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Effects", "marquee-carousel"),
  component: MarqueeCarousel,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Marquee Carousel",
  render: () => <MarqueeWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("region", {
        name: "Cloud ecosystem brand logo marquee",
      }),
    ).toBeVisible();
    await expect(canvas.getByText("PostgreSQL")).toBeVisible();

    await userEvent.click(canvas.getByRole("tab", { name: "Backward" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("tab", { name: "Backward" }),
      ).toHaveAttribute("aria-selected", "true");
    });
  },
});
