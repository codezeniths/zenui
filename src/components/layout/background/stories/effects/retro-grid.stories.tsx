import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import {
  RetroGrid,
  type RetroGridAnglePreset,
  type RetroGridVariant,
} from "../../effects/retro-grid";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const VARIANTS: readonly RetroGridVariant[] = [
  "default",
  "primary",
  "subtle",
  "cyan",
  "violet",
];

const ANGLE_PRESETS: readonly RetroGridAnglePreset[] = [
  "shallow",
  "standard",
  "steep",
  "extreme",
];

const meta = preview.meta({
  ...title("layout", "background", "Effects", "retro-grid"),
  component: RetroGrid,
  tags: ["autodocs"],
  args: {
    angle: 65,
    cellSize: 60,
    opacity: 0.65,
    variant: "primary",
    horizonGlow: true,
  },
  argTypes: {
    angle: { control: { type: "range", min: 15, max: 88, step: 1 } },
    anglePreset: { control: "select", options: [undefined, ...ANGLE_PRESETS] },
    cellSize: { control: { type: "range", min: 24, max: 120, step: 4 } },
    opacity: { control: { type: "range", min: 0.1, max: 1, step: 0.05 } },
    variant: { control: "select", options: [...VARIANTS] },
    horizonGlow: { control: "boolean" },
    lightLineColor: { control: "text" },
    darkLineColor: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  tags: ["!test"],
  render: (args) => (
    <div className="bg-background border-line relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl border">
      <RetroGrid {...args} />
      <Card variant="elevated" className="relative max-w-md">
        <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
          <Badge variant="tint" color="primary" size="xs">
            retro-grid
          </Badge>
          <Typography variant="h4" color="heading">
            Perspective horizon grid
          </Typography>
          <Typography variant="subtext" color="muted">
            Anti-aliased WebGL fragment shader with automatic CSS perspective
            fallback and reduced-motion freeze.
          </Typography>
        </CardContent>
      </Card>
    </div>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="Perspective horizon shader"
        title="RetroGrid hero stage"
        description="Scrolling vanishing-point grid pairs with ambient horizon glow beneath elevated foreground copy."
        specs={["WebGL shader", "CSS fallback", "LOD antialiasing"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="bg-background border-line relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border">
          <RetroGrid variant="primary" anglePreset="standard" opacity={0.75} />
          <div className="relative flex max-w-lg flex-col items-center gap-3 px-6 text-center">
            <Badge variant="tint" color="primary" size="xs">
              Shader + CSS
            </Badge>
            <Typography variant="h2" color="heading">
              Infinite perspective
            </Typography>
            <Typography variant="lead" color="muted">
              Smooth horizon compression without moiré artifacts.
            </Typography>
          </div>
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Semantic role tokens"
        title="Variant matrix"
        description="All 5 semantic grid variants adapt automatically across light and dark themes."
        specs={["5 variants"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {VARIANTS.map((variant) => (
            <div
              key={variant}
              className="bg-background border-line relative h-40 overflow-hidden rounded-lg border"
            >
              <RetroGrid variant={variant} opacity={0.7} cellSize={48} />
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
        category="Angles"
        subtitle="anglePreset comparison"
        title="Perspective tilt presets"
        description="Compare shallow (45°), standard (65°), steep (78°), and extreme (84°) horizon angles."
        specs={["4 angle presets", "horizonGlow"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={4}>
          {ANGLE_PRESETS.map((preset) => (
            <div
              key={preset}
              className="bg-background border-line relative h-36 overflow-hidden rounded-lg border"
            >
              <RetroGrid
                variant="cyan"
                anglePreset={preset}
                opacity={0.75}
                horizonGlow={preset !== "shallow"}
              />
              <div className="relative flex h-full items-end p-2">
                <Badge variant="tint" color="cyan" size="xs">
                  {preset}
                </Badge>
              </div>
            </div>
          ))}
        </Matrix>
      </Stage>
    </div>
  ),
});
