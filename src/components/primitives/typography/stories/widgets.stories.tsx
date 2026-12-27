import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "../typography";

import { Mark, MarkerText } from "../widgets/marker-text";
import { Spoiler } from "../widgets/spoiler-text";
import { TextHoverEffect } from "../widgets/text-hover-effect";
import { TypingAnimation } from "../widgets/typing-animation";
import { VideoText } from "../widgets/video-text";

const SAMPLE_VIDEO_URL =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

const meta = preview.meta({
  ...title("primitives", "typography", "Widgets"),
  component: MarkerText,
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Widgets"
      subtitle="5 interactive treatments"
      title="Typography Widgets Gallery"
      description="Standalone interactive typography widgets with their own state machines, observers, SVG masks, and keyboard flows. Open any individual widget entry in the sidebar for full Controls and multi-stage showcases."
      specs={["data-slot", "keyboard flows", "prefers-reduced-motion"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-5xl">
        <Matrix columns={3}>
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>MarkerText</CardTitle>
                <Badge variant="subtle" color="warning" size="sm">
                  5 marks
                </Badge>
              </div>
              <CardDescription>
                Hand-drawn SVG highlight, underline, circle, box, and strike
                annotations.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-8">
              <MarkerText show>
                <Typography variant="label" color="heading" weight="semibold">
                  Focus on <Mark type="highlight">clarity</Mark> first.
                </Typography>
              </MarkerText>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>SpoilerText</CardTitle>
                <Badge variant="subtle" color="primary" size="sm">
                  interactive
                </Badge>
              </div>
              <CardDescription>
                Drifting particle concealment with radial shockwave reveal on
                click or key press.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-8">
              <Typography variant="subtext" color="base">
                Token expires in <Spoiler>12 minutes</Spoiler>.
              </Typography>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>TextHoverEffect</CardTitle>
                <Badge variant="subtle" color="indigo" size="sm">
                  17 presets
                </Badge>
              </div>
              <CardDescription>
                Cursor-tracking radial gradient reveal mask over outlined SVG
                letterforms.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex h-28 items-center justify-center">
              <TextHoverEffect text="CRAFT" preset="indigo" />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>TypingAnimation</CardTitle>
                <Badge variant="subtle" color="emerald" size="sm">
                  3 cursors
                </Badge>
              </div>
              <CardDescription>
                Typewriter sequencer with word loops, deletion speed, and CSS
                blinking cursor.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-8">
              <TypingAnimation
                variant="h5"
                weight="semibold"
                words={["Composable", "Accessible", "Predictable"]}
                loop
                startOnView={false}
              />
            </CardContent>
          </Card>

          <Card className="h-full sm:col-span-2 lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>VideoText</CardTitle>
                <Badge variant="subtle" color="cyan" size="sm">
                  SVG mask
                </Badge>
              </div>
              <CardDescription>
                Looping video media clipped directly through XML-escaped vector
                letterforms.
              </CardDescription>
            </CardHeader>
            <CardContent className="bg-inset relative h-36 w-full overflow-hidden rounded-b-xl p-0">
              <VideoText src={SAMPLE_VIDEO_URL} fontSize={12} fontWeight={900}>
                MOTION
              </VideoText>
            </CardContent>
          </Card>
        </Matrix>
      </div>
    </Stage>
  ),
});
