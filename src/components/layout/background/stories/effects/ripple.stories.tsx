import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Ripple, type RippleVariant } from "../../effects/ripple";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const VARIANTS: readonly RippleVariant[] = [
  "primary",
  "secondary",
  "subtle",
  "foreground",
];

const meta = preview.meta({
  ...title("layout", "background", "Effects", "ripple"),
  component: Ripple,
  tags: ["autodocs"],
  args: {
    mainCircleSize: 180,
    mainCircleOpacity: 0.28,
    numCircles: 8,
    variant: "primary",
  },
  argTypes: {
    mainCircleSize: { control: { type: "range", min: 60, max: 320, step: 10 } },
    mainCircleOpacity: {
      control: { type: "range", min: 0.08, max: 0.6, step: 0.04 },
    },
    numCircles: { control: { type: "range", min: 2, max: 14, step: 1 } },
    variant: { control: "select", options: [...VARIANTS] },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="bg-background border-line relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl border">
      <Ripple {...args} />
      <Card variant="elevated" className="relative max-w-md">
        <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
          <Badge variant="tint" color="primary" size="xs">
            ripple
          </Badge>
          <Typography variant="h4" color="heading">
            Concentric acoustic waves
          </Typography>
          <Typography variant="subtext" color="muted">
            Pure CSS keyframe rings radiating softly from center with automatic
            reduced-motion suppression.
          </Typography>
        </CardContent>
      </Card>
    </div>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="Concentric CSS rings"
        title="Ripple hero stage"
        description="A calm radiating pulse frames central hero content without JavaScript frame loops."
        specs={["CSS keyframes", "memoized", "prefers-reduced-motion"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="bg-background border-line relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border">
          <Ripple mainCircleSize={120} numCircles={8} variant="primary" />
          <div className="relative flex max-w-md flex-col items-center gap-2 px-6 text-center">
            <Badge variant="tint" color="primary" size="xs">
              Acoustic
            </Badge>
            <Typography variant="h2" color="heading">
              Broadcast ready
            </Typography>
            <Typography variant="lead" color="muted">
              Smooth layered wave rings backed entirely by semantic CSS tokens.
            </Typography>
          </div>
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="All 4 semantic roles"
        title="Color variant matrix"
        description="Compare primary, secondary, subtle, and foreground acoustic ring palettes."
        specs={["4 variants"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          {VARIANTS.map((variant) => (
            <div
              key={variant}
              className="bg-background border-line relative h-44 overflow-hidden rounded-lg border"
            >
              <Ripple variant={variant} mainCircleSize={72} numCircles={6} />
              <div className="relative flex h-full items-end p-2">
                <Badge variant="outline" size="xs">
                  {variant}
                </Badge>
              </div>
            </div>
          ))}
        </Matrix>
      </Stage>

      <Stage
        category="Density"
        subtitle="Size, opacity & ring count"
        title="Wave geometry presets"
        description="Scale ring count and starting diameter to fit compact cards or full-bleed hero banners."
        specs={["mainCircleSize", "mainCircleOpacity", "numCircles"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {[
            {
              label: "Tight (56px · 5 rings)",
              size: 56,
              count: 5,
              opacity: 0.32,
            },
            {
              label: "Standard (96px · 7 rings)",
              size: 96,
              count: 7,
              opacity: 0.28,
            },
            {
              label: "Broad (140px · 10 rings)",
              size: 140,
              count: 10,
              opacity: 0.22,
            },
          ].map((preset) => (
            <div
              key={preset.label}
              className="bg-background border-line relative h-40 overflow-hidden rounded-lg border"
            >
              <Ripple
                variant="secondary"
                mainCircleSize={preset.size}
                numCircles={preset.count}
                mainCircleOpacity={preset.opacity}
              />
              <div className="relative flex h-full items-end p-2">
                <Badge variant="tint" color="secondary" size="xs">
                  {preset.label}
                </Badge>
              </div>
            </div>
          ))}
        </Matrix>
      </Stage>
    </div>
  ),
});
