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
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  CAROUSEL_ROLE_THEMES,
  CLOUD_CAROUSEL_SLIDES,
} from "../_shared/cloud-slides";
import { ParallaxCarousel } from "../../effects/parallax-carousel";

import { Grid } from "#components/layout/grid";

const FACTOR_OPTIONS = [
  { value: "0.1", label: "0.1" },
  { value: "0.2", label: "0.2" },
  { value: "0.35", label: "0.35" },
  { value: "0.5", label: "0.5" },
] as const;

const TEXT_DEPTH_OPTIONS = [
  { value: "0", label: "Off" },
  { value: "0.6", label: "Subtle" },
  { value: "1", label: "Deep" },
] as const;

const WIDTH_OPTIONS = [
  { value: "compact", label: "Compact" },
  { value: "wide", label: "Wide" },
  { value: "full", label: "Full" },
] as const;

const WIDTH_CLASS_MAP = {
  compact: "basis-4/5 sm:basis-3/5 lg:basis-1/2",
  wide: "basis-4/5 sm:basis-4/5 lg:basis-3/4",
  full: "basis-full",
} as const;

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

function ParallaxWorkbench() {
  const [tone, setTone] = useState<ColorRole>("primary");
  const [factor, setFactor] = useState<"0.1" | "0.2" | "0.35" | "0.5">("0.2");
  const [textDepth, setTextDepth] = useState<"0" | "0.6" | "1">("1");
  const [slideWidth, setSlideWidth] = useState<"compact" | "wide" | "full">(
    "wide",
  );
  const [arrows, setArrows] = useState<ArrowsMode>("outside");
  const [dotsVariant, setDotsVariant] = useState<
    "bullets" | "bars" | "fraction"
  >("bullets");
  const [dragFree, setDragFree] = useState(true);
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

  const opts = useMemo(
    () => ({ loop, dragFree, align: "center" as const }),
    [loop, dragFree],
  );
  const theme = CAROUSEL_ROLE_THEMES[tone];
  const depthScale = Number(textDepth);
  const autoplayPlugins = useMemo(
    () =>
      autoplay
        ? [
            Autoplay({
              delay: 2200,
              playOnInit: true,
              stopOnInteraction: false,
              stopOnMouseEnter: false,
              stopOnFocusIn: false,
            }),
          ]
        : [],
    [autoplay],
  );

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
              label="Parallax factor"
              value={factor}
              options={FACTOR_OPTIONS}
              onValueChange={setFactor}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Text shift"
              value={textDepth}
              options={TEXT_DEPTH_OPTIONS}
              onValueChange={setTextDepth}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Slide width"
              value={slideWidth}
              options={WIDTH_OPTIONS}
              onValueChange={setSlideWidth}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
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
                Motion
              </Typography>
              <div className="flex h-8 items-center gap-1.5">
                <Button
                  type="button"
                  size="xs"
                  variant={dragFree ? "secondary" : "outline"}
                  aria-pressed={dragFree}
                  onClick={() => setDragFree((prev) => !prev)}
                >
                  Drag free
                </Button>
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
        <ParallaxCarousel
          setApi={setApi}
          parallaxFactor={Number(factor)}
          opts={opts}
          plugins={autoplayPlugins}
          aria-label="Cloud platform parallax carousel"
        >
          <CarouselContent className="py-3">
            {CLOUD_CAROUSEL_SLIDES.map((slide) => {
              const Icon = slide.icon;
              return (
                <CarouselItem
                  key={slide.id}
                  className={cn("shrink-0", WIDTH_CLASS_MAP[slideWidth])}
                >
                  <Card
                    radius="xl"
                    className="border-control bg-card shadow-float relative h-96 overflow-hidden border p-0"
                  >
                    <div
                      data-parallax-layer=""
                      style={{ left: "-20%", width: "140%" }}
                      className="pointer-events-none absolute inset-y-0 will-change-transform"
                    >
                      <div
                        role="img"
                        aria-label={slide.imageAlt}
                        className="size-full bg-cover bg-center"
                        style={{
                          backgroundImage: `url("${slide.image}")`,
                        }}
                      />
                    </div>

                    <div className="z-raised absolute top-3.5 right-3.5">
                      <Badge
                        variant="solid"
                        color={tone}
                        size="sm"
                        className="shadow-float"
                      >
                        {slide.status}
                      </Badge>
                    </div>

                    <div className="bg-card border-line z-raised relative mt-auto flex flex-col border-t">
                      <CardHeader className="gap-1.5 px-5 pt-4 pb-2">
                        <div
                          data-parallax={String(Math.round(-36 * depthScale))}
                          className="flex items-center gap-2.5"
                        >
                          <div
                            className={cn(
                              "flex size-8 shrink-0 items-center justify-center rounded-lg border",
                              theme.iconBoxClass,
                            )}
                          >
                            <Icon aria-hidden="true" className="size-4" />
                          </div>
                          <Typography
                            as="span"
                            variant="fineprint"
                            weight="semibold"
                            className={cn(
                              "tracking-wider uppercase",
                              theme.accentTextClass,
                            )}
                          >
                            {slide.category}
                          </Typography>
                          <Typography
                            as="span"
                            variant="fineprint"
                            family="mono"
                            color="muted"
                            className="ml-auto hidden sm:inline"
                          >
                            {slide.region}
                          </Typography>
                        </div>

                        <div
                          data-parallax={String(Math.round(-72 * depthScale))}
                        >
                          <CardTitle className="font-mono text-base sm:text-lg">
                            {slide.name}
                          </CardTitle>
                        </div>

                        <div
                          data-parallax={String(Math.round(-108 * depthScale))}
                        >
                          <CardDescription className="line-clamp-2 max-w-xl text-xs leading-relaxed sm:text-sm">
                            {slide.summary}
                          </CardDescription>
                        </div>
                      </CardHeader>

                      <CardContent className="px-5 pb-3">
                        <Grid
                          cols="none"
                          gap="none"
                          className="border-line bg-card-inset max-w-lg grid-cols-3 gap-3 rounded-lg border px-3 py-2"
                        >
                          {slide.metrics.map((metric) => (
                            <div
                              key={metric.label}
                              className="flex min-w-0 flex-col"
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

                      <CardFooter className="border-line justify-between gap-2 border-t bg-transparent px-5 py-3">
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
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-3.5"
                          />
                        </Button>
                      </CardFooter>
                    </div>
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
        </ParallaxCarousel>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Effects", "parallax-carousel"),
  component: ParallaxCarousel,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Parallax Carousel",
  render: () => <ParallaxWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("region", { name: "Cloud platform parallax carousel" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "0.5" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "0.5" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
