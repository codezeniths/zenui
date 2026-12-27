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
  OrbitalSpinner,
  type OrbitalSpinnerMessagePlacement,
} from "../../effects/orbital-spinner";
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

const PLACEMENTS: readonly OrbitalSpinnerMessagePlacement[] = [
  "top",
  "bottom",
  "left",
  "right",
];

const SIZE_LADDER = [
  { token: "xs", size: 24 },
  { token: "sm", size: 32 },
  { token: "md", size: 44 },
  { token: "lg", size: 56 },
  { token: "xl", size: 72 },
] as const;

const SPEED_OPTIONS = [
  { label: "Slow", speed: 2.4, note: "2.4s orbit" },
  { label: "Default", speed: 1.2, note: "1.2s orbit" },
  { label: "Fast", speed: 0.6, note: "0.6s orbit" },
] as const;

const DEFAULT_COLOR: SpinnerEffectColor = COLORS[0] ?? "primary";

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "orbital-spinner"),
  component: OrbitalSpinner,
  tags: ["autodocs"],
  args: {
    size: 56,
    strokeWidth: 2,
    color: DEFAULT_COLOR,
    message: "Syncing orbits...",
    messagePlacement: "bottom",
    speed: 1.2,
    label: "Loading",
  },
  argTypes: {
    size: { control: { type: "range", min: 20, max: 96, step: 4 } },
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
    message: { control: "text" },
    messagePlacement: { control: "inline-radio", options: [...PLACEMENTS] },
    speed: { control: { type: "range", min: 0.4, max: 4, step: 0.1 } },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="OrbitalSpinner"
      title="Interactive Playground"
      description="Tune orbital diameter, arc thickness, per-ring color roles, directional message placement, and cycle speed."
      specs={["3 planetary arcs", "4 placements", "17 colors"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <OrbitalSpinner {...args} />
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
        subtitle="Default appearance & placements"
        title="Planetary Orbital Arcs"
        description="Three counter-rotating arcs with directional message placement on top, bottom, left, or right."
        specs={["56px default", "1.2s base orbit", "4 placements"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={4}>
          {PLACEMENTS.map((placement) => (
            <Card key={placement} className="h-full">
              <CardContent className="flex flex-col items-center justify-center gap-4 py-6">
                <OrbitalSpinner
                  size={44}
                  color="primary"
                  message="Syncing"
                  messagePlacement={placement}
                />
                <Badge variant="surface" size="xs" className="font-mono">
                  {placement}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </Matrix>
      </Stage>

      <Stage
        category="Colors"
        subtitle="Full 17-role palette"
        title="All 17 Semantic & Categorical Roles"
        description="Color sets the outer arc and harmonizes the middle orbit, with independent innerColor control."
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
              multi-tone orbits.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-6 py-6">
            {COLORS.map((role) => (
              <div key={role} className="flex w-20 flex-col items-center gap-2">
                <OrbitalSpinner size={40} color={role} />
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
        description="Inner (16% inset) and core (32% inset) orbits remain proportionally spaced at every diameter."
        specs={["24px", "32px", "44px", "56px", "72px"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-wrap items-end justify-around gap-8 py-8">
            {SIZE_LADDER.map(({ token, size }) => (
              <div key={token} className="flex flex-col items-center gap-3">
                <OrbitalSpinner size={size} color="indigo" />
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
        description="Outer (1x), middle (1.5x), and inner (0.75x) orbits scale together with speed."
        specs={["slow 2.4s", "default 1.2s", "fast 0.6s"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {SPEED_OPTIONS.map(({ label, speed, note }) => (
            <Card key={label} className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <OrbitalSpinner size={48} speed={speed} color="cyan" />
                <Badge variant="tint" color="cyan" size="xs">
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
