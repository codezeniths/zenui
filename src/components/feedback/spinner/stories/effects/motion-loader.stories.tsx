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
  MotionLoader,
  type MotionLoaderVariant,
} from "../../effects/motion-loader";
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

const VARIANTS: readonly MotionLoaderVariant[] = [
  "spinner",
  "dots",
  "bars",
  "dot-matrix",
  "dither",
  "ascii",
  "ascii-line",
  "ascii-braille",
  "ascii-blocks",
  "ascii-bounce",
  "morph",
  "comet",
  "scramble",
  "metaballs",
  "newton",
  "helix",
  "percent",
];

const SIZE_LADDER = [
  { token: "xs", size: 16 },
  { token: "sm", size: 24 },
  { token: "md", size: 32 },
  { token: "lg", size: 44 },
  { token: "xl", size: 56 },
] as const;

const SPEED_OPTIONS = [
  { label: "Slow", speed: 2.2, note: "2.2s cycle" },
  { label: "Default", speed: 1, note: "1.0s cycle" },
  { label: "Fast", speed: 0.5, note: "0.5s cycle" },
] as const;

const DEFAULT_COLOR: SpinnerEffectColor = COLORS[0] ?? "primary";

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "motion-loader"),
  component: MotionLoader,
  tags: ["autodocs"],
  args: {
    variant: "helix",
    size: 36,
    speed: 1,
    color: DEFAULT_COLOR,
    scrambleText: "LOADING",
    label: "Loading",
  },
  argTypes: {
    variant: { control: "select", options: [...VARIANTS] },
    size: { control: { type: "range", min: 16, max: 80, step: 4 } },
    speed: { control: { type: "range", min: 0.3, max: 3, step: 0.1 } },
    color: {
      control: "select",
      options: [...COLORS, "neutral", "muted", "current"],
    },
    scrambleText: { control: "text" },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="MotionLoader"
      title="Interactive Playground"
      description="Explore all 17 procedural motion loaders with controls for variant, optical size, cycle speed, color role, and scramble target text."
      specs={["17 procedural modes", "prefers-reduced-motion", "17 colors"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <MotionLoader {...args} />
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Catalog"
        subtitle="17 procedural variants"
        title="Full MotionLoader Catalog"
        description="Includes geometric morphing, Bayer dithering, ASCII frames, text decryption, liquid metaballs, Newton cradle, double helix, and numeric progress."
        specs={["17 variants", "reduced-motion static"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={4}>
          {VARIANTS.map((variant) => (
            <Card key={variant} className="h-full">
              <CardContent className="flex flex-col items-center gap-3 py-5 text-center">
                <div className="flex h-12 items-center justify-center">
                  <MotionLoader variant={variant} size={32} color="primary" />
                </div>
                <Badge variant="surface" size="xs" className="font-mono">
                  {variant}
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
        description="Every procedural mode inherits currentColor resolved from the selected semantic or categorical role."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>Color Role Matrix</CardTitle>
            <CardDescription>
              Demonstrated with the comet variant across all 17 roles.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-6 py-6">
            {COLORS.map((role) => (
              <div key={role} className="flex w-20 flex-col items-center gap-2">
                <MotionLoader variant="comet" size={32} color={role} />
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
        description="All geometry scales proportionally from the single size pixel prop."
        specs={["16px", "24px", "32px", "44px", "56px"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-wrap items-end justify-around gap-8 py-8">
            {SIZE_LADDER.map(({ token, size }) => (
              <div key={token} className="flex flex-col items-center gap-3">
                <MotionLoader variant="helix" size={size} color="violet" />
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
        description="Scale animation loop speed and timer cadence uniformly with speed in seconds."
        specs={["slow 2.2s", "default 1.0s", "fast 0.5s"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {SPEED_OPTIONS.map(({ label, speed, note }) => (
            <Card key={label} className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <MotionLoader
                  variant="metaballs"
                  size={44}
                  speed={speed}
                  color="emerald"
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
