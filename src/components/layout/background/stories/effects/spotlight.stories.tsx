import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Spotlight } from "../../effects/spotlight";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const makeGradient = (a: string, b: string, aPct = 18, bPct = 8) =>
  `radial-gradient(68.54% 68.72% at 55.02% 31.46%, color-mix(in oklab, var(--${a}) ${aPct}%, transparent) 0, color-mix(in oklab, var(--${b}) ${bPct}%, transparent) 50%, transparent 80%)`;

const meta = preview.meta({
  ...title("layout", "background", "Effects", "spotlight"),
  component: Spotlight,
  tags: ["autodocs"],
  args: {
    translateY: -350,
    width: 560,
    height: 1380,
    smallWidth: 240,
    duration: 8,
    xOffset: 100,
  },
  argTypes: {
    translateY: { control: { type: "range", min: -600, max: 0, step: 25 } },
    width: { control: { type: "range", min: 200, max: 900, step: 20 } },
    height: { control: { type: "range", min: 600, max: 1800, step: 40 } },
    smallWidth: { control: { type: "range", min: 100, max: 480, step: 20 } },
    duration: { control: { type: "range", min: 2, max: 20, step: 1 } },
    xOffset: { control: { type: "range", min: 0, max: 240, step: 10 } },
    gradientFirst: { control: "text" },
    gradientSecond: { control: "text" },
    gradientThird: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="bg-background border-line relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl border">
      <Spotlight {...args} />
      <Card variant="elevated" className="relative max-w-md">
        <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
          <Badge variant="tint" color="primary" size="xs">
            spotlight
          </Badge>
          <Typography variant="h4" color="heading">
            Sweeping dual spotlights
          </Typography>
          <Typography variant="subtext" color="muted">
            Layered radial cones gently sway across top corners with CSS token
            stops and reduced-motion stillness.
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
        subtitle="Sweeping ambient light"
        title="Spotlight hero stage"
        description="Symmetrical drifting light cones create subtle depth behind centered hero typography."
        specs={["3 radial layers", "left + right sweep", "reduced-motion"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="bg-background border-line relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border">
          <Spotlight />
          <div className="relative flex max-w-lg flex-col items-center gap-3 px-6 text-center">
            <Badge variant="tint" color="primary" size="xs">
              Ambient Glow
            </Badge>
            <Typography variant="h2" color="heading">
              Focus where it matters
            </Typography>
            <Typography variant="lead" color="muted">
              Smooth opposing light sweeps keep attention centered on your
              message.
            </Typography>
          </div>
        </div>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="Custom CSS variable gradients"
        title="Role-tinted spotlight presets"
        description="Override gradientFirst, gradientSecond, and gradientThird using semantic CSS variables."
        specs={["gradientFirst / Second / Third"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {[
            {
              label: "Cyan / Teal",
              first: makeGradient("cyan", "teal"),
              second: makeGradient("cyan", "emerald", 14, 6),
              third: makeGradient("teal", "cyan", 12, 5),
            },
            {
              label: "Violet / Fuchsia",
              first: makeGradient("violet", "fuchsia"),
              second: makeGradient("indigo", "violet", 14, 6),
              third: makeGradient("fuchsia", "rose", 12, 5),
            },
            {
              label: "Amber / Gold",
              first: makeGradient("amber", "gold"),
              second: makeGradient("orange", "amber", 14, 6),
              third: makeGradient("gold", "warning", 12, 5),
            },
          ].map((preset) => (
            <div
              key={preset.label}
              className="bg-background border-line relative h-44 overflow-hidden rounded-lg border"
            >
              <Spotlight
                gradientFirst={preset.first}
                gradientSecond={preset.second}
                gradientThird={preset.third}
                duration={10}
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
        category="Cadence"
        subtitle="duration & xOffset"
        title="Sweep speed comparison"
        description="Compare calm atmospheric breathing against narrower, faster sweeps."
        specs={["duration", "xOffset", "width"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <div className="bg-background border-line relative h-40 overflow-hidden rounded-lg border">
            <Spotlight duration={16} xOffset={40} />
            <div className="relative flex h-full items-end p-2">
              <Badge variant="outline" size="xs">
                Slow drift (16s · 40px)
              </Badge>
            </div>
          </div>
          <div className="bg-background border-line relative h-40 overflow-hidden rounded-lg border">
            <Spotlight duration={4} xOffset={160} width={360} />
            <div className="relative flex h-full items-end p-2">
              <Badge variant="tint" color="primary" size="xs">
                Fast wide sweep (4s · 160px)
              </Badge>
            </div>
          </div>
        </Matrix>
      </Stage>
    </div>
  ),
});
