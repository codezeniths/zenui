import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { CanvasRevealEffect } from "../../effects/canvas-reveal-effect";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const meta = preview.meta({
  ...title("layout", "background", "Effects", "canvas-reveal-effect"),
  component: CanvasRevealEffect,
  tags: ["autodocs"],
  args: {
    animationSpeed: 0.6,
    dotSize: 3,
    totalSize: 4,
    showGradient: true,
    colors: [[0, 255, 255]],
    opacities: [0.3, 0.3, 0.3, 0.5, 0.5, 0.5, 0.8, 0.8, 0.8, 1],
  },
  argTypes: {
    animationSpeed: { control: { type: "range", min: 0.1, max: 5, step: 0.1 } },
    dotSize: { control: { type: "range", min: 1, max: 10, step: 1 } },
    totalSize: { control: { type: "range", min: 2, max: 16, step: 1 } },
    showGradient: { control: "boolean" },
    colors: { control: "object" },
    opacities: { control: "object" },
    containerClassName: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  tags: ["!test"],
  render: (args) => (
    <div className="bg-background border-line relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl border">
      <CanvasRevealEffect {...args} />
      <Card variant="elevated" className="relative max-w-md">
        <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
          <Badge variant="tint" color="cyan" size="xs">
            canvas-reveal-effect
          </Badge>
          <Typography variant="h4" color="heading">
            Dot-matrix GLSL3 reveal
          </Typography>
          <Typography variant="subtext" color="muted">
            Powered by React Three Fiber with custom shader blending and a
            reduced-motion freeze frame.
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
        subtitle="R3F shader backdrop"
        title="CanvasRevealEffect hero stage"
        description="A radial GLSL3 reveal expands across a shimmering dot matrix beneath foreground display copy."
        specs={["React Three Fiber", "GLSL3", "reduced-motion freeze"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="bg-background border-line relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border">
          <CanvasRevealEffect
            animationSpeed={0.8}
            colors={[
              [56, 189, 248],
              [129, 140, 248],
            ]}
          />
          <div className="relative flex max-w-md flex-col items-center gap-2 px-6 text-center">
            <Badge variant="tint" color="cyan" size="xs">
              Shader
            </Badge>
            <Typography variant="h2" color="heading">
              GPU dot reveal
            </Typography>
            <Typography variant="lead" color="muted">
              Smooth blended dot matrices with an optional bottom gradient fade.
            </Typography>
          </div>
        </div>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="Multi-stop color triplets"
        title="Shader palette presets"
        description="Provide one, two, or three RGB triplets (0–255) to blend across the shader grid."
        specs={["1, 2, or 3 colors", "uniform3fv"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {[
            {
              label: "Single (Cyan)",
              colors: [[0, 255, 255]],
            },
            {
              label: "Dual (Indigo / Violet)",
              colors: [
                [99, 102, 241],
                [168, 85, 247],
              ],
            },
            {
              label: "Triple (Emerald / Teal / Cyan)",
              colors: [
                [16, 185, 129],
                [20, 184, 166],
                [6, 182, 212],
              ],
            },
          ].map((preset) => (
            <div
              key={preset.label}
              className="bg-background border-line relative h-44 overflow-hidden rounded-lg border"
            >
              <CanvasRevealEffect animationSpeed={0.9} colors={preset.colors} />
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
        category="Density & Fade"
        subtitle="dotSize, totalSize & showGradient"
        title="Matrix geometry comparison"
        description="Tune dot size, cell spacing, and vertical gradient overlay to match hero or card backdrops."
        specs={["dotSize", "totalSize", "showGradient"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <div className="bg-background border-line relative h-44 overflow-hidden rounded-lg border">
            <CanvasRevealEffect
              dotSize={2}
              totalSize={6}
              animationSpeed={1.2}
              showGradient
            />
            <div className="relative flex h-full items-end p-2">
              <Badge variant="tint" color="primary" size="xs">
                Fine with gradient fade
              </Badge>
            </div>
          </div>
          <div className="bg-background border-line relative h-44 overflow-hidden rounded-lg border">
            <CanvasRevealEffect
              dotSize={5}
              totalSize={8}
              animationSpeed={1.2}
              showGradient={false}
            />
            <div className="relative flex h-full items-end p-2">
              <Badge variant="outline" size="xs">
                Coarse without fade
              </Badge>
            </div>
          </div>
        </Matrix>
      </Stage>
    </div>
  ),
});
