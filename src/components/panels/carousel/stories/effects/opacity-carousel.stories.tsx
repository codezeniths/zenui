import { expect, userEvent, waitFor, within } from "storybook/test";
import { useMemo, useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { CarouselContent, CarouselItem } from "../../index";
import { cn, type ColorRole } from "#lib/cn";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  ARROWS_OPTIONS,
  type CarouselArrowsMode,
  CarouselBottomControls,
  type CarouselDotsMode,
  CarouselOverlayArrows,
  CloudImageSlideCard,
  DOTS_OPTIONS,
  useWorkbenchCarousel,
} from "../_shared/cloud-slide-card";
import {
  CAROUSEL_ROLE_THEMES,
  CLOUD_CAROUSEL_SLIDES,
} from "../_shared/cloud-slides";
import { OpacityCarousel } from "../../effects/opacity-carousel";

const CURVE_OPTIONS = [
  { value: "liquid", label: "Liquid" },
  { value: "linear", label: "Linear" },
] as const;

const MIN_OPACITY_OPTIONS = [
  { value: "0.15", label: "0.15" },
  { value: "0.3", label: "0.3" },
  { value: "0.55", label: "0.55" },
] as const;

const TWEEN_OPTIONS = [
  { value: "0.5", label: "Soft" },
  { value: "0.84", label: "Balanced" },
  { value: "1.2", label: "Strong" },
] as const;

function OpacityWorkbench() {
  const [tone, setTone] = useState<ColorRole>("primary");
  const [curve, setCurve] = useState<"liquid" | "linear">("liquid");
  const [minOpacity, setMinOpacity] = useState<"0.15" | "0.3" | "0.55">("0.3");
  const [tweenFactor, setTweenFactor] = useState<"0.5" | "0.84" | "1.2">(
    "0.84",
  );
  const [arrows, setArrows] = useState<CarouselArrowsMode>("outside");
  const [dotsVariant, setDotsVariant] = useState<CarouselDotsMode>("bullets");
  const [loop, setLoop] = useState(true);
  const [autoplay, setAutoplay] = useState(false);

  const { setApi, triggerAutoplayAdvance, autoplayPlugins } =
    useWorkbenchCarousel(autoplay);
  const opts = useMemo(
    () => ({ loop, align: "center" as const, duration: 30 }),
    [loop],
  );
  const theme = CAROUSEL_ROLE_THEMES[tone];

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
              label="Curve"
              value={curve}
              options={CURVE_OPTIONS}
              onValueChange={setCurve}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Min opacity"
              value={minOpacity}
              options={MIN_OPACITY_OPTIONS}
              onValueChange={setMinOpacity}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Falloff"
              value={tweenFactor}
              options={TWEEN_OPTIONS}
              onValueChange={setTweenFactor}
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
      <div
        className={cn(
          "mx-auto w-full max-w-6xl overflow-hidden py-2",
          arrows === "outside" ? "px-16 sm:px-20" : "px-2 sm:px-4",
        )}
      >
        <OpacityCarousel
          setApi={setApi}
          curve={curve}
          minOpacity={Number(minOpacity)}
          tweenFactor={Number(tweenFactor)}
          opts={opts}
          plugins={autoplayPlugins}
          aria-label="Cloud platform opacity carousel"
        >
          <CarouselContent className="py-3">
            {CLOUD_CAROUSEL_SLIDES.map((slide) => (
              <CarouselItem
                key={slide.id}
                className="basis-4/5 sm:basis-3/5 lg:basis-1/3"
              >
                <CloudImageSlideCard
                  slide={slide}
                  tone={tone}
                  theme={theme}
                  imageRatio={2.05}
                />
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselOverlayArrows arrows={arrows} theme={theme} />
          <CarouselBottomControls
            arrows={arrows}
            dotsVariant={dotsVariant}
            autoplay={autoplay}
            theme={theme}
          />
        </OpacityCarousel>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Effects", "opacity-carousel"),
  component: OpacityCarousel,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Opacity Carousel",
  render: () => <OpacityWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("region", { name: "Cloud platform opacity carousel" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Linear" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Linear" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
