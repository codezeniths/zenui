import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "../../typography";

import { VideoText } from "../../widgets/video-text";

const VIDEO_PRESETS = [
  {
    id: "ocean",
    label: "Ocean Waves",
    word: "OCEAN",
    src: "https://cdn.magicui.design/ocean-small.webm",
    source: "Aerial Ocean · WebM",
    family: "sans",
  },
  {
    id: "clouds",
    label: "Sunset Clouds",
    word: "CLOUDS",
    src: "https://upload.wikimedia.org/wikipedia/commons/4/47/Clouds_at_sunset_%28time_lapse%29.webm",
    source: "Wikimedia Commons · 1080p WebM",
    family: "serif",
  },
  {
    id: "canyon",
    label: "Grand Canyon",
    word: "CANYON",
    src: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Grand_Canyon_National_Park-_Time-lapse_of_Inversion_Clouds_%28sunset%29_%2811197630903%29.webm",
    source: "NPS Public Domain · 720p WebM",
    family: "mono",
  },
] as const;

type VideoPreset = (typeof VIDEO_PRESETS)[number];

const PAIRINGS: readonly VideoPreset[] = [
  VIDEO_PRESETS[0],
  VIDEO_PRESETS[1],
  VIDEO_PRESETS[2],
];

function InteractiveVideoHero() {
  const [active, setActive] = useState<VideoPreset>(VIDEO_PRESETS[0]);

  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {VIDEO_PRESETS.map((item) => (
          <Button
            key={item.id}
            size="xs"
            variant={active.id === item.id ? "primary" : "outline"}
            onClick={() => setActive(item)}
          >
            {item.label}
          </Button>
        ))}
      </div>
      <Card className="w-full gap-0 overflow-hidden py-0">
        <div
          data-flow="video-hero"
          className="bg-inset relative h-72 w-full shrink-0"
        >
          <VideoText
            key={active.id}
            src={active.src}
            family={active.family}
            fontSize={14}
            fontWeight={900}
          >
            {active.word}
          </VideoText>
        </div>
        <div className="border-line flex flex-wrap items-center justify-between gap-2 border-t px-6 py-3">
          <Typography variant="caption" color="muted">
            Autoplay disables automatically when prefers-reduced-motion is
            active.
          </Typography>
          <Badge variant="surface" size="xs">
            {active.source}
          </Badge>
        </div>
      </Card>
    </div>
  );
}

const meta = preview.meta({
  ...title("primitives", "typography", "Widgets", "video-text"),
  component: VideoText,
  tags: ["autodocs"],
  args: {
    src: VIDEO_PRESETS[0].src,
    children: VIDEO_PRESETS[0].word,
    fontSize: 14,
    fontWeight: "bold",
    family: "sans",
    autoPlay: true,
    muted: true,
    loop: true,
  },
  argTypes: {
    src: { control: "text" },
    children: { control: "text" },
    fontSize: { control: { type: "number", min: 6, max: 24, step: 1 } },
    fontWeight: { control: "text" },
    family: { control: "inline-radio", options: ["sans", "serif", "mono"] },
    autoPlay: { control: "boolean" },
    muted: { control: "boolean" },
    loop: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="VideoText"
      title="Interactive Playground"
      description="Masks looping video media through vector typography with XML-safe text escaping, resize cleanup, and reduced-motion autoplay disabling."
      specs={["SVG mask", "sr-only fallback", "reduced-motion aware"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <Card className="w-full max-w-3xl gap-0 overflow-hidden py-0">
        <div className="bg-inset relative h-64 w-full shrink-0">
          <VideoText {...args} />
        </div>
      </Card>
    </Stage>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Base"
        subtitle="Interactive video switcher"
        title="Hero Video Mask"
        description="Switch between three live public-domain and CC0 video loops clipped cleanly through vector letterforms."
        specs={["autoPlay", "muted", "playsInline"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <InteractiveVideoHero />
      </Stage>

      <Stage
        category="Font Stacks"
        subtitle="Video & family pairings"
        title="Font Stack & Video Pairing"
        description="Pair sans, serif, and mono letterforms with matching video textures at a consistent mask scale."
        specs={["sans / serif / mono", "3 live loops"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={3}>
            {PAIRINGS.map((item) => (
              <Card key={item.id} className="h-full overflow-hidden pb-0">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle>{item.label}</CardTitle>
                    <Badge variant="surface" size="xs" className="font-mono">
                      {item.family}
                    </Badge>
                  </div>
                  <CardDescription>{item.source}</CardDescription>
                </CardHeader>
                <CardContent className="px-0">
                  <div className="bg-inset relative h-40 w-full shrink-0">
                    <VideoText
                      src={item.src}
                      family={item.family}
                      fontSize={12}
                      fontWeight={900}
                    >
                      {item.word}
                    </VideoText>
                  </div>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const hero = canvasElement.querySelector<HTMLElement>(
      '[data-flow="video-hero"]',
    );
    await expect(hero).not.toBeNull();
    const region = within(canvasElement);
    await waitFor(async () => {
      const rect = (hero as HTMLElement).getBoundingClientRect();
      await expect(rect.height).toBeGreaterThanOrEqual(200);
      const videoText = hero?.querySelector<HTMLElement>(
        '[data-slot="video-text"]',
      );
      await expect(videoText).not.toBeNull();
      await expect(
        (videoText as HTMLElement).getBoundingClientRect().height,
      ).toBeGreaterThanOrEqual(200);
      const masked = hero?.querySelector<HTMLElement>('[aria-hidden="true"]');
      await expect(masked?.style.maskImage).toContain("OCEAN");
    });

    await userEvent.click(
      region.getByRole("button", { name: "Sunset Clouds" }),
    );
    await waitFor(async () => {
      const masked = hero?.querySelector<HTMLElement>('[aria-hidden="true"]');
      await expect(masked?.style.maskImage).toContain("CLOUDS");
      const source = hero?.querySelector("source");
      await expect(source).toHaveAttribute(
        "src",
        "https://upload.wikimedia.org/wikipedia/commons/4/47/Clouds_at_sunset_%28time_lapse%29.webm",
      );
    });
  },
});
