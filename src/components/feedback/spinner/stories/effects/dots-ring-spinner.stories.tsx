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

import { DotsRingSpinner } from "../../effects/dots-ring-spinner";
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
  { token: "xs", size: 16, dotSize: 3 },
  { token: "sm", size: 24, dotSize: 4 },
  { token: "md", size: 36, dotSize: 5 },
  { token: "lg", size: 48, dotSize: 6 },
  { token: "xl", size: 64, dotSize: 8 },
] as const;

const SPEED_OPTIONS = [
  { label: "Slow", duration: 2.6, note: "2.6s loop" },
  { label: "Default", duration: 1.4, note: "1.4s loop" },
  { label: "Fast", duration: 0.7, note: "0.7s loop" },
] as const;

const DEFAULT_COLOR: SpinnerEffectColor = COLORS[0] ?? "primary";

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "dots-ring-spinner"),
  component: DotsRingSpinner,
  tags: ["autodocs"],
  args: {
    size: 48,
    dotSize: 6,
    dotCount: 8,
    color: DEFAULT_COLOR,
    duration: 1.4,
    label: "Loading",
  },
  argTypes: {
    size: { control: { type: "range", min: 16, max: 96, step: 4 } },
    dotSize: { control: { type: "range", min: 2, max: 14, step: 1 } },
    dotCount: { control: { type: "range", min: 4, max: 16, step: 1 } },
    color: {
      control: "select",
      options: [...COLORS, "neutral", "muted", "current"],
    },
    duration: { control: { type: "range", min: 0.4, max: 4, step: 0.1 } },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="DotsRingSpinner"
      title="Interactive Playground"
      description="Configure ring diameter, dot diameter, radial dot count, semantic color role, and loop duration."
      specs={["polar transformOrigin", "staggered scale wave", "17 colors"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <DotsRingSpinner {...args} />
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
        title="Radial Orbital Dot Wave"
        description="Staggered scale and opacity keyframes travel evenly around any radial dot count."
        specs={["8 dots default", "48px ring", "1.4s loop"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="flex flex-wrap items-center justify-center gap-10 py-4">
          <DotsRingSpinner size={48} dotCount={6} color="primary" />
          <DotsRingSpinner size={48} dotCount={8} color="primary" />
          <DotsRingSpinner size={52} dotCount={12} dotSize={5} color="indigo" />
        </div>
      </Stage>

      <Stage
        category="Colors"
        subtitle="Full 17-role palette"
        title="All 17 Semantic & Categorical Roles"
        description="Inherits currentColor by default or binds directly to any semantic or categorical palette role."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>Color Role Matrix</CardTitle>
            <CardDescription>
              Consistent optical weight across both light and dark themes.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-6 py-6">
            {COLORS.map((role) => (
              <div key={role} className="flex w-20 flex-col items-center gap-2">
                <DotsRingSpinner size={36} dotSize={5} color={role} />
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
        description="Pair ring size and dotSize proportionally from compact badges to full-panel loaders."
        specs={["16px", "24px", "36px", "48px", "64px"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-wrap items-end justify-around gap-8 py-8">
            {SIZE_LADDER.map(({ token, size, dotSize }) => (
              <div key={token} className="flex flex-col items-center gap-3">
                <DotsRingSpinner size={size} dotSize={dotSize} color="cyan" />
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
        description="Control wave velocity via duration in seconds."
        specs={["slow 2.6s", "default 1.4s", "fast 0.7s"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {SPEED_OPTIONS.map(({ label, duration, note }) => (
            <Card key={label} className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <DotsRingSpinner size={44} duration={duration} color="teal" />
                <Badge variant="tint" color="teal" size="xs">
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
