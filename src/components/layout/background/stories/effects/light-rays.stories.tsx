import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { LightRays } from "../../effects/light-rays";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const ROLES = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
  "rose",
  "orange",
  "amber",
  "gold",
  "olive",
  "emerald",
  "teal",
  "cyan",
  "indigo",
  "violet",
  "fuchsia",
] as const;

const meta = preview.meta({
  ...title("layout", "background", "Effects", "light-rays"),
  component: LightRays,
  tags: ["autodocs"],
  args: {
    count: 7,
    color: "var(--primary)",
    blur: 36,
    speed: 14,
    length: "100%",
  },
  argTypes: {
    count: { control: { type: "range", min: 1, max: 16, step: 1 } },
    color: {
      control: "select",
      options: ROLES.map((role) => `var(--${role})`),
    },
    blur: { control: { type: "range", min: 8, max: 80, step: 4 } },
    speed: { control: { type: "range", min: 4, max: 28, step: 2 } },
    length: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="bg-background border-line relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl border">
      <LightRays {...args} />
      <Card variant="elevated" className="relative max-w-md">
        <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
          <Badge variant="tint" color="primary" size="xs">
            light-rays
          </Badge>
          <Typography variant="h4" color="heading">
            Volumetric top rays
          </Typography>
          <Typography variant="subtext" color="muted">
            Deterministic pseudo-random light cones gently sway and pulse from
            the upper edge.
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
        subtitle="Atmospheric lighting"
        title="LightRays hero stage"
        description="Soft volumetric shafts drift behind hero typography with reduced-motion static rendering."
        specs={["deterministic layout", "mix-blend-screen", "reduced-motion"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="bg-background border-line relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border">
          <LightRays count={8} color="var(--primary)" blur={40} />
          <div className="relative flex max-w-lg flex-col items-center gap-3 px-6 text-center">
            <Badge variant="tint" color="primary" size="xs">
              Volumetric
            </Badge>
            <Typography variant="h2" color="heading">
              Soft ambient drama
            </Typography>
            <Typography variant="lead" color="muted">
              CSS variable colors keep rays tuned across every theme.
            </Typography>
          </div>
        </div>
      </Stage>

      <Stage
        category="Colors"
        subtitle="All 17 semantic roles"
        title="Semantic ray color matrix"
        description="Any semantic CSS custom property can tint the volumetric light shafts."
        specs={["17 color tokens"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={4}>
          {ROLES.map((role) => (
            <div
              key={role}
              className="bg-background border-line relative h-28 overflow-hidden rounded-lg border"
            >
              <LightRays color={`var(--${role})`} count={5} blur={28} />
              <div className="relative flex h-full items-end p-2">
                <Badge variant="outline" size="xs">
                  {role}
                </Badge>
              </div>
            </div>
          ))}
        </Matrix>
      </Stage>

      <Stage
        category="Diffusion & Speed"
        subtitle="count, blur & speed"
        title="Ray density and softness presets"
        description="Adjust blur radius, ray count, and cycle duration to shift between crisp shafts and misty glow."
        specs={["count", "blur", "speed", "length"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {[
            {
              label: "Crisp (4 · blur 16)",
              count: 4,
              blur: 16,
              speed: 12,
              color: "var(--cyan)",
            },
            {
              label: "Balanced (7 · blur 36)",
              count: 7,
              blur: 36,
              speed: 14,
              color: "var(--primary)",
            },
            {
              label: "Misty (12 · blur 64)",
              count: 12,
              blur: 64,
              speed: 20,
              color: "var(--violet)",
            },
          ].map((preset) => (
            <div
              key={preset.label}
              className="bg-background border-line relative h-40 overflow-hidden rounded-lg border"
            >
              <LightRays
                count={preset.count}
                blur={preset.blur}
                speed={preset.speed}
                color={preset.color}
              />
              <div className="relative flex h-full items-end p-2">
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
