import { Card, CardContent } from "#components/panels/card";
import {
  GridPattern,
  type GridPatternVariant,
} from "../../effects/grid-pattern";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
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

const SAMPLE_SQUARES: Array<[number, number]> = [
  [1, 1],
  [3, 2],
  [5, 1],
  [7, 3],
  [2, 4],
];

const meta = preview.meta({
  ...title("layout", "background", "Effects", "grid-pattern"),
  component: GridPattern,
  tags: ["autodocs"],
  args: {
    width: 40,
    height: 40,
    x: -1,
    y: -1,
    dashed: false,
    strokeDasharray: "0",
    variant: "primary",
    fade: "radial",
    squares: SAMPLE_SQUARES,
  },
  argTypes: {
    width: { control: { type: "range", min: 16, max: 96, step: 4 } },
    height: { control: { type: "range", min: 16, max: 96, step: 4 } },
    x: { control: { type: "number", min: -40, max: 40, step: 1 } },
    y: { control: { type: "number", min: -40, max: 40, step: 1 } },
    dashed: { control: "boolean" },
    strokeDasharray: { control: "text" },
    variant: { control: "select", options: [...VARIANTS] },
    fade: { control: "select", options: [...FADES] },
    squares: { control: "object" },
    lineClassName: { control: "text" },
    squaresClassName: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="bg-background border-line relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl border">
      <GridPattern {...args} />
      <Card variant="elevated" className="relative max-w-md">
        <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
          <Badge variant="tint" color="primary" size="xs">
            grid-pattern
          </Badge>
          <Typography variant="h4" color="heading">
            Architectural grid
          </Typography>
          <Typography variant="subtext" color="muted">
            Static SVG coordinate grid with dashed stroke support, highlight
            cells, and directional edge masks.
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
        title="GridPattern hero stage"
        description="Highlight cells anchor editorial composition while foreground copy stays crisp and legible."
        specs={["SVG pattern", "dashed option", "highlight squares"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="bg-background border-line relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border">
          <GridPattern
            variant="primary"
            fade="radial"
            squares={[
              [2, 1],
              [5, 2],
              [8, 1],
              [10, 3],
              [4, 4],
            ]}
          />
          <div className="relative flex max-w-lg flex-col items-center gap-3 px-6 text-center">
            <Badge variant="tint" color="primary" size="xs">
              Static SVG
            </Badge>
            <Typography variant="h2" color="heading">
              Structure by design
            </Typography>
            <Typography variant="lead" color="muted">
              Zero runtime animation overhead with full semantic theme fidelity.
            </Typography>
          </div>
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Semantic role matrix"
        title="All 7 grid variants"
        description="Every variant maps resting lines and highlighted cells to token-backed CSS rules."
        specs={["7 variants"]}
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
              <GridPattern
                variant={variant}
                width={28}
                height={28}
                fade="edges"
                squares={[
                  [1, 1],
                  [3, 2],
                ]}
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
        category="Strokes & Masks"
        subtitle="Dashed & directional fades"
        title="Stroke styles and fade masks"
        description="Compare solid, dashed, custom dasharray, and radial/edge masking."
        specs={["dashed", "strokeDasharray", "fade"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={4}>
          {[
            {
              label: "Dashed · radial",
              dashed: true,
              strokeDasharray: "4 4",
              fade: "radial" as const,
            },
            {
              label: "Dash 2 6 · edges",
              dashed: false,
              strokeDasharray: "2 6",
              fade: "edges" as const,
            },
            {
              label: "Solid · top",
              dashed: false,
              strokeDasharray: "0",
              fade: "top" as const,
            },
            {
              label: "Solid · bottom",
              dashed: false,
              strokeDasharray: "0",
              fade: "bottom" as const,
            },
          ].map((preset) => (
            <div
              key={preset.label}
              className="bg-background border-line relative h-36 overflow-hidden rounded-lg border"
            >
              <GridPattern
                variant="cyan"
                width={32}
                height={32}
                dashed={preset.dashed}
                strokeDasharray={preset.strokeDasharray}
                fade={preset.fade}
              />
              <div className="relative flex h-full items-end p-2">
                <Badge variant="tint" color="cyan" size="xs">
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
