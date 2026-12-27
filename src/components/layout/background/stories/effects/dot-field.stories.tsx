import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { cn } from "#lib/cn";
import { DotField } from "../../effects/dot-field";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const meta = preview.meta({
  ...title("layout", "background", "Effects", "dot-field"),
  component: DotField,
  tags: ["autodocs"],
  args: {
    spacing: 16,
    interactive: true,
    seed: 7,
  },
  argTypes: {
    spacing: { control: { type: "range", min: 8, max: 36, step: 2 } },
    interactive: { control: "boolean" },
    seed: { control: { type: "number", min: 1, max: 999, step: 1 } },
    children: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="border-line overflow-hidden rounded-xl border">
      <DotField {...args} className="h-96 min-h-0">
        <Card variant="elevated" className="relative max-w-md">
          <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
            <Badge variant="tint" color="primary" size="xs">
              dot-field
            </Badge>
            <Typography variant="h4" color="heading">
              Halftone spring membrane
            </Typography>
            <Typography variant="subtext" color="muted">
              Powered by the shared DotFieldCanvas physics engine. Swipe fast to
              part the dots, click to send a shockwave.
            </Typography>
          </CardContent>
        </Card>
      </DotField>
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
        subtitle="Full-frame canvas membrane"
        title="DotField default hero"
        description="Built-in halftone membrane with default hero copy and smooth radial edge masking."
        specs={["shared DotFieldCanvas", "spring lattice", "shockwaves"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="border-line overflow-hidden rounded-xl border">
          <DotField className="h-96 min-h-0" />
        </div>
      </Stage>

      <Stage
        category="Colors"
        subtitle="Inherits currentColor"
        title="Semantic tint presets"
        description="Set any semantic text utility on DotField to tint the halftone dots dynamically."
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
              className="border-line overflow-hidden rounded-lg border"
            >
              <DotField className={cn("h-44 min-h-0", item.cls)} spacing={14}>
                <div className="relative flex h-full w-full items-end p-2">
                  <Badge variant="outline" size="xs">
                    {item.label}
                  </Badge>
                </div>
              </DotField>
            </div>
          ))}
        </Matrix>
      </Stage>

      <Stage
        category="Density & Seed"
        subtitle="spacing, seed & interactive"
        title="Grid density and interaction comparison"
        description="Lower spacing creates dense editorial halftones while higher spacing yields airy dot fields."
        specs={["spacing", "seed", "interactive"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {[
            {
              label: "Dense (10px · seed 11)",
              spacing: 10,
              seed: 11,
              interactive: true,
            },
            {
              label: "Standard (16px · seed 7)",
              spacing: 16,
              seed: 7,
              interactive: true,
            },
            {
              label: "Still wide (24px · static)",
              spacing: 24,
              seed: 42,
              interactive: false,
            },
          ].map((preset) => (
            <div
              key={preset.label}
              className="border-line overflow-hidden rounded-lg border"
            >
              <DotField
                className="h-44 min-h-0"
                spacing={preset.spacing}
                seed={preset.seed}
                interactive={preset.interactive}
              >
                <div className="relative flex h-full w-full items-end p-2">
                  <Badge variant="tint" color="primary" size="xs">
                    {preset.label}
                  </Badge>
                </div>
              </DotField>
            </div>
          ))}
        </Matrix>
      </Stage>
    </div>
  ),
});
