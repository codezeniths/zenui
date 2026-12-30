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
import { FlipCarousel } from "../../effects/flip-carousel";

const AXIS_OPTIONS = [
  { value: "y", label: "Horizontal (Y)" },
  { value: "x", label: "Vertical (X)" },
] as const;

const LIFT_OPTIONS = [
  { value: "0", label: "0px" },
  { value: "40", label: "40px" },
  { value: "72", label: "72px" },
] as const;

function FlipWorkbench() {
  const [tone, setTone] = useState<ColorRole>("primary");
  const [axis, setAxis] = useState<"y" | "x">("y");
  const [lift, setLift] = useState<"0" | "40" | "72">("40");
  const [glare, setGlare] = useState(true);
  const [shadow, setShadow] = useState(true);
  const [arrows, setArrows] = useState<CarouselArrowsMode>("outside");
  const [dotsVariant, setDotsVariant] = useState<CarouselDotsMode>("bullets");
  const [loop, setLoop] = useState(true);
  const [autoplay, setAutoplay] = useState(false);

  const { setApi, triggerAutoplayAdvance, autoplayPlugins } =
    useWorkbenchCarousel(autoplay);
  const opts = useMemo(() => ({ loop, align: "center" as const }), [loop]);
  const theme = CAROUSEL_ROLE_THEMES[tone];
  const isVerticalOutside = axis === "x" && arrows === "outside";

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
              label="Axis"
              value={axis}
              options={AXIS_OPTIONS}
              onValueChange={setAxis}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Arc lift"
              value={lift}
              options={LIFT_OPTIONS}
              onValueChange={setLift}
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
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <div className="flex shrink-0 flex-col gap-1">
              <Typography
                as="span"
                variant="fineprint"
                className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
              >
                Effects & Playback
              </Typography>
              <div className="flex h-8 items-center gap-1.5">
                <Button
                  type="button"
                  size="xs"
                  variant={glare ? "secondary" : "outline"}
                  aria-pressed={glare}
                  onClick={() => setGlare((prev) => !prev)}
                >
                  Glare
                </Button>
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
          "mx-auto flex w-full max-w-xl items-center justify-center",
          isVerticalOutside ? "py-16" : "py-8",
          axis === "y" && arrows === "outside"
            ? "px-16 sm:px-20"
            : "px-2 sm:px-4",
        )}
      >
        <FlipCarousel
          setApi={setApi}
          axis={axis}
          lift={Number(lift)}
          glare={glare}
          shadow={shadow}
          orientation={axis === "x" ? "vertical" : "horizontal"}
          opts={opts}
          plugins={autoplayPlugins}
          className="w-88 max-w-full"
          aria-label="Cloud platform flip carousel"
        >
          <CarouselContent className="h-96 w-88 max-w-full">
            {CLOUD_CAROUSEL_SLIDES.slice(0, 6).map((slide) => (
              <CarouselItem
                key={slide.id}
                className="flex h-96 w-88 basis-full justify-center"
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

          <CarouselOverlayArrows
            arrows={arrows}
            theme={theme}
            className={axis === "y" ? "top-48" : undefined}
          />
          <CarouselBottomControls
            arrows={arrows}
            dotsVariant={dotsVariant}
            autoplay={autoplay}
            theme={theme}
            className={isVerticalOutside ? "mt-20" : "mt-10"}
          />
        </FlipCarousel>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Effects", "flip-carousel"),
  component: FlipCarousel,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Flip Carousel",
  render: () => <FlipWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("region", { name: "Cloud platform flip carousel" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "72px" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "72px" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
