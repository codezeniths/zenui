import {
  BackgroundRippleEffect,
  type RippleGridVariant,
} from "../../effects/background-ripple-effect";
import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const VARIANTS: readonly RippleGridVariant[] = [
  "default",
  "primary",
  "cyan",
  "violet",
];

const meta = preview.meta({
  ...title("layout", "background", "Effects", "background-ripple-effect"),
  component: BackgroundRippleEffect,
  tags: ["autodocs"],
  args: {
    rows: 7,
    cols: 16,
    cellSize: 48,
    variant: "primary",
  },
  argTypes: {
    rows: { control: { type: "range", min: 3, max: 14, step: 1 } },
    cols: { control: { type: "range", min: 4, max: 32, step: 1 } },
    cellSize: { control: { type: "range", min: 24, max: 80, step: 4 } },
    variant: { control: "select", options: [...VARIANTS] },
    borderColor: { control: "text" },
    fillColor: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="bg-background border-line relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl border">
      <BackgroundRippleEffect {...args} />
      <Card
        variant="elevated"
        className="pointer-events-none relative max-w-md"
      >
        <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
          <Badge variant="tint" color="primary" size="xs">
            background-ripple-effect
          </Badge>
          <Typography variant="h4" color="heading">
            Click any cell
          </Typography>
          <Typography variant="subtext" color="muted">
            Clicking a coordinate sends a harmonic shockwave outward through the
            matrix.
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
        subtitle="Interactive shockwave grid"
        title="BackgroundRippleEffect hero stage"
        description="A radial mask softens the perimeter while every cell reacts to click ripples and pointer hover."
        specs={[
          "pointer-down ripple",
          "var(--violet)",
          "prefers-reduced-motion",
        ]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="bg-background border-line relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border">
          <BackgroundRippleEffect
            rows={6}
            cols={18}
            cellSize={48}
            variant="violet"
          />
          <div className="pointer-events-none relative flex max-w-md flex-col items-center gap-2 px-6 text-center">
            <Badge variant="tint" color="violet" size="xs">
              Click anywhere
            </Badge>
            <Typography variant="h2" color="heading">
              Tactile surface depth
            </Typography>
            <Typography variant="lead" color="muted">
              Cells animate outward proportional to Euclidean distance from the
              impact coordinate.
            </Typography>
          </div>
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Semantic role tokens"
        title="Variant matrix"
        description="Four built-in variants powered by --control, --primary, --cyan, and --violet tokens."
        specs={["default", "primary", "cyan", "violet"]}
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
              <BackgroundRippleEffect
                variant={variant}
                rows={4}
                cols={10}
                cellSize={44}
              />
              <div className="pointer-events-none relative flex h-full items-end p-2">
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
        subtitle="Cell size & matrix scale"
        title="Grid density presets"
        description="Scale cell size and row/column dimensions to fit compact cards or wide hero sections."
        specs={["cellSize", "rows", "cols"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {[
            {
              label: "Fine (28px)",
              rows: 6,
              cols: 14,
              cellSize: 28,
              variant: "primary" as const,
            },
            {
              label: "Standard (48px)",
              rows: 4,
              cols: 8,
              cellSize: 48,
              variant: "cyan" as const,
            },
            {
              label: "Broad (64px)",
              rows: 3,
              cols: 6,
              cellSize: 64,
              variant: "violet" as const,
            },
          ].map((preset) => (
            <div
              key={preset.label}
              className="bg-background border-line relative h-40 overflow-hidden rounded-lg border"
            >
              <BackgroundRippleEffect
                rows={preset.rows}
                cols={preset.cols}
                cellSize={preset.cellSize}
                variant={preset.variant}
              />
              <div className="pointer-events-none relative flex h-full items-end p-2">
                <Badge variant="tint" color="primary" size="xs">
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
