import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "../../typography";

import type { TypographyFamily } from "../../typography.variants";
import { VideoText } from "../../widgets/video-text";

type ClipId = "ocean" | "clouds" | "canyon";

const VIDEO_PRESETS = {
  ocean: {
    label: "Ocean Waves",
    word: "OCEAN",
    src: "https://cdn.magicui.design/ocean-small.webm",
    source: "Aerial Ocean · WebM",
  },
  clouds: {
    label: "Sunset Clouds",
    word: "CLOUDS",
    src: "https://upload.wikimedia.org/wikipedia/commons/4/47/Clouds_at_sunset_%28time_lapse%29.webm",
    source: "Wikimedia Commons · 1080p WebM",
  },
  canyon: {
    label: "Grand Canyon",
    word: "CANYON",
    src: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Grand_Canyon_National_Park-_Time-lapse_of_Inversion_Clouds_%28sunset%29_%2811197630903%29.webm",
    source: "NPS Public Domain · 720p WebM",
  },
} as const;

const CLIP_OPTIONS = [
  { value: "ocean", label: "Ocean Waves" },
  { value: "clouds", label: "Sunset Clouds" },
  { value: "canyon", label: "Grand Canyon" },
] as const satisfies ReadonlyArray<{ value: ClipId; label: string }>;

const WORD_OPTIONS = [
  { value: "OCEAN", label: "OCEAN" },
  { value: "CLOUDS", label: "CLOUDS" },
  { value: "CANYON", label: "CANYON" },
] as const;

const SIZE_OPTIONS = [
  { value: "10", label: "10vw" },
  { value: "14", label: "14vw" },
  { value: "18", label: "18vw" },
] as const;

const FAMILY_OPTIONS = [
  { value: "sans", label: "Sans" },
  { value: "serif", label: "Serif" },
  { value: "mono", label: "Mono" },
] as const satisfies ReadonlyArray<{ value: TypographyFamily; label: string }>;

function VideoTextWorkbench() {
  const [clipId, setClipId] = useState<ClipId>("ocean");
  const [word, setWord] = useState<"OCEAN" | "CLOUDS" | "CANYON">("OCEAN");
  const [fontSizeChoice, setFontSizeChoice] = useState<"10" | "14" | "18">(
    "14",
  );
  const [family, setFamily] = useState<TypographyFamily>("sans");
  const [autoPlay, setAutoPlay] = useState(true);
  const [loop, setLoop] = useState(true);

  const clip = VIDEO_PRESETS[clipId];

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-6 sm:p-12"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs<ClipId>
              label="Video clip"
              value={clipId}
              options={CLIP_OPTIONS}
              onValueChange={(next) => {
                setClipId(next);
                setWord(VIDEO_PRESETS[next].word);
              }}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Word"
              value={word}
              options={WORD_OPTIONS}
              onValueChange={setWord}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs
              label="Mask scale"
              value={fontSizeChoice}
              options={SIZE_OPTIONS}
              onValueChange={setFontSizeChoice}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<TypographyFamily>
              label="Font"
              value={family}
              options={FAMILY_OPTIONS}
              onValueChange={setFamily}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Playback">
              <BackgroundEffectToggle
                pressed={autoPlay}
                onPressedChange={setAutoPlay}
              >
                Autoplay
              </BackgroundEffectToggle>
              <BackgroundEffectToggle pressed={loop} onPressedChange={setLoop}>
                Loop
              </BackgroundEffectToggle>
            </BackgroundEffectField>
          </div>
        </div>
      }
    >
      <div className="flex w-full max-w-5xl flex-col items-center gap-4">
        <div className="bg-inset relative h-72 w-full overflow-hidden rounded-2xl sm:h-96">
          <VideoText
            key={`${clipId}-${autoPlay}-${loop}`}
            src={clip.src}
            family={family}
            fontSize={Number(fontSizeChoice)}
            fontWeight={900}
            autoPlay={autoPlay}
            loop={loop}
            muted
          >
            {word}
          </VideoText>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge variant="surface" size="xs">
            {clip.source}
          </Badge>
          <Typography as="span" variant="fineprint" color="muted">
            Autoplay disables automatically under prefers-reduced-motion
          </Typography>
        </div>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "typography", "Widgets", "video-text"),
  component: VideoText,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Video Text",
  render: () => <VideoTextWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "Sunset Clouds" }));
    await waitFor(async () => {
      const source = canvasElement.querySelector("source");
      await expect(source).toHaveAttribute("src", VIDEO_PRESETS.clouds.src);
    });
  },
});
