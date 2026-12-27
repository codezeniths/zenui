import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { DotPattern } from "../../effects/dot-pattern";
import { LiquidGlass } from "../../effects/liquid-glass";
import preview from "#.storybook/preview";
import { StripedPattern } from "../../effects/striped-pattern";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const meta = preview.meta({
  ...title("layout", "background", "Effects", "liquid-glass"),
  component: LiquidGlass,
  tags: ["autodocs"],
  args: {
    radius: 28,
    bevelDepth: 14,
    scale: 48,
    aberration: 4,
    frost: 0.4,
    tint: 0.12,
  },
  argTypes: {
    radius: { control: { type: "range", min: 0, max: 999, step: 4 } },
    bevelDepth: { control: { type: "range", min: 2, max: 40, step: 2 } },
    scale: { control: { type: "range", min: 0, max: 96, step: 4 } },
    aberration: { control: { type: "range", min: 0, max: 16, step: 1 } },
    frost: { control: { type: "range", min: 0, max: 6, step: 0.2 } },
    tint: { control: { type: "range", min: 0, max: 0.6, step: 0.04 } },
    contentClassName: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="bg-background border-line relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl border">
      <DotPattern variant="primary" width={20} height={20} cr={2} />
      <LiquidGlass
        {...args}
        className="border-line relative flex items-center justify-center border px-8 py-5"
      >
        <div className="flex flex-col items-center gap-1 text-center">
          <Badge variant="tint" color="primary" size="xs">
            liquid-glass
          </Badge>
          <Typography variant="h4" color="heading">
            Refractive lens
          </Typography>
          <Typography variant="subtext" color="muted">
            Snell’s-law SVG displacement with automatic frosted and opaque
            fallbacks.
          </Typography>
        </div>
      </LiquidGlass>
    </div>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="Optical backdrop surface"
        title="LiquidGlass over patterned backdrop"
        description="Refractive edge bevels bend underlying patterns in supporting browsers and fall back cleanly to frosted/opaque surfaces."
        specs={[
          "SVG displacement",
          "chromatic aberration",
          "reduced-transparency",
        ]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="bg-background border-line relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border">
          <StripedPattern fade="none" width={14} height={14} />
          <DotPattern variant="primary" width={28} height={28} cr={2} />
          <LiquidGlass
            radius={999}
            className="border-line relative flex items-center gap-3 border px-8 py-4"
          >
            <Badge variant="tint" color="primary" size="xs">
              Optical
            </Badge>
            <Typography variant="h4" color="heading">
              Liquid pill surface
            </Typography>
          </LiquidGlass>
        </div>
      </Stage>

      <Stage
        category="Geometry"
        subtitle="Radius, bevel & frost"
        title="Shape and optical presets"
        description="Adjust corner radius, rim bevel depth, displacement scale, and tint opacity."
        specs={["radius", "bevelDepth", "tint", "frost"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {[
            { label: "Sharp panel (r=12)", radius: 12, tint: 0.16, frost: 0.6 },
            { label: "Soft card (r=28)", radius: 28, tint: 0.12, frost: 0.4 },
            {
              label: "Full capsule (r=999)",
              radius: 999,
              tint: 0.1,
              frost: 0.2,
            },
          ].map((preset) => (
            <div
              key={preset.label}
              className="bg-background border-line relative flex h-44 items-center justify-center overflow-hidden rounded-lg border p-4"
            >
              <DotPattern variant="secondary" width={18} height={18} cr={1.5} />
              <LiquidGlass
                radius={preset.radius}
                tint={preset.tint}
                frost={preset.frost}
                className="border-line relative border px-5 py-3 text-center"
              >
                <Typography variant="label" color="heading">
                  {preset.label}
                </Typography>
              </LiquidGlass>
            </div>
          ))}
        </Matrix>
      </Stage>
    </div>
  ),
});
