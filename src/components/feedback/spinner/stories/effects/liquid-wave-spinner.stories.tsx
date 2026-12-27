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

import {
  LiquidWaveSpinner,
  type LiquidWaveSpinnerSize,
} from "../../effects/liquid-wave-spinner";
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

const SIZES: readonly LiquidWaveSpinnerSize[] = ["sm", "md", "lg"];

const CADENCE_OPTIONS = [
  { label: "Slow", interval: 3600, note: "3600ms morph" },
  { label: "Default", interval: 2200, note: "2200ms morph" },
  { label: "Fast", interval: 1000, note: "1000ms morph" },
] as const;

const DEFAULT_COLOR: SpinnerEffectColor = COLORS[0] ?? "primary";

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "liquid-wave-spinner"),
  component: LiquidWaveSpinner,
  tags: ["autodocs"],
  args: {
    size: "md",
    color: DEFAULT_COLOR,
    interval: 2200,
    hideText: false,
    label: "Loading",
  },
  argTypes: {
    size: { control: "inline-radio", options: [...SIZES] },
    color: {
      control: "select",
      options: [...COLORS, "neutral", "muted", "current"],
    },
    waveColor: {
      control: "select",
      options: [undefined, ...COLORS, "neutral", "muted", "current"],
    },
    interval: { control: { type: "range", min: 600, max: 5000, step: 200 } },
    hideText: { control: "boolean" },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="LiquidWaveSpinner"
      title="Interactive Playground"
      description="Circular fluid vessel with dual out-of-phase SVG wave paths and character-by-character status text morphing."
      specs={["dual wave layers", "TextMorph", "17 colors"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <LiquidWaveSpinner {...args} />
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
        title="Liquid Wave Orb with Text Morph"
        description="Foreground and background waves oscillate out of phase inside a clipped circular vessel."
        specs={["md 120px default", "2200ms text morph", "hideText option"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="flex flex-wrap items-center justify-center gap-12 py-4">
          <LiquidWaveSpinner size="md" color="primary" />
          <LiquidWaveSpinner size="sm" color="cyan" hideText />
        </div>
      </Stage>

      <Stage
        category="Colors"
        subtitle="Full 17-role palette"
        title="All 17 Semantic & Categorical Roles"
        description="Both translucent background and opaque foreground wave layers resolve from semantic CSS tokens."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>Color Role Matrix</CardTitle>
            <CardDescription>
              Use color or waveColor to tint the liquid fill across all 17
              roles.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-6 py-6">
            {COLORS.map((role) => (
              <div key={role} className="flex w-24 flex-col items-center gap-2">
                <LiquidWaveSpinner size="sm" color={role} hideText />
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
        subtitle="sm / md / lg presets"
        title="Vessel Size Ladder"
        description="Optical sizing scales SVG diameter, spacing, and morphing caption size together."
        specs={["sm 80px", "md 120px", "lg 160px"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-wrap items-end justify-around gap-8 py-8">
            {SIZES.map((size) => (
              <div key={size} className="flex flex-col items-center gap-3">
                <LiquidWaveSpinner size={size} color="teal" hideText />
                <Badge variant="surface" size="xs" className="font-mono">
                  {size}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Motion"
        subtitle="Text morph cadence"
        title="Morph Interval Cadence Comparison"
        description="Adjust interval in milliseconds to tune how quickly status phrases cycle below the vessel."
        specs={["3600ms", "2200ms", "1000ms"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {CADENCE_OPTIONS.map(({ label, interval, note }) => (
            <Card key={label} className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <LiquidWaveSpinner
                  size="sm"
                  color="emerald"
                  interval={interval}
                  words={["Syncing nodes...", "Verifying mesh...", "Ready"]}
                />
                <Badge variant="tint" color="emerald" size="xs">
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
