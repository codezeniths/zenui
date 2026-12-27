import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { AnimatedGridPattern } from "../../effects/animated-grid-pattern";
import { Badge } from "#components/primitives/badge";
import type { GridPatternVariant } from "../../effects/_shared/grid-variants";
import type { PatternFade } from "../../effects/_shared/fade-mask";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const VARIANTS: readonly GridPatternVariant[] = [
  "default",
  "subtle",
  "primary",
  "secondary",
  "muted",
  "cyan",
  "violet",
];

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
  ...title("layout", "background", "Effects", "animated-grid-pattern"),
  component: AnimatedGridPattern,
  tags: ["autodocs"],
  args: {
    width: 40,
    height: 40,
    x: -1,
    y: -1,
    strokeDasharray: "0",
    numSquares: 18,
    minDistance: 3,
    maxOpacity: 0.45,
    duration: 4,
    repeatDelay: 0.6,
    variant: "primary",
    fade: "radial",
  },
  argTypes: {
    width: { control: { type: "range", min: 16, max: 96, step: 4 } },
    height: { control: { type: "range", min: 16, max: 96, step: 4 } },
    x: { control: { type: "number", min: -40, max: 40, step: 1 } },
    y: { control: { type: "number", min: -40, max: 40, step: 1 } },
    strokeDasharray: { control: "text" },
    numSquares: { control: { type: "range", min: 1, max: 48, step: 1 } },
    minDistance: { control: { type: "range", min: 0, max: 8, step: 1 } },
    maxOpacity: { control: { type: "range", min: 0.1, max: 1, step: 0.05 } },
    duration: { control: { type: "range", min: 1, max: 10, step: 0.5 } },
    repeatDelay: { control: { type: "range", min: 0, max: 4, step: 0.2 } },
    variant: { control: "select", options: [...VARIANTS] },
    fade: { control: "select", options: [...FADES] },
    lineClassName: { control: "text" },
    squaresClassName: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="bg-background border-line relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl border">
      <AnimatedGridPattern {...args} />
      <Card variant="elevated" className="relative max-w-md">
        <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
          <Badge variant="tint" color="primary" size="xs">
            animated-grid-pattern
          </Badge>
          <Typography variant="h4" color="heading">
            Living coordinate matrix
          </Typography>
          <Typography variant="subtext" color="muted">
            Stochastic cells pulse across the grid while preserving distant
            spacing and reduced-motion stability.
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
        subtitle="Full-frame readability"
        title="AnimatedGridPattern hero backdrop"
        description="Foreground typography and elevated card content sit cleanly over softly pulsing semantic cells."
        specs={["SVG pattern", "motion.rect", "prefers-reduced-motion"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="bg-background border-line relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border">
          <AnimatedGridPattern
            variant="primary"
            fade="radial"
            numSquares={20}
          />
          <div className="relative flex max-w-lg flex-col items-center gap-3 px-6 text-center">
            <Badge variant="tint" color="primary" size="xs">
              Hero backdrop
            </Badge>
            <Typography variant="h2" color="heading">
              Signal without noise
            </Typography>
            <Typography variant="lead" color="muted">
              Calm ambient grid motion built strictly from semantic tokens.
            </Typography>
          </div>
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Semantic grid roles"
        title="Color variant matrix"
        description="All 7 token-backed variants drive resting grid lines and animated square fills via background.css."
        specs={["7 variants", "token-driven"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={4}>
          {VARIANTS.map((variant) => (
            <div
              key={variant}
              className="bg-background border-line relative h-36 overflow-hidden rounded-lg border"
            >
              <AnimatedGridPattern
                variant={variant}
                fade="radial"
                numSquares={8}
                width={28}
                height={28}
              />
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
        category="Masks & Density"
        subtitle="Fade directions & cadence"
        title="Fade mask and timing variants"
        description="Directional alpha masks pair with cell spacing, dashed strokes, and pulse duration."
        specs={["8 fade modes", "dashed strokes", "duration"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={4}>
          {(["radial", "edges", "top", "bottom"] as const).map((fade) => (
            <div
              key={fade}
              className="bg-background border-line relative h-36 overflow-hidden rounded-lg border"
            >
              <AnimatedGridPattern
                variant="cyan"
                fade={fade}
                width={32}
                height={32}
                numSquares={10}
                strokeDasharray="4 4"
              />
              <div className="relative flex h-full items-end p-2">
                <Badge variant="tint" color="cyan" size="xs">
                  fade: {fade}
                </Badge>
              </div>
            </div>
          ))}
        </Matrix>
      </Stage>

      <Stage
        category="Cadence"
        subtitle="Speed & density comparison"
        title="Motion speed and cell density"
        description="Compare calm low-density slow pulses against denser, faster telemetry grids."
        specs={["duration", "numSquares", "maxOpacity"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {[
            {
              label: "Calm (6s · 8 cells)",
              duration: 6,
              numSquares: 8,
              maxOpacity: 0.35,
              width: 48,
              variant: "subtle" as const,
            },
            {
              label: "Balanced (4s · 16 cells)",
              duration: 4,
              numSquares: 16,
              maxOpacity: 0.45,
              width: 36,
              variant: "primary" as const,
            },
            {
              label: "Energetic (2s · 28 cells)",
              duration: 2,
              numSquares: 28,
              maxOpacity: 0.65,
              width: 24,
              variant: "violet" as const,
            },
          ].map((preset) => (
            <div
              key={preset.label}
              className="bg-background border-line relative h-40 overflow-hidden rounded-lg border"
            >
              <AnimatedGridPattern
                variant={preset.variant}
                fade="edges"
                duration={preset.duration}
                numSquares={preset.numSquares}
                maxOpacity={preset.maxOpacity}
                width={preset.width}
                height={preset.width}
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
    </div>
  ),
});
