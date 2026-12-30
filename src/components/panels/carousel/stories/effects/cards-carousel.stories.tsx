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
import { CardsCarousel } from "../../effects/cards-carousel";

const OFFSET_OPTIONS = [
  { value: "8", label: "8px" },
  { value: "14", label: "14px" },
  { value: "22", label: "22px" },
] as const;

const SCALE_STEP_OPTIONS = [
  { value: "0.03", label: "0.03" },
  { value: "0.06", label: "0.06" },
  { value: "0.09", label: "0.09" },
] as const;

const VISIBLE_OPTIONS = [
  { value: "3", label: "3" },
  { value: "4", label: "4" },
  { value: "5", label: "5" },
] as const;

function CardsWorkbench() {
  const [tone, setTone] = useState<ColorRole>("primary");
  const [stackOffset, setStackOffset] = useState<"8" | "14" | "22">("14");
  const [scaleStep, setScaleStep] = useState<"0.03" | "0.06" | "0.09">("0.06");
  const [maxVisible, setMaxVisible] = useState<"3" | "4" | "5">("4");
  const [arrows, setArrows] = useState<CarouselArrowsMode>("outside");
  const [dotsVariant, setDotsVariant] = useState<CarouselDotsMode>("bullets");
  const [loop, setLoop] = useState(false);
  const [autoplay, setAutoplay] = useState(false);

  const { setApi, triggerAutoplayAdvance, autoplayPlugins } =
    useWorkbenchCarousel(autoplay);
  const opts = useMemo(() => ({ loop, align: "start" as const }), [loop]);
  const theme = CAROUSEL_ROLE_THEMES[tone];

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="overflow-x-hidden overflow-y-visible px-4 py-8 sm:px-8 sm:py-10"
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
              label="Stack offset"
              value={stackOffset}
              options={OFFSET_OPTIONS}
              onValueChange={setStackOffset}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Scale step"
              value={scaleStep}
              options={SCALE_STEP_OPTIONS}
              onValueChange={setScaleStep}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Visible"
              value={maxVisible}
              options={VISIBLE_OPTIONS}
              onValueChange={setMaxVisible}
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
          "mx-auto flex w-full max-w-xl items-center justify-center py-8",
          arrows === "outside" ? "px-16 sm:px-20" : "px-2 sm:px-4",
        )}
      >
        <CardsCarousel
          setApi={setApi}
          stackOffset={Number(stackOffset)}
          scaleStep={Number(scaleStep)}
          maxVisible={Number(maxVisible)}
          opts={opts}
          plugins={autoplayPlugins}
          className="w-96 max-w-full"
          aria-label="Cloud platform stacked cards carousel"
        >
          <CarouselContent className="h-96">
            {CLOUD_CAROUSEL_SLIDES.slice(0, 6).map((slide) => (
              <CarouselItem
                key={slide.id}
                className="flex h-96 basis-full justify-center"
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
            className="mt-10"
          />
        </CardsCarousel>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Effects", "cards-carousel"),
  component: CardsCarousel,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Cards Carousel",
  render: () => <CardsWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("region", {
        name: "Cloud platform stacked cards carousel",
      }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "22px" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "22px" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
