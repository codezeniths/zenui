import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { NoiseTexture } from "../../effects/noise-texture";
import type { PatternFade } from "../../effects/_shared/fade-mask";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const FADES: readonly PatternFade[] = [
  "none",
  "radial",
  "top",
  "bottom",
  "edges",
  "center",
  "horizontal",
  "vertical",
];

const meta = preview.meta({
  ...title("layout", "background", "Effects", "noise-texture"),
  component: NoiseTexture,
  tags: ["autodocs"],
  args: {
    frequency: 0.4,
    octaves: 6,
    slope: 0.15,
    noiseOpacity: 0.4,
    fade: "none",
  },
  argTypes: {
    frequency: { control: { type: "range", min: 0.1, max: 1.5, step: 0.05 } },
    octaves: { control: { type: "range", min: 1, max: 8, step: 1 } },
    slope: { control: { type: "range", min: 0.05, max: 0.8, step: 0.05 } },
    noiseOpacity: { control: { type: "range", min: 0.1, max: 1, step: 0.05 } },
    fade: { control: "select", options: [...FADES] },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="bg-section border-line relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl border">
      <NoiseTexture {...args} />
      <Card variant="elevated" className="relative max-w-md">
        <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
          <Badge variant="tint" color="primary" size="xs">
            noise-texture
          </Badge>
          <Typography variant="h4" color="heading">
            Procedural film grain
          </Typography>
          <Typography variant="subtext" color="muted">
            Zero-asset SVG feTurbulence filter adds subtle organic depth to flat
            surfaces.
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
        subtitle="Zero-asset SVG grain"
        title="NoiseTexture surface backdrop"
        description="Soft procedural grain breaks up flat fills and banding without loading raster images."
        specs={["feTurbulence", "monochrome", "zero runtime JS"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="bg-section border-line relative flex h-72 w-full items-center justify-center overflow-hidden rounded-xl border">
          <NoiseTexture frequency={0.55} noiseOpacity={0.55} slope={0.22} />
          <div className="relative flex max-w-md flex-col items-center gap-2 px-6 text-center">
            <Badge variant="tint" color="primary" size="xs">
              SVG Filter
            </Badge>
            <Typography variant="h2" color="heading">
              Tactile paper grain
            </Typography>
            <Typography variant="lead" color="muted">
              Resolution-independent grain layered cleanly over any surface
              token.
            </Typography>
          </div>
        </div>
      </Stage>

      <Stage
        category="Grain Tuning"
        subtitle="frequency, octaves & slope"
        title="Frequency and contrast presets"
        description="Lower frequency creates soft cloud grain; higher frequency produces crisp photographic film noise."
        specs={["frequency", "octaves", "slope"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {[
            {
              label: "Soft (0.2 · o=2)",
              frequency: 0.2,
              octaves: 2,
              slope: 0.2,
              noiseOpacity: 0.55,
            },
            {
              label: "Balanced (0.45 · o=5)",
              frequency: 0.45,
              octaves: 5,
              slope: 0.25,
              noiseOpacity: 0.6,
            },
            {
              label: "Crisp film (0.9 · o=6)",
              frequency: 0.9,
              octaves: 6,
              slope: 0.35,
              noiseOpacity: 0.7,
            },
          ].map((preset) => (
            <div
              key={preset.label}
              className="bg-section border-line relative h-40 overflow-hidden rounded-lg border"
            >
              <NoiseTexture
                frequency={preset.frequency}
                octaves={preset.octaves}
                slope={preset.slope}
                noiseOpacity={preset.noiseOpacity}
              />
              <div className="relative flex h-full items-end p-2">
                <Badge variant="outline" size="xs">
                  {preset.label}
                </Badge>
              </div>
            </div>
          ))}
        </Matrix>
      </Stage>

      <Stage
        category="Masks"
        subtitle="Directional edge fades"
        title="Fade mask presets"
        description="Mask procedural grain smoothly into surrounding surfaces."
        specs={["8 fade modes"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={4}>
          {(["none", "radial", "edges", "bottom"] as const).map((fade) => (
            <div
              key={fade}
              className="bg-section border-line relative h-32 overflow-hidden rounded-lg border"
            >
              <NoiseTexture
                frequency={0.75}
                slope={0.3}
                noiseOpacity={0.65}
                fade={fade}
              />
              <div className="relative flex h-full items-end p-2">
                <Badge variant="tint" color="primary" size="xs">
                  fade: {fade}
                </Badge>
              </div>
            </div>
          ))}
        </Matrix>
      </Stage>
    </div>
  ),
});
