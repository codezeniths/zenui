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

import { ConcentricSpinner } from "../../effects/concentric-spinner";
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

const SIZE_LADDER = [
  { token: "xs", px: 16 },
  { token: "sm", px: 24 },
  { token: "md", px: 36 },
  { token: "lg", px: 48 },
  { token: "xl", px: 64 },
] as const;

const SPEED_OPTIONS = [
  { label: "Slow", speed: 3.6, note: "3.6s cycle" },
  { label: "Default", speed: 2, note: "2.0s cycle" },
  { label: "Fast", speed: 0.9, note: "0.9s cycle" },
] as const;

const DEFAULT_COLOR: SpinnerEffectColor = COLORS[0] ?? "primary";

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "concentric-spinner"),
  component: ConcentricSpinner,
  tags: ["autodocs"],
  args: {
    size: 48,
    strokeWidth: 2.5,
    color: DEFAULT_COLOR,
    speed: 2,
    label: "Loading",
  },
  argTypes: {
    size: { control: { type: "range", min: 16, max: 96, step: 4 } },
    strokeWidth: { control: { type: "range", min: 1, max: 6, step: 0.5 } },
    color: {
      control: "select",
      options: [...COLORS, "neutral", "muted", "current"],
    },
    outerColor: {
      control: "select",
      options: [undefined, ...COLORS, "neutral", "muted", "current"],
    },
    middleColor: {
      control: "select",
      options: [undefined, ...COLORS, "neutral", "muted", "current"],
    },
    innerColor: {
      control: "select",
      options: [undefined, ...COLORS, "neutral", "muted", "current"],
    },
    speed: { control: { type: "range", min: 0.4, max: 5, step: 0.2 } },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="ConcentricSpinner"
      title="Interactive Playground"
      description="Tune diameter, stroke width, per-ring semantic color roles, harmonic cycle speed, and accessible label."
      specs={["3 counter-rotating rings", "harmonic ratios", "17 colors"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <ConcentricSpinner {...args} />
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
        subtitle="Default appearance"
        title="Gyro-Stabilized Concentric Rings"
        description="Outer, middle, and inner rings counter-rotate at 1x, 0.75x, and 0.5x cycle durations for a balanced focal point."
        specs={["48px default", "2.5px stroke", "2s cycle"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="flex flex-wrap items-center justify-center gap-10 py-4">
          <ConcentricSpinner size={56} color="primary" />
          <ConcentricSpinner
            size={56}
            outerColor="cyan"
            middleColor="indigo"
            innerColor="violet"
          />
        </div>
      </Stage>

      <Stage
        category="Colors"
        subtitle="Full 17-role palette"
        title="All 17 Semantic & Categorical Roles"
        description="Every role resolves cleanly in both light and dark modes with automatic harmonized middle-ring ink."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>Color Role Matrix</CardTitle>
            <CardDescription>
              Override outerColor, middleColor, and innerColor individually for
              multi-tone compositions.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-6 py-6">
            {COLORS.map((role) => (
              <div key={role} className="flex w-20 flex-col items-center gap-2">
                <ConcentricSpinner size={36} color={role} />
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
        description="Middle (68%) and inner (38%) ring diameters scale proportionally across compact and hero sizes."
        specs={["16px", "24px", "36px", "48px", "64px"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-wrap items-end justify-around gap-8 py-8">
            {SIZE_LADDER.map(({ token, px }) => (
              <div key={token} className="flex flex-col items-center gap-3">
                <ConcentricSpinner size={px} color="primary" />
                <Badge variant="surface" size="xs" className="font-mono">
                  {token} ({px}px)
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
        description="Adjust speed in seconds to match background telemetry syncs or urgent inline actions."
        specs={["slow 3.6s", "default 2.0s", "fast 0.9s"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {SPEED_OPTIONS.map(({ label, speed, note }) => (
            <Card key={label} className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <ConcentricSpinner size={44} speed={speed} color="indigo" />
                <Badge variant="tint" color="indigo" size="xs">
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
