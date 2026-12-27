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
import { Typography } from "#components/primitives/typography";

import { type SparkPlayState, SparkSpinner } from "../../effects/spark-spinner";
import type { SpinnerEffectColor } from "../../effects/_shared/spinner-colors";

const COLORS: readonly SpinnerEffectColor[] = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
  "rose",
  "orange",
  "amber",
  "gold",
  "olive",
  "emerald",
  "teal",
  "cyan",
  "indigo",
  "violet",
  "fuchsia",
];

const PLAY_STATES: readonly SparkPlayState[] = ["running", "paused"];

const SIZE_LADDER = [
  { token: "xs", size: 16 },
  { token: "sm", size: 20 },
  { token: "md", size: 28 },
  { token: "lg", size: 40 },
  { token: "xl", size: 56 },
] as const;

const SPEED_OPTIONS = [
  { label: "Slow", duration: 2400, note: "2400ms loop" },
  { label: "Default", duration: 1400, note: "1400ms loop" },
  { label: "Fast", duration: 650, note: "650ms loop" },
] as const;

const DEFAULT_COLOR: SpinnerEffectColor = COLORS[0] ?? "primary";

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "spark-spinner"),
  component: SparkSpinner,
  tags: ["autodocs"],
  args: {
    size: 28,
    color: DEFAULT_COLOR,
    duration: 1400,
    playState: "running",
    label: "Loading",
  },
  argTypes: {
    size: { control: { type: "range", min: 14, max: 72, step: 2 } },
    color: {
      control: "select",
      options: [...COLORS, "neutral", "muted", "current"],
    },
    duration: { control: { type: "range", min: 400, max: 3600, step: 100 } },
    playState: { control: "inline-radio", options: [...PLAY_STATES] },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="SparkSpinner"
      title="Interactive Playground"
      description="Tune diameter, semantic color role, loop duration in milliseconds, and running/paused playback state driven by inherited CSS custom properties."
      specs={["8 flaring petals", "CSS var inheritance", "17 colors"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <SparkSpinner {...args} />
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
        subtitle="Default appearance & playState"
        title="Flaring Petal Starwave"
        description="Eight alternating petals flare and breathe while rotating smoothly. Toggle playState or honor prefers-reduced-motion to freeze."
        specs={["24px default", "1400ms default", "running / paused"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="flex flex-wrap items-center justify-center gap-12 py-4">
          <div className="flex flex-col items-center gap-3">
            <SparkSpinner size={40} color="primary" playState="running" />
            <Badge variant="tint" color="primary" size="xs">
              running
            </Badge>
          </div>
          <div className="flex flex-col items-center gap-3">
            <SparkSpinner size={40} color="primary" playState="paused" />
            <Badge variant="surface" size="xs">
              paused
            </Badge>
          </div>
        </div>
      </Stage>

      <Stage
        category="Colors"
        subtitle="Full 17-role palette"
        title="All 17 Semantic & Categorical Roles"
        description="Petals render with currentColor resolved from any semantic or categorical role token."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>Color Role Matrix</CardTitle>
            <CardDescription>
              High-contrast harmonic flaring across both light and dark modes.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-6 py-6">
            {COLORS.map((role) => (
              <div key={role} className="flex w-20 flex-col items-center gap-2">
                <SparkSpinner size={28} color={role} />
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {role}
                </Typography>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Sizes"
        subtitle="xs through xl ladder"
        title="Optical Size Ladder"
        description="Unit scalar --u scales petal width, offset, and length proportionally from --spinner-size."
        specs={["16px", "20px", "28px", "40px", "56px"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-wrap items-end justify-around gap-8 py-8">
            {SIZE_LADDER.map(({ token, size }) => (
              <div key={token} className="flex flex-col items-center gap-3">
                <SparkSpinner size={size} color="violet" />
                <Badge variant="surface" size="xs" className="font-mono">
                  {token} ({size}px)
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Motion"
        subtitle="Cadence comparison"
        title="Speed Cadence Comparison"
        description="Inherited --spinner-speed drives turn, flare, breathe, and arm stagger delay simultaneously."
        specs={["slow 2400ms", "default 1400ms", "fast 650ms"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {SPEED_OPTIONS.map(({ label, duration, note }) => (
            <Card key={label} className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <SparkSpinner size={36} duration={duration} color="fuchsia" />
                <Badge variant="tint" color="fuchsia" size="xs">
                  {label} · {note}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </Matrix>
      </Stage>
    </div>
  ),
});
