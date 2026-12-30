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
import { FadeCarousel } from "../../effects/fade-carousel";

const SPEED_OPTIONS = [
  { value: "15", label: "Crisp" },
  { value: "30", label: "Balanced" },
  { value: "55", label: "Slow" },
] as const;

function FadeWorkbench() {
  const [tone, setTone] = useState<ColorRole>("primary");
  const [duration, setDuration] = useState<"15" | "30" | "55">("30");
  const [arrows, setArrows] = useState<CarouselArrowsMode>("outside");
  const [dotsVariant, setDotsVariant] = useState<CarouselDotsMode>("bullets");
  const [loop, setLoop] = useState(true);
  const [autoplay, setAutoplay] = useState(false);

  const { setApi, triggerAutoplayAdvance, autoplayPlugins } =
    useWorkbenchCarousel(autoplay, 2600);
  const opts = useMemo(
    () => ({ loop, duration: Number(duration) }),
    [loop, duration],
  );
  const theme = CAROUSEL_ROLE_THEMES[tone];

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="overflow-x-hidden overflow-y-visible px-4 py-6 sm:px-8 sm:py-8"
      controls={
        <div className="flex w-full flex-wrap items-end gap-3">
          <BackgroundEffectRoleSelect<ColorRole>
            label="Color role"
            value={tone}
            onValueChange={setTone}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Transition"
            value={duration}
            options={SPEED_OPTIONS}
            onValueChange={setDuration}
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
      }
    >
      <div
        className={cn(
          "mx-auto w-full max-w-3xl overflow-hidden py-2",
          arrows === "outside" ? "px-16 sm:px-20" : "px-2 sm:px-4",
        )}
      >
        <FadeCarousel
          setApi={setApi}
          opts={opts}
          plugins={autoplayPlugins}
          aria-label="Cloud platform fade carousel"
        >
          <CarouselContent className="py-2">
            {CLOUD_CAROUSEL_SLIDES.slice(0, 6).map((slide) => (
              <CarouselItem key={slide.id} className="basis-full">
                <CloudImageSlideCard
                  slide={slide}
                  tone={tone}
                  theme={theme}
                  imageRatio={2.35}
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
        </FadeCarousel>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Effects", "fade-carousel"),
  component: FadeCarousel,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Fade Carousel",
  render: () => <FadeWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("region", { name: "Cloud platform fade carousel" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Slow" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Slow" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
