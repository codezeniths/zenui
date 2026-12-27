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
  DIA_TEXT_REVEAL_PRESETS,
  DiaTextReveal,
} from "../../effects/dia-text-reveal";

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

const DURATIONS = [0.8, 1.5, 2.5] as const;

function ReplayableDiaStage({
  preset = "primary",
  duration = 1.5,
  delay = 0,
  text = "Revealed with clarity",
  repeat = false,
  fixedWidth = false,
}: {
  preset?: (typeof DIA_TEXT_REVEAL_PRESETS)[number];
  duration?: number;
  delay?: number;
  text?: string | string[];
  repeat?: boolean;
  fixedWidth?: boolean;
}) {
  const [round, setRound] = useState(0);
  return (
    <div className="flex flex-col items-center gap-4">
      <DiaTextReveal
        key={round}
        variant="h3"
        weight="bold"
        preset={preset}
        duration={duration}
        delay={delay}
        text={text}
        repeat={repeat}
        fixedWidth={fixedWidth}
        startOnView={false}
      />
      <Button
        variant="outline"
        size="xs"
        leftIcon={<RotateCcw aria-hidden="true" className="size-3" />}
        onClick={() => setRound((r) => r + 1)}
      >
        Replay sweep
      </Button>
    </div>
  );
}

const meta = preview.meta({
  ...title("primitives", "typography", "Effects", "dia-text-reveal"),
  component: DiaTextReveal,
  tags: ["autodocs"],
  args: {
    text: "Revealed with clarity",
    preset: "primary",
    textColor: "var(--foreground-emphasis)",
    duration: 1.5,
    delay: 0,
    repeat: false,
    repeatDelay: 0.5,
    startOnView: false,
    once: true,
    fixedWidth: false,
    variant: "h2",
  },
  argTypes: {
    text: { control: "text" },
    preset: { control: "select", options: DIA_TEXT_REVEAL_PRESETS },
    colors: { control: "object" },
    textColor: { control: "text" },
    duration: { control: { type: "number", min: 0.4, max: 4, step: 0.1 } },
    delay: { control: { type: "number", min: 0, max: 3, step: 0.1 } },
    repeat: { control: "boolean" },
    repeatDelay: { control: { type: "number", min: 0.1, max: 3, step: 0.1 } },
    startOnView: { control: "boolean" },
    once: { control: "boolean" },
    fixedWidth: { control: "boolean" },
    variant: { control: "select", options: VARIANTS },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="DiaTextReveal"
      title="Interactive Playground"
      description="Tune the travelling gradient band preset, base ink token, sweep duration, delay, cycling repeat behavior, and layout width lock."
      specs={["17 presets", "phrase cycling", "reduced-motion safe"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <DiaTextReveal {...args} weight="bold" />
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
        subtitle="Default sweep"
        title="Travelling Gradient Reveal"
        description="Sweeps a chromatic gradient band across letterforms before settling crisply on the revealed ink token."
        specs={["sweepEase", "1.5s default", "replayable"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <ReplayableDiaStage />
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Gradient Band Presets"
        description="Each preset builds a multi-stop travelling band strictly from semantic and categorical CSS variables."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={4}>
            {DIA_TEXT_REVEAL_PRESETS.map((preset) => (
              <Card key={preset} className="h-full">
                <CardContent className="flex flex-col items-start gap-2 py-5">
                  <Badge variant="subtle" color={preset} size="xs">
                    {preset}
                  </Badge>
                  <DiaTextReveal
                    variant="h5"
                    weight="bold"
                    preset={preset}
                    text="Reveal sweep"
                    startOnView={false}
                  />
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Timing & Cycling"
        subtitle="Duration, delay & repeat"
        title="Duration Ladder & Rotating Phrases"
        description="Compare fast, balanced, and deliberate sweeps alongside repeating phrase cycling with fixedWidth lock."
        specs={["0.8s–2.5s", "repeat", "fixedWidth"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Duration Comparisons</CardTitle>
              <CardDescription>
                Control sweep pacing independently of delay.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {DURATIONS.map((duration) => (
                <div
                  key={duration}
                  className="border-line bg-inset flex items-center justify-between gap-4 rounded-lg border px-4 py-3"
                >
                  <Badge variant="surface" size="xs" className="font-mono">
                    {duration}s
                  </Badge>
                  <DiaTextReveal
                    variant="h6"
                    weight="bold"
                    preset="indigo"
                    duration={duration}
                    text="Timed reveal"
                    startOnView={false}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cycling Phrases</CardTitle>
              <CardDescription>
                Pass a string array with repeat and fixedWidth to eliminate
                layout shift.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-start gap-4 py-4">
              <ReplayableDiaStage
                preset="emerald"
                text={["Composable", "Accessible", "Predictable"]}
                repeat
                fixedWidth
              />
            </CardContent>
          </Card>
        </div>
      </Stage>

      <Stage
        category="Scale"
        subtitle="Typography tiers"
        title="Display Through Caption Scale"
        description="Inherits fluid font sizing and vertical rhythm across every Typography tier."
        specs={["display–caption", "polymorphic"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-col gap-3 py-6">
            {(["display", "h2", "h4", "lead", "caption"] as const).map(
              (variant) => (
                <div
                  key={variant}
                  className="border-line flex items-baseline justify-between gap-4 border-b pb-3 last:border-b-0 last:pb-0"
                >
                  <DiaTextReveal
                    variant={variant}
                    weight={variant === "caption" ? "medium" : "bold"}
                    preset="violet"
                    text="Sweep typography"
                    startOnView={false}
                  />
                  <Typography variant="fineprint" family="mono" color="subtle">
                    {variant}
                  </Typography>
                </div>
              ),
            )}
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
});
