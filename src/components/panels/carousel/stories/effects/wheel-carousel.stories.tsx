import { ChevronLeft, ChevronRight } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { useEffect, useMemo, useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import {
  CarouselAutoplayToggle,
  CarouselContent,
  CarouselItem,
} from "../../index";
import { cn, type ColorRole } from "#lib/cn";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  ARROWS_OPTIONS,
  type CarouselArrowsMode,
  type CarouselDotsMode,
  CloudImageSlideCard,
  DOTS_OPTIONS,
  useWorkbenchCarousel,
} from "../_shared/cloud-slide-card";
import {
  CAROUSEL_ROLE_THEMES,
  CLOUD_CAROUSEL_SLIDES,
} from "../_shared/cloud-slides";
import { WheelCarousel } from "../../effects/wheel-carousel";

const RADIUS_OPTIONS = [
  { value: "240", label: "240px" },
  { value: "280", label: "280px" },
  { value: "340", label: "340px" },
] as const;

const TILT_OPTIONS = [
  { value: "0", label: "Off" },
  { value: "4", label: "Subtle" },
  { value: "7", label: "Balanced" },
] as const;

const PERSPECTIVE_OPTIONS = [
  { value: "1800", label: "1800" },
  { value: "2000", label: "2000" },
  { value: "2200", label: "2200" },
] as const;

function WheelWorkbench() {
  const [tone, setTone] = useState<ColorRole>("primary");
  const [radius, setRadius] = useState<"240" | "280" | "340">("280");
  const [tilt, setTilt] = useState<"0" | "4" | "7">("4");
  const [perspective, setPerspective] = useState<"1800" | "2000" | "2200">(
    "2000",
  );
  const [cullBackfaces, setCullBackfaces] = useState(true);
  const [depthShading, setDepthShading] = useState(true);
  const [arrows, setArrows] = useState<CarouselArrowsMode>("outside");
  const [dotsVariant, setDotsVariant] = useState<CarouselDotsMode>("bullets");
  const [autoplay, setAutoplay] = useState(false);

  const {
    api,
    setApi,
    canPrev,
    canNext,
    triggerAutoplayAdvance,
    autoplayPlugins,
  } = useWorkbenchCarousel(autoplay);
  const opts = useMemo(
    () => ({ loop: true, dragFree: true, align: "center" as const }),
    [],
  );
  const theme = CAROUSEL_ROLE_THEMES[tone];

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="overflow-x-hidden overflow-y-visible px-4 py-10 sm:px-8 sm:py-12"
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
              label="Radius"
              value={radius}
              options={RADIUS_OPTIONS}
              onValueChange={setRadius}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Mouse tilt"
              value={tilt}
              options={TILT_OPTIONS}
              onValueChange={setTilt}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Perspective"
              value={perspective}
              options={PERSPECTIVE_OPTIONS}
              onValueChange={setPerspective}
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
                Cylinder & Playback
              </Typography>
              <div className="flex h-8 items-center gap-1.5">
                <Button
                  type="button"
                  size="xs"
                  variant={cullBackfaces ? "secondary" : "outline"}
                  aria-pressed={cullBackfaces}
                  onClick={() => setCullBackfaces((prev) => !prev)}
                >
                  Cull back
                </Button>
                <Button
                  type="button"
                  size="xs"
                  variant={depthShading ? "secondary" : "outline"}
                  aria-pressed={depthShading}
                  onClick={() => setDepthShading((prev) => !prev)}
                >
                  Depth shade
                </Button>
                <Button
                  type="button"
                  size="xs"
                  variant={autoplay ? "secondary" : "outline"}
                  aria-pressed={autoplay}
                  onClick={() => {
                    setAutoplay((prev) => {
                      const next = !prev;
                      if (next) triggerAutoplayAdvance();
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
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-12">
        {/* Outside arrows sit strictly outside the full 3-card cylindrical drum envelope */}
        <div className="relative flex w-full items-center justify-center gap-4 sm:gap-8">
          {arrows === "outside" && (
            <Button
              type="button"
              variant="outline"
              size="icon-md-full"
              radius="full"
              disabled={!canPrev}
              aria-label="Previous slide"
              onClick={() => api?.scrollPrev()}
              className={cn(
                "shadow-float z-raised size-10 shrink-0 border",
                theme.secondaryButtonClass,
              )}
            >
              <ChevronLeft aria-hidden="true" className="size-4 shrink-0" />
            </Button>
          )}

          <div className="relative flex min-h-80 w-full max-w-3xl items-center justify-center py-10">
            {arrows === "inside" && (
              <>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-md-full"
                  radius="full"
                  disabled={!canPrev}
                  aria-label="Previous slide"
                  onClick={() => api?.scrollPrev()}
                  className={cn(
                    "shadow-float z-raised absolute top-1/2 left-2 size-9 -translate-y-1/2 border",
                    theme.secondaryButtonClass,
                  )}
                >
                  <ChevronLeft aria-hidden="true" className="size-4 shrink-0" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-md-full"
                  radius="full"
                  disabled={!canNext}
                  aria-label="Next slide"
                  onClick={() => api?.scrollNext()}
                  className={cn(
                    "shadow-float z-raised absolute top-1/2 right-2 size-9 -translate-y-1/2 border",
                    theme.secondaryButtonClass,
                  )}
                >
                  <ChevronRight
                    aria-hidden="true"
                    className="size-4 shrink-0"
                  />
                </Button>
              </>
            )}

            <WheelCarousel
              setApi={setApi}
              radius={Number(radius)}
              tiltSensitivity={Number(tilt)}
              perspective={Number(perspective)}
              cullBackfaces={cullBackfaces}
              depthShading={depthShading}
              opts={opts}
              plugins={autoplayPlugins}
              className="w-72 max-w-full"
              aria-label="Cloud platform wheel carousel"
            >
              <CarouselContent className="h-60 w-72 max-w-full">
                {CLOUD_CAROUSEL_SLIDES.slice(0, 6).map((slide) => (
                  <CarouselItem
                    key={slide.id}
                    className="flex h-60 w-72 basis-full justify-center"
                  >
                    <CloudImageSlideCard
                      slide={slide}
                      tone={tone}
                      theme={theme}
                      compact
                      imageRatio={2.35}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>

              {autoplay && (
                <div className="mt-6 flex justify-center">
                  <CarouselAutoplayToggle
                    size="xs"
                    className={cn("border", theme.secondaryButtonClass)}
                  />
                </div>
              )}
            </WheelCarousel>
          </div>

          {arrows === "outside" && (
            <Button
              type="button"
              variant="outline"
              size="icon-md-full"
              radius="full"
              disabled={!canNext}
              aria-label="Next slide"
              onClick={() => api?.scrollNext()}
              className={cn(
                "shadow-float z-raised size-10 shrink-0 border",
                theme.secondaryButtonClass,
              )}
            >
              <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
            </Button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pb-1">
          {arrows === "inline" && (
            <Button
              type="button"
              variant="outline"
              size="icon-sm-full"
              radius="full"
              disabled={!canPrev}
              aria-label="Previous slide"
              onClick={() => api?.scrollPrev()}
              className={cn("border", theme.secondaryButtonClass)}
            >
              <ChevronLeft aria-hidden="true" className="size-4 shrink-0" />
            </Button>
          )}
          <WheelIndicator
            api={api}
            variant={dotsVariant}
            theme={theme}
            total={6}
          />
          {arrows === "inline" && (
            <Button
              type="button"
              variant="outline"
              size="icon-sm-full"
              radius="full"
              disabled={!canNext}
              aria-label="Next slide"
              onClick={() => api?.scrollNext()}
              className={cn("border", theme.secondaryButtonClass)}
            >
              <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
            </Button>
          )}
        </div>
      </div>
    </BackgroundEffectStage>
  );
}

function WheelIndicator({
  api,
  variant,
  theme,
  total,
}: {
  api: ReturnType<typeof useWorkbenchCarousel>["api"];
  variant: CarouselDotsMode;
  theme: (typeof CAROUSEL_ROLE_THEMES)[ColorRole];
  total: number;
}) {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    const rafId = requestAnimationFrame(onSelect);
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      cancelAnimationFrame(rafId);
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  if (variant === "fraction") {
    return (
      <div className="bg-section text-section-foreground border-line inline-flex items-center justify-center rounded-full border px-3 py-1">
        <Typography
          as="span"
          variant="subtext"
          className="text-section-foreground font-mono text-xs font-medium select-none"
        >
          {selected + 1}{" "}
          <Typography
            as="span"
            variant="unstyled"
            className="text-section-foreground-muted"
          >
            /
          </Typography>{" "}
          {total}
        </Typography>
      </div>
    );
  }

  return (
    <div
      role="tablist"
      aria-label="Slides"
      className="flex items-center justify-center gap-2 py-2 select-none"
    >
      {Array.from({ length: total }).map((_, index) => {
        const active = index === selected;
        return (
          <Button
            key={index}
            variant="unstyled"
            size="unstyled"
            type="button"
            role="tab"
            aria-selected={active}
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => api?.scrollTo(index)}
            className={cn(
              "focus-visible:outline-halo cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2",
              variant === "bars"
                ? active
                  ? cn("h-1.5 w-8", theme.barActiveClass)
                  : "bg-control hover:bg-foreground-muted h-1.5 w-4"
                : active
                  ? cn("h-2 w-5", theme.dotActiveClass)
                  : "bg-control hover:bg-foreground-muted size-2",
            )}
          />
        );
      })}
    </div>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Effects", "wheel-carousel"),
  component: WheelCarousel,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Wheel Carousel",
  render: () => <WheelWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("region", { name: "Cloud platform wheel carousel" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "340px" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "340px" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
