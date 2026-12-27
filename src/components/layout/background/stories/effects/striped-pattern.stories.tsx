import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import type { PatternFade } from "../../effects/_shared/fade-mask";
import preview from "#.storybook/preview";
import { StripedPattern } from "../../effects/striped-pattern";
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
  ...title("layout", "background", "Effects", "striped-pattern"),
  component: StripedPattern,
  tags: ["autodocs"],
  args: {
    direction: "left",
    width: 10,
    height: 10,
    fade: "edges",
  },
  argTypes: {
    direction: { control: "inline-radio", options: ["left", "right"] },
    width: { control: { type: "range", min: 6, max: 32, step: 2 } },
    height: { control: { type: "range", min: 6, max: 32, step: 2 } },
    fade: { control: "select", options: [...FADES] },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="bg-background border-line relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl border">
      <StripedPattern {...args} />
      <Card variant="elevated" className="relative max-w-md">
        <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
          <Badge variant="tint" color="primary" size="xs">
            striped-pattern
          </Badge>
          <Typography variant="h4" color="heading">
            Diagonal hatched lines
          </Typography>
          <Typography variant="subtext" color="muted">
            Crisp repeating SVG hatching with left/right direction toggle and
            directional edge fade masks.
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
        subtitle="Editorial diagonal hatch"
        title="StripedPattern hero stage"
        description="Hairline diagonal stripes introduce subtle texture without reducing foreground readability."
        specs={["SVG repeat tile", "left / right", "8 fade modes"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="bg-background border-line relative flex h-72 w-full items-center justify-center overflow-hidden rounded-xl border">
          <StripedPattern
            direction="left"
            fade="edges"
            width={12}
            height={12}
          />
          <div className="relative flex max-w-md flex-col items-center gap-2 px-6 text-center">
            <Badge variant="tint" color="primary" size="xs">
              Static SVG
            </Badge>
            <Typography variant="h2" color="heading">
              Drafting precision
            </Typography>
            <Typography variant="lead" color="muted">
              Ideal for placeholder bands, dividers, and subtle hero sections.
            </Typography>
          </div>
        </div>
      </Stage>

      <Stage
        category="Direction & Density"
        subtitle="left vs right & tile size"
        title="Hatch direction and spacing presets"
        description="Combine diagonal direction with tile width and height."
        specs={["direction", "width / height"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={4}>
          {[
            { label: "Left · 8px", direction: "left" as const, size: 8 },
            { label: "Left · 16px", direction: "left" as const, size: 16 },
            { label: "Right · 8px", direction: "right" as const, size: 8 },
            { label: "Right · 16px", direction: "right" as const, size: 16 },
          ].map((preset) => (
            <div
              key={preset.label}
              className="bg-background border-line relative h-36 overflow-hidden rounded-lg border"
            >
              <StripedPattern
                direction={preset.direction}
                width={preset.size}
                height={preset.size}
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
        subtitle="Directional fades"
        title="Fade mask presets"
        description="Softly blend striped bands into adjacent surfaces."
        specs={["fade"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={4}>
          {(["none", "radial", "horizontal", "vertical"] as const).map(
            (fade) => (
              <div
                key={fade}
                className="bg-background border-line relative h-32 overflow-hidden rounded-lg border"
              >
                <StripedPattern
                  direction="right"
                  fade={fade}
                  width={10}
                  height={10}
                />
                <div className="relative flex h-full items-end p-2">
                  <Badge variant="tint" color="primary" size="xs">
                    fade: {fade}
                  </Badge>
                </div>
              </div>
            ),
          )}
        </Matrix>
      </Stage>
    </div>
  ),
});
