import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "../../typography";

import { VideoText } from "../../widgets/video-text";

const SAMPLE_VIDEO_URL =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

const meta = preview.meta({
  ...title("primitives", "typography", "Widgets", "video-text"),
  component: VideoText,
  tags: ["autodocs"],
  args: {
    src: SAMPLE_VIDEO_URL,
    children: "MOTION",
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
      <Card className="w-full max-w-3xl overflow-hidden">
        <CardContent className="bg-inset relative h-64 w-full p-0">
          <VideoText {...args} />
        </CardContent>
      </Card>
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Base"
        subtitle="Looping SVG-masked media"
        title="Hero Video Mask"
        description="Renders video through crisp letterforms while preserving an accessible screen-reader fallback."
        specs={["autoPlay", "muted", "playsInline"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <Card className="w-full max-w-3xl overflow-hidden">
          <CardContent className="bg-inset relative h-64 w-full p-0">
            <VideoText src={SAMPLE_VIDEO_URL} fontSize={14} fontWeight={900}>
              MOTION
            </VideoText>
          </CardContent>
          <div className="border-line border-t px-6 py-3">
            <Typography variant="caption" color="muted">
              Autoplay disables automatically when prefers-reduced-motion is
              active.
            </Typography>
          </div>
        </Card>
      </Stage>

      <Stage
        category="Scale & Weight"
        subtitle="Mask typography variants"
        title="Font Scale, Weight & Stack Comparisons"
        description="Adjust fontSize, fontWeight, and family to tune stroke density for video texture visibility."
        specs={["sans / serif / mono", "fontSize", "fontWeight"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={3}>
            {(
              [
                {
                  title: "Heavy Sans",
                  family: "sans",
                  fontSize: 10,
                  fontWeight: 900,
                  text: "BOLD",
                },
                {
                  title: "Editorial Serif",
                  family: "serif",
                  fontSize: 9,
                  fontWeight: 700,
                  text: "CRAFT",
                },
                {
                  title: "Technical Mono",
                  family: "mono",
                  fontSize: 9,
                  fontWeight: 800,
                  text: "0xFF",
                },
              ] as const
            ).map((item) => (
              <Card key={item.title} className="h-full overflow-hidden">
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>
                    fontWeight: {item.fontWeight} · {item.family}
                  </CardDescription>
                </CardHeader>
                <CardContent className="bg-inset relative h-36 w-full p-0">
                  <VideoText
                    src={SAMPLE_VIDEO_URL}
                    family={item.family}
                    fontSize={item.fontSize}
                    fontWeight={item.fontWeight}
                  >
                    {item.text}
                  </VideoText>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
