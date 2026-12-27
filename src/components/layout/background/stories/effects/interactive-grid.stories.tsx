import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import type { GridPatternVariant } from "../../effects/_shared/grid-variants";
import { InteractiveGridPattern } from "../../effects/interactive-grid";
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
  ...title("layout", "background", "Effects", "interactive-grid"),
  component: InteractiveGridPattern,
  tags: ["autodocs"],
  args: {
    width: 40,
    height: 40,
    x: 0,
    y: 0,
    variant: "primary",
    fade: "radial",
  },
  argTypes: {
    width: { control: { type: "range", min: 20, max: 80, step: 4 } },
    height: { control: { type: "range", min: 20, max: 80, step: 4 } },
    x: { control: { type: "number", min: -40, max: 40, step: 1 } },
    y: { control: { type: "number", min: -40, max: 40, step: 1 } },
    squares: { control: "object" },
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
      <InteractiveGridPattern {...args} />
      <Card
        variant="elevated"
        className="pointer-events-none relative max-w-md"
      >
        <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
          <Badge variant="tint" color="primary" size="xs">
            interactive-grid
          </Badge>
          <Typography variant="h4" color="heading">
            Hover across the grid
          </Typography>
          <Typography variant="subtext" color="muted">
            Cells illuminate instantly under the pointer and fade smoothly back
            to rest.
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
        subtitle="Pointer hover illumination"
        title="InteractiveGridPattern hero stage"
        description="Dynamic ResizeObserver sizing fills any container cleanly with pure CSS hover transitions."
        specs={["ResizeObserver", "CSS hover trail", "reduced-motion"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="bg-background border-line relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border">
          <InteractiveGridPattern variant="cyan" fade="radial" />
          <div className="pointer-events-none relative flex max-w-md flex-col items-center gap-2 px-6 text-center">
            <Badge variant="tint" color="cyan" size="xs">
              Move pointer
            </Badge>
            <Typography variant="h2" color="heading">
              Responsive geometry
            </Typography>
            <Typography variant="lead" color="muted">
              Fast enter, slow decay cell illumination without JavaScript mouse
              state churn.
            </Typography>
          </div>
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="All 7 semantic roles"
        title="Hover illumination variant matrix"
        description="Hover each tile to inspect its semantic stroke and fill illumination."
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
              <InteractiveGridPattern
                variant={variant}
                fade="edges"
                width={28}
                height={28}
                squares={[10, 6]}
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
        category="Density & Masks"
        subtitle="Fixed cells & directional fades"
        title="Cell sizing and fade presets"
        description="Pass fixed [cols, rows] or let ResizeObserver compute exact cell counts automatically."
        specs={["squares", "fade", "width / height"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {[
            {
              label: "Fine 24px · radial",
              width: 24,
              fade: "radial" as const,
              variant: "violet" as const,
            },
            {
              label: "Standard 40px · edges",
              width: 40,
              fade: "edges" as const,
              variant: "primary" as const,
            },
            {
              label: "Wide 60px · bottom",
              width: 60,
              fade: "bottom" as const,
              variant: "secondary" as const,
            },
          ].map((preset) => (
            <div
              key={preset.label}
              className="bg-background border-line relative h-40 overflow-hidden rounded-lg border"
            >
              <InteractiveGridPattern
                variant={preset.variant}
                fade={preset.fade}
                width={preset.width}
                height={preset.width}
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
