import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { BackgroundPaths } from "../../effects/background-paths";
import { Badge } from "#components/primitives/badge";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const meta = preview.meta({
  ...title("layout", "background", "Effects", "background-paths"),
  component: BackgroundPaths,
  tags: ["autodocs"],
  args: {
    count: 42,
    spread: 1,
    angle: -8,
    speed: 1,
    interactive: true,
  },
  argTypes: {
    count: { control: { type: "range", min: 6, max: 90, step: 3 } },
    spread: { control: { type: "range", min: 0.2, max: 2, step: 0.1 } },
    angle: { control: { type: "range", min: -45, max: 45, step: 1 } },
    speed: { control: { type: "range", min: 0, max: 4, step: 0.2 } },
    interactive: { control: "boolean" },
    children: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="border-line relative overflow-hidden rounded-xl border">
      <BackgroundPaths {...args} className="h-96 min-h-0">
        <Card variant="elevated" className="relative max-w-md">
          <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
            <Badge variant="tint" color="primary" size="xs">
              background-paths
            </Badge>
            <Typography variant="h4" color="heading">
              Flowing ribbon lines
            </Typography>
            <Typography variant="subtext" color="muted">
              Move the cursor across the frame to gently part the three canvas
              depth layers.
            </Typography>
          </CardContent>
        </Card>
      </BackgroundPaths>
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
        subtitle="Full-frame canvas ribbon"
        title="BackgroundPaths default hero"
        description="Built-in calm default typography layered over three depth-sorted ribbon planes that respond to cursor motion."
        specs={["2D canvas", "3 depth layers", "cursor parting"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="border-line overflow-hidden rounded-xl border">
          <BackgroundPaths className="h-96 min-h-0" />
        </div>
      </Stage>

      <Stage
        category="Colors"
        subtitle="Inherits currentColor"
        title="Semantic foreground tinting"
        description="Because the canvas paints with computed text color, any semantic text utility retints the ribbon automatically."
        specs={["currentColor", "theme-reactive"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={4}>
          {(
            [
              { label: "primary", cls: "text-primary" },
              { label: "secondary", cls: "text-secondary" },
              { label: "cyan", cls: "text-cyan" },
              { label: "violet", cls: "text-violet" },
            ] as const
          ).map((item) => (
            <div
              key={item.label}
              className="border-line relative overflow-hidden rounded-lg border"
            >
              <BackgroundPaths
                className={cn("h-44 min-h-0", item.cls)}
                count={24}
                speed={0.8}
              >
                <div className="relative flex h-full w-full items-end p-2">
                  <Badge variant="outline" size="xs">
                    {item.label}
                  </Badge>
                </div>
              </BackgroundPaths>
            </div>
          ))}
        </Matrix>
      </Stage>

      <Stage
        category="Geometry"
        subtitle="Angle, spread & density"
        title="Ribbon tilt and fan-out variants"
        description="Adjust angle, spread, and count to shift between quiet horizons and energetic sweeping arcs."
        specs={["angle", "spread", "count"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {[
            {
              label: "Angle -24° · Tight",
              angle: -24,
              spread: 0.55,
              count: 30,
            },
            { label: "Angle 0° · Wide", angle: 0, spread: 1.4, count: 48 },
            { label: "Angle +22° · Sparse", angle: 22, spread: 0.9, count: 18 },
          ].map((preset) => (
            <div
              key={preset.label}
              className="border-line relative overflow-hidden rounded-lg border"
            >
              <BackgroundPaths
                className="h-44 min-h-0"
                angle={preset.angle}
                spread={preset.spread}
                count={preset.count}
              >
                <div className="relative flex h-full w-full items-end p-2">
                  <Badge variant="tint" color="primary" size="xs">
                    {preset.label}
                  </Badge>
                </div>
              </BackgroundPaths>
            </div>
          ))}
        </Matrix>
      </Stage>

      <Stage
        category="Motion"
        subtitle="Speed & interaction"
        title="Still vs flowing comparison"
        description="Set speed={0} and interactive={false} for a completely static decorative frame."
        specs={["speed", "interactive"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <div className="border-line overflow-hidden rounded-lg border">
            <BackgroundPaths
              className="h-44 min-h-0"
              speed={0}
              interactive={false}
              count={30}
            >
              <Badge variant="outline" size="xs">
                Static (speed: 0 · interactive: false)
              </Badge>
            </BackgroundPaths>
          </div>
          <div className="border-line overflow-hidden rounded-lg border">
            <BackgroundPaths
              className="h-44 min-h-0"
              speed={2.2}
              interactive
              count={36}
            >
              <Badge variant="tint" color="cyan" size="xs">
                Fast interactive (speed: 2.2)
              </Badge>
            </BackgroundPaths>
          </div>
        </Matrix>
      </Stage>
    </div>
  ),
});
