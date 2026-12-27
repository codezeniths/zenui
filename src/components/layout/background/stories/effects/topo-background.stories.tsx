import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { TopoBackground } from "../../effects/topo-background";
import { Typography } from "#components/primitives/typography";

const meta = preview.meta({
  ...title("layout", "background", "Effects", "topo-background"),
  component: TopoBackground,
  tags: ["autodocs"],
  args: {
    interval: 0.07,
    speed: 1,
    interactive: true,
    seed: 26,
    labels: true,
  },
  argTypes: {
    interval: { control: { type: "range", min: 0.03, max: 0.16, step: 0.01 } },
    speed: { control: { type: "range", min: 0, max: 3, step: 0.2 } },
    interactive: { control: "boolean" },
    seed: { control: { type: "number", min: 1, max: 999, step: 1 } },
    labels: { control: "boolean" },
    children: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="border-line overflow-hidden rounded-xl border">
      <TopoBackground {...args} className="h-96 min-h-0">
        <Card variant="elevated" className="relative max-w-md">
          <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
            <Badge variant="tint" color="primary" size="xs">
              topo-background
            </Badge>
            <Typography variant="h4" color="heading">
              Living contour map
            </Typography>
            <Typography variant="subtext" color="muted">
              Marching-squares terrain with elevation labels, cursor hills, and
              click ripples.
            </Typography>
          </CardContent>
        </Card>
      </TopoBackground>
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
        subtitle="2D canvas contour map"
        title="TopoBackground default hero"
        description="Deterministic seeded terrain drifts smoothly beneath centered copy, avoiding label collisions automatically."
        specs={["marching squares", "elevation labels", "cursor hill + ripple"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="border-line overflow-hidden rounded-xl border">
          <TopoBackground className="h-96 min-h-0" />
        </div>
      </Stage>

      <Stage
        category="Colors"
        subtitle="Inherits currentColor"
        title="Semantic foreground tinting"
        description="Apply any semantic text utility class to tint contour lines and elevation numerals."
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
              { label: "emerald", cls: "text-emerald" },
              { label: "cyan", cls: "text-cyan" },
            ] as const
          ).map((item) => (
            <div
              key={item.label}
              className="border-line overflow-hidden rounded-lg border"
            >
              <TopoBackground
                className={cn("h-44 min-h-0", item.cls)}
                interval={0.08}
                speed={0.6}
                labels={false}
              >
                <div className="relative flex h-full w-full items-end p-2">
                  <Badge variant="outline" size="xs">
                    {item.label}
                  </Badge>
                </div>
              </TopoBackground>
            </div>
          ))}
        </Matrix>
      </Stage>

      <Stage
        category="Density & Motion"
        subtitle="interval, labels & speed"
        title="Contour density and static mode"
        description="Lower interval values draw denser contour bands; set speed={0} and interactive={false} for a still survey map."
        specs={["interval", "labels", "speed", "interactive"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {[
            {
              label: "Dense labeled (0.045)",
              interval: 0.045,
              labels: true,
              speed: 1,
              interactive: true,
              seed: 12,
            },
            {
              label: "Standard (0.07)",
              interval: 0.07,
              labels: true,
              speed: 1,
              interactive: true,
              seed: 26,
            },
            {
              label: "Minimal static (0.12)",
              interval: 0.12,
              labels: false,
              speed: 0,
              interactive: false,
              seed: 44,
            },
          ].map((preset) => (
            <div
              key={preset.label}
              className="border-line overflow-hidden rounded-lg border"
            >
              <TopoBackground
                className="h-44 min-h-0"
                interval={preset.interval}
                labels={preset.labels}
                speed={preset.speed}
                interactive={preset.interactive}
                seed={preset.seed}
              >
                <div className="relative flex h-full w-full items-end p-2">
                  <Badge variant="tint" color="primary" size="xs">
                    {preset.label}
                  </Badge>
                </div>
              </TopoBackground>
            </div>
          ))}
        </Matrix>
      </Stage>
    </div>
  ),
});
