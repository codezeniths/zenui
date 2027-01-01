import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import type { EmblaCarouselType } from "embla-carousel";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "#components/panels/card";

import {
  CarouselAutoplayToggle,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../index";
import { cn, type ColorRole } from "#lib/cn";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { AspectRatio } from "#components/layout/aspect-ratio";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  CAROUSEL_ROLE_THEMES,
  CLOUD_CAROUSEL_SLIDES,
} from "../_shared/cloud-slides";
import { Interactive3DCarousel } from "../../effects/interactive-3d-carousel";

import { Grid } from "#components/layout/grid";

const DEPTH_OPTIONS = [
  { value: "120", label: "120px" },
  { value: "250", label: "250px" },
  { value: "360", label: "360px" },
] as const;

const ROTATION_OPTIONS = [
  { value: "0", label: "0°" },
  { value: "14", label: "14°" },
  { value: "26", label: "26°" },
] as const;

const PEEK_OPTIONS = [
  { value: "35", label: "35%" },
  { value: "55", label: "55%" },
  { value: "75", label: "75%" },
] as const;

const SCALE_OPTIONS = [
  { value: "0.72", label: "0.72" },
  { value: "0.86", label: "0.86" },
  { value: "0.96", label: "0.96" },
] as const;

const OPACITY_OPTIONS = [
  { value: "0.3", label: "0.3" },
  { value: "0.5", label: "0.5" },
  { value: "0.75", label: "0.75" },
  { value: "1", label: "1.0" },
] as const;

type ArrowsMode = "outside" | "inside" | "inline" | "off";

const ARROWS_OPTIONS = [
  { value: "outside", label: "Outside" },
  { value: "inside", label: "Inside" },
  { value: "inline", label: "Inline" },
  { value: "off", label: "Off" },
] as const satisfies ReadonlyArray<{ value: ArrowsMode; label: string }>;

const DOTS_OPTIONS = [
  { value: "bullets", label: "Bullets" },
  { value: "bars", label: "Bars" },
  { value: "fraction", label: "Fraction" },
] as const;

function Interactive3DWorkbench() {
  const [tone, setTone] = useState<ColorRole>("primary");
  const [depth, setDepth] = useState<"120" | "250" | "360">("250");
  const [maxRotation, setMaxRotation] = useState<"0" | "14" | "26">("14");
  const [peekPercent, setPeekPercent] = useState<"35" | "55" | "75">("55");
  const [scale, setScale] = useState<"0.72" | "0.86" | "0.96">("0.86");
  const [sideOpacity, setSideOpacity] = useState<"0.3" | "0.5" | "0.75" | "1">(
    "0.5",
  );
  const [arrows, setArrows] = useState<ArrowsMode>("outside");
  const [dotsVariant, setDotsVariant] = useState<
    "bullets" | "bars" | "fraction"
  >("bullets");
  const [loop, setLoop] = useState(true);
  const [autoplay, setAutoplay] = useState(false);
  const [api, setApi] = useState<EmblaCarouselType | undefined>(undefined);
  const advanceOnAutoplayRef = useRef(false);

  useEffect(() => {
    if (!api || !advanceOnAutoplayRef.current) return;
    const rafId = requestAnimationFrame(() => {
      advanceOnAutoplayRef.current = false;
      if (api.canScrollNext()) {
        api.scrollNext();
      } else {
        api.scrollTo(0);
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [api, autoplay]);

  const opts = useMemo(() => ({ loop, align: "center" as const }), [loop]);
  const theme = CAROUSEL_ROLE_THEMES[tone];
  const autoplayPlugins = useMemo(
    () =>
      autoplay
        ? [
            Autoplay({
              delay: 2000,
              playOnInit: true,
              stopOnInteraction: false,
              stopOnMouseEnter: false,
              stopOnFocusIn: false,
            }),
          ]
        : [],
    [autoplay],
  );

  const carouselKey = "interactive-3d";

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="overflow-x-hidden overflow-y-visible px-4 py-6 sm:px-8 sm:py-8"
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
              label="Depth"
              value={depth}
              options={DEPTH_OPTIONS}
              onValueChange={setDepth}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Rotation"
              value={maxRotation}
              options={ROTATION_OPTIONS}
              onValueChange={setMaxRotation}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Peek"
              value={peekPercent}
              options={PEEK_OPTIONS}
              onValueChange={setPeekPercent}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs
              label="Scale"
              value={scale}
              options={SCALE_OPTIONS}
              onValueChange={setScale}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Side opacity"
              value={sideOpacity}
              options={OPACITY_OPTIONS}
              onValueChange={setSideOpacity}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Arrows"
              value={arrows}
              options={ARROWS_OPTIONS}
              onValueChange={setArrows}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Dots"
              value={dotsVariant}
              options={DOTS_OPTIONS}
              onValueChange={setDotsVariant}
            />
            <BackgroundEffectDivider />
            <div className="flex shrink-0 flex-col gap-1">
              <Typography
                as="span"
                variant="fineprint"
                className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
              >
                Playback
              </Typography>
              <div className="flex h-8 items-center gap-1.5">
                <Button
                  type="button"
                  size="xs"
                  variant={loop ? "secondary" : "outline"}
                  aria-pressed={loop}
                  onClick={() => setLoop((prev) => !prev)}
                >
                  Loop
                </Button>
                <Button
                  type="button"
                  size="xs"
                  variant={autoplay ? "secondary" : "outline"}
                  aria-pressed={autoplay}
                  onClick={() => {
                    setAutoplay((prev) => {
                      const next = !prev;
                      advanceOnAutoplayRef.current = next;
                      return next;
                    });
                  }}
                >
                  Autoplay
                </Button>
              </div>
            </div>
          </div>
        </div>
      }
    >
      <div
        className={cn(
          "mx-auto w-full max-w-6xl overflow-hidden py-2",
          arrows === "outside" ? "px-16 sm:px-20" : "px-2 sm:px-4",
        )}
      >
        <Interactive3DCarousel
          data-workbench={carouselKey}
          setApi={setApi}
          depth={Number(depth)}
          maxRotation={Number(maxRotation)}
          peekPercent={Number(peekPercent)}
          scale={Number(scale)}
          opacity={Number(sideOpacity)}
          opts={opts}
          plugins={autoplayPlugins}
          aria-label="Cloud platform interactive 3D carousel"
        >
          <CarouselContent className="py-5">
            {CLOUD_CAROUSEL_SLIDES.map((slide) => {
              const Icon = slide.icon;
              return (
                <CarouselItem
                  key={slide.id}
                  className="basis-4/5 sm:basis-3/5 md:basis-1/2 lg:basis-2/5"
                >
                  <Card
                    radius="xl"
                    className="border-control bg-card shadow-float flex h-full flex-col gap-3 overflow-hidden border pt-0 pb-0"
                  >
                    <div className="bg-section relative w-full overflow-hidden">
                      <AspectRatio
                        ratio={2.1}
                        role="img"
                        aria-label={slide.imageAlt}
                        className="pointer-events-none size-full bg-cover bg-center select-none"
                        style={{
                          backgroundImage: `url("${slide.image}")`,
                        }}
                      />
                      <div className="absolute top-2.5 right-2.5">
                        <Badge
                          variant="solid"
                          color={tone}
                          size="xs"
                          className="shadow-float"
                        >
                          {slide.status}
                        </Badge>
                      </div>
                    </div>

                    <CardHeader className="gap-1 px-4 pt-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div
                            className={cn(
                              "flex size-8 shrink-0 items-center justify-center rounded-lg border",
                              theme.iconBoxClass,
                            )}
                          >
                            <Icon aria-hidden="true" className="size-4" />
                          </div>
                          <div className="flex min-w-0 flex-col gap-0.5">
                            <Typography
                              as="span"
                              variant="fineprint"
                              weight="semibold"
                              className={cn(
                                "leading-none tracking-wider uppercase",
                                theme.accentTextClass,
                              )}
                            >
                              {slide.category}
                            </Typography>
                            <CardTitle className="truncate font-mono text-xs sm:text-sm">
                              {slide.name}
                            </CardTitle>
                          </div>
                        </div>
                        <CardAction>
                          <Typography
                            as="span"
                            variant="fineprint"
                            family="mono"
                            color="muted"
                            className="hidden xl:inline"
                          >
                            {slide.region.split(" · ")[0]}
                          </Typography>
                        </CardAction>
                      </div>
                      <CardDescription className="line-clamp-2 pt-1 text-xs leading-relaxed">
                        {slide.summary}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="px-4">
                      <Grid
                        cols="none"
                        gap="sm"
                        className="border-line bg-card-inset grid-cols-3 rounded-lg border p-2.5"
                      >
                        {slide.metrics.map((metric) => (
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
                                  ? theme.accentTextClass
                                  : "text-card-foreground",
                              )}
                            >
                              {metric.value}
                            </Typography>
                          </div>
                        ))}
                      </Grid>
                    </CardContent>

                    <CardFooter className="mt-auto justify-between gap-2 bg-transparent px-4 py-3">
                      <Button
                        type="button"
                        variant="unstyled"
                        size="xs"
                        className={cn(
                          "cursor-pointer rounded-md border px-2.5 transition-colors",
                          theme.secondaryButtonClass,
                        )}
                      >
                        {slide.secondaryAction}
                      </Button>
                      <Button
                        type="button"
                        variant="unstyled"
                        size="xs"
                        className={cn(
                          "cursor-pointer gap-1 rounded-md border px-2.5 transition-colors",
                          theme.primaryButtonClass,
                        )}
                      >
                        {slide.primaryAction}
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </Button>
                    </CardFooter>
                  </Card>
                </CarouselItem>
              );
            })}
          </CarouselContent>

          {(arrows === "outside" || arrows === "inside") && (
            <>
              <CarouselPrevious
                placement={arrows}
                className={cn(
                  "shadow-float size-9 border",
                  theme.secondaryButtonClass,
                )}
              />
              <CarouselNext
                placement={arrows}
                className={cn(
                  "shadow-float size-9 border",
                  theme.secondaryButtonClass,
                )}
              />
            </>
          )}

          <div className="mt-3 flex flex-wrap items-center justify-center gap-3 pb-1">
            {arrows === "inline" && (
              <CarouselPrevious
                placement="inline"
                size="icon-sm-full"
                className={cn("border", theme.secondaryButtonClass)}
              />
            )}
            <CarouselDots
              variant={dotsVariant}
              renderDot={
                dotsVariant === "fraction"
                  ? undefined
                  : (_index, active) => (
                      <div
                        className={cn(
                          "rounded-full transition-all duration-300",
                          dotsVariant === "bars"
                            ? active
                              ? cn("h-1.5 w-8", theme.barActiveClass)
                              : "bg-control hover:bg-foreground-muted h-1.5 w-4"
                            : active
                              ? cn("h-2 w-5", theme.dotActiveClass)
                              : "bg-control hover:bg-foreground-muted size-2",
                        )}
                      />
                    )
              }
            />
            {arrows === "inline" && (
              <CarouselNext
                placement="inline"
                size="icon-sm-full"
                className={cn("border", theme.secondaryButtonClass)}
              />
            )}
            {autoplay && (
              <CarouselAutoplayToggle
                size="xs"
                className={cn("border", theme.secondaryButtonClass)}
              />
            )}
          </div>
        </Interactive3DCarousel>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Effects", "interactive-3d-carousel"),
  component: Interactive3DCarousel,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Interactive 3D Carousel",
  render: () => <Interactive3DWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("region", {
        name: "Cloud platform interactive 3D carousel",
      }),
    ).toBeVisible();
    await expect(canvas.getByText("pg-ledger-primary")).toBeVisible();

    await userEvent.click(canvas.getByRole("tab", { name: "26°" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "26°" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
