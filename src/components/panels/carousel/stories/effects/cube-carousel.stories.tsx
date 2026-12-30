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
import { CubeCarousel } from "../../effects/cube-carousel";

const BRIGHTNESS_OPTIONS = [
  { value: "0.35", label: "Subtle" },
  { value: "0.65", label: "Balanced" },
  { value: "0.9", label: "Deep" },
] as const;

function CubeWorkbench() {
  const [tone, setTone] = useState<ColorRole>("primary");
  const [brightness, setBrightness] = useState<"0.35" | "0.65" | "0.9">("0.65");
  const [shadow, setShadow] = useState(true);
  const [arrows, setArrows] = useState<CarouselArrowsMode>("outside");
  const [dotsVariant, setDotsVariant] = useState<CarouselDotsMode>("bullets");
  const [loop, setLoop] = useState(true);
  const [autoplay, setAutoplay] = useState(false);

  const { setApi, triggerAutoplayAdvance, autoplayPlugins } =
    useWorkbenchCarousel(autoplay);
  const opts = useMemo(() => ({ loop, align: "center" as const }), [loop]);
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
              label="Face shading"
              value={brightness}
              options={BRIGHTNESS_OPTIONS}
              onValueChange={setBrightness}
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
                Options
              </Typography>
              <div className="flex h-8 items-center gap-1.5">
                <Button
                  type="button"
                  size="xs"
                  variant={shadow ? "secondary" : "outline"}
                  aria-pressed={shadow}
                  onClick={() => setShadow((prev) => !prev)}
                >
                  Shadow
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
          "mx-auto flex w-full max-w-lg items-center justify-center py-8",
          arrows === "outside" ? "px-16 sm:px-20" : "px-2 sm:px-4",
        )}
      >
        <CubeCarousel
          setApi={setApi}
          shadow={shadow}
          brightnessModifier={Number(brightness)}
          opts={opts}
          plugins={autoplayPlugins}
          className="w-80 max-w-full"
          aria-label="Cloud platform cube carousel"
        >
          <CarouselContent className="h-80 w-80 max-w-full">
            {CLOUD_CAROUSEL_SLIDES.slice(0, 4).map((slide) => (
              <CarouselItem
                key={slide.id}
                className="flex h-80 w-80 basis-full justify-center"
              >
                <CloudImageSlideCard
                  slide={slide}
                  tone={tone}
                  theme={theme}
                  compact
                  imageRatio={2.0}
                  className="rounded-none"
                />
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselOverlayArrows
            arrows={arrows}
            theme={theme}
            className="top-40"
          />
          <CarouselBottomControls
            arrows={arrows}
            dotsVariant={dotsVariant}
            autoplay={autoplay}
            theme={theme}
            className="mt-12"
          />
        </CubeCarousel>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Effects", "cube-carousel"),
  component: CubeCarousel,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Cube Carousel",
  render: () => <CubeWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("region", { name: "Cloud platform cube carousel" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Deep" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Deep" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
