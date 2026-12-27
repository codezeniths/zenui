import { RotateCcw } from "lucide-react";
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

import {
  TextAnimate,
  type TextAnimateType,
  type TextAnimateVariant,
} from "../../effects/text-animate";

const ANIMATIONS: readonly TextAnimateVariant[] = [
  "fadeIn",
  "blurIn",
  "blurInUp",
  "blurInDown",
  "slideUp",
  "slideDown",
  "slideLeft",
  "slideRight",
  "scaleUp",
  "scaleDown",
];

const BY_MODES: readonly TextAnimateType[] = [
  "text",
  "word",
  "character",
  "line",
];

const VARIANTS = [
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "lead",
  "paragraph",
  "subtext",
  "label",
  "caption",
] as const;

function ReplayableAnimateStage() {
  const [round, setRound] = useState(0);
  return (
    <div className="flex flex-col items-center gap-4">
      <TextAnimate
        key={round}
        variant="h2"
        weight="bold"
        by="word"
        animation="blurInUp"
        startOnView={false}
      >
        Structured interfaces built for clarity
      </TextAnimate>
      <Button
        variant="outline"
        size="xs"
        leftIcon={<RotateCcw aria-hidden="true" className="size-3" />}
        onClick={() => setRound((r) => r + 1)}
      >
        Replay entrance
      </Button>
    </div>
  );
}

const meta = preview.meta({
  ...title("primitives", "typography", "Effects", "text-animate"),
  component: TextAnimate,
  tags: ["autodocs"],
  args: {
    children: "Structured interfaces built for clarity",
    animation: "blurInUp",
    by: "word",
    duration: 0.3,
    delay: 0,
    once: false,
    startOnView: false,
    variant: "h3",
  },
  argTypes: {
    children: { control: "text" },
    animation: { control: "select", options: ANIMATIONS },
    by: { control: "inline-radio", options: BY_MODES },
    duration: { control: { type: "number", min: 0.1, max: 2, step: 0.1 } },
    delay: { control: { type: "number", min: 0, max: 2, step: 0.1 } },
    once: { control: "boolean" },
    startOnView: { control: "boolean" },
    variant: { control: "select", options: VARIANTS },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="TextAnimate"
      title="Interactive Playground"
      description="Tune entrance preset, segment splitting mode, stagger duration, initial delay, and Typography scale tier."
      specs={["10 presets", "4 split modes", "sr-only backup"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <TextAnimate {...args} weight="semibold" />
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
        subtitle="Default reveal"
        title="Staggered Word Entrance"
        description="Accessible staggered text entrance preserving full screen-reader text via aria-label and sr-only content."
        specs={["blurInUp", "word split", "reduced-motion safe"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <ReplayableAnimateStage />
      </Stage>

      <Stage
        category="Presets"
        subtitle="10 animation variants"
        title="All Entrance Choreography Presets"
        description="Compare fade, blur, slide, and spring-scale entrance animations side by side."
        specs={["fade / blur", "slide / scale"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={4}>
            {ANIMATIONS.map((animation) => (
              <Card key={animation} className="h-full">
                <CardContent className="flex flex-col items-start gap-2 py-5">
                  <Typography
                    variant="fineprint"
                    family="mono"
                    color="primary-ink"
                  >
                    {animation}
                  </Typography>
                  <TextAnimate
                    variant="h6"
                    weight="semibold"
                    animation={animation}
                    by="word"
                    startOnView={false}
                  >
                    Motion text
                  </TextAnimate>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Granularity"
        subtitle="Segment splitting"
        title="Word, Character, Line & Text Modes"
        description="Choose how text is tokenized into individually staggered motion segments."
        specs={["word", "character", "line", "text"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardHeader>
            <CardTitle>Split Modes</CardTitle>
            <CardDescription>
              Each mode derives per-segment stagger automatically from duration.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {BY_MODES.map((by) => (
              <div
                key={by}
                className="border-line bg-inset flex items-baseline justify-between gap-4 rounded-lg border px-4 py-3"
              >
                <Badge variant="surface" size="xs" className="font-mono">
                  {by}
                </Badge>
                <TextAnimate
                  variant="label"
                  weight="semibold"
                  by={by}
                  animation="slideUp"
                  startOnView={false}
                >
                  {by === "line" ? "Line one\nLine two" : "Clarity in motion"}
                </TextAnimate>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Stagger & Scale"
        subtitle="Timing & Typography tiers"
        title="Stagger Pacing & Type Hierarchy"
        description="Tune duration and delay across headings, lead copy, and supporting metadata."
        specs={["duration / delay", "display–caption"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-col gap-4 py-6">
            <TextAnimate
              variant="display"
              weight="bold"
              animation="fadeIn"
              by="word"
              duration={0.5}
              startOnView={false}
            >
              Built for rhythm
            </TextAnimate>
            <TextAnimate
              variant="lead"
              color="muted"
              animation="blurInUp"
              by="word"
              delay={0.15}
              duration={0.4}
              startOnView={false}
            >
              Subtle staggered motion reinforces visual hierarchy without
              blocking reading speed.
            </TextAnimate>
            <TextAnimate
              variant="caption"
              family="mono"
              color="subtle"
              animation="slideRight"
              by="character"
              delay={0.3}
              duration={0.6}
              startOnView={false}
            >
              prefers-reduced-motion: renders statically immediately
            </TextAnimate>
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
});
