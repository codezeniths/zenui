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
  DIA_TEXT_REVEAL_NAV_PRESETS,
  DIA_TEXT_REVEAL_PRESETS,
  DIA_TEXT_REVEAL_ROLE_PRESETS,
  DiaTextReveal,
  type DiaTextRevealPreset,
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

type NavPreset = (typeof DIA_TEXT_REVEAL_NAV_PRESETS)[number];

const NAV_META: Record<
  NavPreset,
  { phrase: string; stops: string; swatches: readonly string[] }
> = {
  twilight: {
    phrase: "Dusk horizon",
    stops: "primary → violet → info",
    swatches: [
      "size-1.5 rounded-full bg-primary",
      "size-1.5 rounded-full bg-violet",
      "size-1.5 rounded-full bg-info",
    ],
  },
  horizon: {
    phrase: "Open sky",
    stops: "primary → info → cyan",
    swatches: [
      "size-1.5 rounded-full bg-primary",
      "size-1.5 rounded-full bg-info",
      "size-1.5 rounded-full bg-cyan",
    ],
  },
  breeze: {
    phrase: "Coastal mist",
    stops: "info → cyan → teal",
    swatches: [
      "size-1.5 rounded-full bg-info",
      "size-1.5 rounded-full bg-cyan",
      "size-1.5 rounded-full bg-teal",
    ],
  },
  vernal: {
    phrase: "Spring canopy",
    stops: "emerald → teal → cyan",
    swatches: [
      "size-1.5 rounded-full bg-emerald",
      "size-1.5 rounded-full bg-teal",
      "size-1.5 rounded-full bg-cyan",
    ],
  },
  orchard: {
    phrase: "Late harvest",
    stops: "gold → olive → emerald",
    swatches: [
      "size-1.5 rounded-full bg-gold",
      "size-1.5 rounded-full bg-olive",
      "size-1.5 rounded-full bg-emerald",
    ],
  },
  ember: {
    phrase: "Warm ember",
    stops: "amber → orange → rose",
    swatches: [
      "size-1.5 rounded-full bg-amber",
      "size-1.5 rounded-full bg-orange",
      "size-1.5 rounded-full bg-rose",
    ],
  },
  prism: {
    phrase: "Refracted light",
    stops: "indigo → violet → fuchsia",
    swatches: [
      "size-1.5 rounded-full bg-indigo",
      "size-1.5 rounded-full bg-violet",
      "size-1.5 rounded-full bg-fuchsia",
    ],
  },
  spectrum: {
    phrase: "Full spectrum",
    stops: "info → violet → fuchsia → rose",
    swatches: [
      "size-1.5 rounded-full bg-info",
      "size-1.5 rounded-full bg-violet",
      "size-1.5 rounded-full bg-fuchsia",
      "size-1.5 rounded-full bg-rose",
    ],
  },
};

function ReplayableDiaStage({
  preset = "primary",
  duration = 1.5,
  delay = 0,
  text = "Revealed with clarity",
  repeat = false,
  fixedWidth = false,
  variant = "display",
}: {
  preset?: DiaTextRevealPreset;
  duration?: number;
  delay?: number;
  text?: string | string[];
  repeat?: boolean;
  fixedWidth?: boolean;
  variant?: (typeof VARIANTS)[number];
}) {
  const [round, setRound] = useState(0);
  return (
    <div className="flex flex-col items-center gap-4">
      <DiaTextReveal
        key={round}
        variant={variant}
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

function ReplayableNavCard({
  preset,
  externalRound,
}: {
  preset: NavPreset;
  externalRound: number;
}) {
  const [round, setRound] = useState(0);
  const info = NAV_META[preset];

  return (
    <Card className="h-full">
      <CardContent className="flex flex-col items-start gap-3 py-5">
        <div className="flex w-full items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge variant="surface" size="xs">
              {preset}
            </Badge>
            <div className="flex items-center gap-1" aria-hidden="true">
              {info.swatches.map((swatch) => (
                <div key={swatch} className={swatch} />
              ))}
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={`Replay ${preset} gradient reveal`}
            onClick={() => setRound((r) => r + 1)}
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
          </Button>
        </div>
        <DiaTextReveal
          key={`${externalRound}-${round}`}
          variant="h4"
          weight="bold"
          preset={preset}
          text={info.phrase}
          startOnView={false}
        />
        <Typography variant="fineprint" family="mono" color="subtle">
          {info.stops}
        </Typography>
      </CardContent>
    </Card>
  );
}

function ReplayableRoleCard({
  role,
  externalRound,
}: {
  role: (typeof DIA_TEXT_REVEAL_ROLE_PRESETS)[number];
  externalRound: number;
}) {
  const [round, setRound] = useState(0);

  return (
    <Card className="h-full">
      <CardContent className="flex flex-col items-start gap-2.5 py-5">
        <div className="flex w-full items-center justify-between gap-2">
          <Badge variant="tint" color={role} size="xs">
            {role}
          </Badge>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={`Replay ${role} reveal`}
            onClick={() => setRound((r) => r + 1)}
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
          </Button>
        </div>
        <DiaTextReveal
          key={`${externalRound}-${round}`}
          variant="h5"
          weight="bold"
          preset={role}
          text="Reveal sweep"
          startOnView={false}
        />
      </CardContent>
    </Card>
  );
}

function ReplayableDurationRow({
  duration,
  externalRound,
}: {
  duration: number;
  externalRound: number;
}) {
  const [round, setRound] = useState(0);

  return (
    <div className="border-line bg-inset flex items-center justify-between gap-4 rounded-lg border px-4 py-3">
      <Badge variant="surface" size="xs" className="font-mono">
        {duration}s
      </Badge>
      <DiaTextReveal
        key={`${externalRound}-${round}`}
        variant="h6"
        weight="bold"
        preset="indigo"
        duration={duration}
        text="Timed reveal"
        startOnView={false}
      />
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label={`Replay ${duration}s reveal`}
        onClick={() => setRound((r) => r + 1)}
      >
        <RotateCcw aria-hidden="true" className="size-3.5" />
      </Button>
    </div>
  );
}

function DiaShowcase() {
  const [navRound, setNavRound] = useState(0);
  const [roleRound, setRoleRound] = useState(0);
  const [durationRound, setDurationRound] = useState(0);

  return (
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
        <ReplayableDiaStage variant="display" />
      </Stage>

      <Stage
        category="Navigation"
        subtitle="8 nav-progress gradients"
        title="Navigation Progress Gradients"
        description="Replay any individual gradient band sweep or trigger all eight navigation-progress blends together."
        specs={["2x4 matrix", "individual replay", "replay all"]}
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
              onClick={() => setNavRound((r) => r + 1)}
            >
              Replay all
            </Button>
          </div>
          <Matrix columns={4}>
            {DIA_TEXT_REVEAL_NAV_PRESETS.map((preset) => (
              <ReplayableNavCard
                key={preset}
                preset={preset}
                externalRound={navRound}
              />
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Gradient Band Presets"
        description="Each role builds a multi-stop travelling band strictly from semantic and categorical CSS tokens. Click any card button to replay it."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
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
              onClick={() => setRoleRound((r) => r + 1)}
            >
              Replay all
            </Button>
          </div>
          <Matrix columns={4}>
            {DIA_TEXT_REVEAL_ROLE_PRESETS.map((role) => (
              <ReplayableRoleCard
                key={role}
                role={role}
                externalRound={roleRound}
              />
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Timing & Cycling"
        subtitle="Duration & phrase cycling"
        title="Timing & Phrase Cycling"
        description="Compare fast, balanced, and deliberate sweeps alongside repeating phrase cycling with fixedWidth lock."
        specs={["0.8s–2.5s", "repeat", "fixedWidth"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <CardTitle>Duration Comparisons</CardTitle>
                  <CardDescription>
                    Control sweep pacing independently of delay.
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="xs"
                  leftIcon={<RotateCcw aria-hidden="true" className="size-3" />}
                  onClick={() => setDurationRound((r) => r + 1)}
                >
                  Replay all
                </Button>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {DURATIONS.map((duration) => (
                <ReplayableDurationRow
                  key={duration}
                  duration={duration}
                  externalRound={durationRound}
                />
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
            <CardContent className="flex flex-col items-center justify-center py-6">
              <ReplayableDiaStage
                variant="h3"
                preset="emerald"
                text={["Composable", "Accessible", "Predictable"]}
                repeat
                fixedWidth
              />
            </CardContent>
          </Card>
        </div>
      </Stage>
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
      description="Tune the travelling gradient band across all 25 presets, base ink token, sweep duration, delay, cycling repeat behavior, and layout width lock."
      specs={["17 role presets", "8 nav presets", "reduced-motion safe"]}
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
  render: () => <DiaShowcase />,
});
