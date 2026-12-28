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

const ANIMATION_META: Record<
  TextAnimateVariant,
  { description: string; sample: string }
> = {
  fadeIn: {
    description: "Pure opacity reveal with crisp timing.",
    sample: "Calm opacity entrance",
  },
  blurIn: {
    description: "Focused rack-in from soft optical blur.",
    sample: "Coming into clear focus",
  },
  blurInUp: {
    description: "Optical blur paired with gentle upward lift.",
    sample: "Rising softly into view",
  },
  blurInDown: {
    description: "Optical blur settling from above the baseline.",
    sample: "Descending into balance",
  },
  slideUp: {
    description: "Clean vertical rise along the baseline axis.",
    sample: "Stepping up in rhythm",
  },
  slideDown: {
    description: "Directional drop from the upper edge.",
    sample: "Arriving from above",
  },
  slideLeft: {
    description: "Horizontal drift moving from right to left.",
    sample: "Gliding forward gently",
  },
  slideRight: {
    description: "Horizontal drift moving from left to right.",
    sample: "Entering along the line",
  },
  scaleUp: {
    description: "Subtle spring expansion to resting size.",
    sample: "Expanding with poise",
  },
  scaleDown: {
    description: "Composed settle down from slightly enlarged.",
    sample: "Landing with restraint",
  },
};

const BY_MODES: readonly TextAnimateType[] = [
  "word",
  "character",
  "line",
  "text",
];

const BY_META: Record<
  TextAnimateType,
  { description: string; sample: string }
> = {
  word: {
    description: "Staggers each space-delimited word cleanly.",
    sample: "Clarity delivered word by word",
  },
  character: {
    description: "Fine-grained stagger across individual glyphs.",
    sample: "Precision typography",
  },
  line: {
    description: "Choreographs multi-line passages block by block.",
    sample: "First calm statement\nSecond measured line",
  },
  text: {
    description: "Animates the entire phrase as a single unit.",
    sample: "Unified single entrance",
  },
};

const PACING_PRESETS = [
  { label: "Immediate", delay: 0, duration: 0.3, note: "0s delay · 0.3s" },
  { label: "Measured", delay: 0.2, duration: 0.5, note: "0.2s delay · 0.5s" },
  { label: "Deliberate", delay: 0.4, duration: 0.7, note: "0.4s delay · 0.7s" },
] as const;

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

function ReplayableAnimateHero() {
  const [round, setRound] = useState(0);
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <TextAnimate
        key={round}
        variant="display"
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

function ReplayableAnimationCard({
  animation,
  externalRound,
}: {
  animation: TextAnimateVariant;
  externalRound: number;
}) {
  const [round, setRound] = useState(0);
  const info = ANIMATION_META[animation];

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <CardTitle className="font-mono text-sm">{animation}</CardTitle>
            <CardDescription>{info.description}</CardDescription>
          </div>
          <Button
            variant="outline"
            size="xs"
            leftIcon={<RotateCcw aria-hidden="true" className="size-3" />}
            onClick={() => setRound((r) => r + 1)}
          >
            Replay
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="border-line bg-inset flex min-h-20 items-center rounded-lg border px-4 py-4">
          <TextAnimate
            key={`${externalRound}-${round}`}
            variant="h5"
            weight="semibold"
            animation={animation}
            by="word"
            duration={0.45}
            startOnView={false}
          >
            {info.sample}
          </TextAnimate>
        </div>
      </CardContent>
    </Card>
  );
}

function ReplayableSplitCard({
  by,
  externalRound,
}: {
  by: TextAnimateType;
  externalRound: number;
}) {
  const [round, setRound] = useState(0);
  const info = BY_META[by];

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <Badge variant="surface" size="xs" className="w-fit font-mono">
              by=&quot;{by}&quot;
            </Badge>
            <CardDescription>{info.description}</CardDescription>
          </div>
          <Button
            variant="outline"
            size="xs"
            leftIcon={<RotateCcw aria-hidden="true" className="size-3" />}
            onClick={() => setRound((r) => r + 1)}
          >
            Replay
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="border-line bg-inset flex min-h-20 items-center rounded-lg border px-4 py-4">
          <TextAnimate
            key={`${externalRound}-${round}`}
            variant="h5"
            weight="semibold"
            by={by}
            animation="slideUp"
            duration={0.5}
            startOnView={false}
          >
            {info.sample}
          </TextAnimate>
        </div>
      </CardContent>
    </Card>
  );
}

function ReplayablePacingCard() {
  const [round, setRound] = useState(0);

  return (
    <Card className="mx-auto w-full max-w-4xl">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <CardTitle>Delay &amp; Pacing</CardTitle>
            <CardDescription>
              Coordinate sequential reading order with delay and duration
              without altering text size.
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="xs"
            leftIcon={<RotateCcw aria-hidden="true" className="size-3" />}
            onClick={() => setRound((r) => r + 1)}
          >
            Replay pacing
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {PACING_PRESETS.map((item) => (
          <div
            key={item.label}
            className="border-line bg-inset flex flex-wrap items-center justify-between gap-4 rounded-lg border px-4 py-3"
          >
            <div className="flex items-center gap-2">
              <Badge variant="surface" size="xs">
                {item.label}
              </Badge>
              <Typography variant="fineprint" family="mono" color="subtle">
                {item.note}
              </Typography>
            </div>
            <TextAnimate
              key={`${item.label}-${round}`}
              variant="h6"
              weight="semibold"
              animation="blurInUp"
              by="word"
              delay={item.delay}
              duration={item.duration}
              startOnView={false}
            >
              Measured entrance cadence
            </TextAnimate>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function TextAnimateShowcase() {
  const [presetsRound, setPresetsRound] = useState(0);
  const [splitRound, setSplitRound] = useState(0);

  return (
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
        <ReplayableAnimateHero />
      </Stage>

      <Stage
        category="Presets"
        subtitle="10 independent animation blocks"
        title="All 10 Entrance Choreography Presets"
        description="Every animation renders as its own dedicated block so you can inspect and replay each entrance independently or trigger all ten together."
        specs={["10 replay blocks", "fade / blur", "slide / scale"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4">
          <div className="flex justify-end">
            <Button
              variant="outline"
              size="xs"
              leftIcon={<RotateCcw aria-hidden="true" className="size-3" />}
              onClick={() => setPresetsRound((r) => r + 1)}
            >
              Replay all
            </Button>
          </div>
          <Matrix columns={2}>
            {ANIMATIONS.map((animation) => (
              <ReplayableAnimationCard
                key={animation}
                animation={animation}
                externalRound={presetsRound}
              />
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Granularity"
        subtitle="4 independent split blocks"
        title="Word, Character, Line & Text Modes"
        description="Each splitting mode is isolated in its own replayable card block to make stagger cadence easy to compare."
        specs={["word", "character", "line", "text"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4">
          <div className="flex justify-end">
            <Button
              variant="outline"
              size="xs"
              leftIcon={<RotateCcw aria-hidden="true" className="size-3" />}
              onClick={() => setSplitRound((r) => r + 1)}
            >
              Replay all
            </Button>
          </div>
          <Matrix columns={2}>
            {BY_MODES.map((by) => (
              <ReplayableSplitCard
                key={by}
                by={by}
                externalRound={splitRound}
              />
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Pacing"
        subtitle="Delay & duration"
        title="Delay & Pacing"
        description="Layer entrances sequentially using delay and duration offsets while keeping reduced-motion static rendering instant."
        specs={["delay", "duration", "reduced-motion"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <ReplayablePacingCard />
      </Stage>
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
      description="Tune entrance preset, segment splitting mode, stagger duration, and initial delay."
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
  render: () => <TextAnimateShowcase />,
});
