import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "../../typography";

import {
  ANIMATED_GRADIENT_TEXT_PRESETS,
  AnimatedGradientText,
} from "../../effects/animated-gradient-text";

const VARIANTS = [
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "lead",
  "paragraph",
  "subtext",
  "label",
  "caption",
] as const;

const TAGS = [
  "span",
  "h1",
  "h2",
  "h3",
  "h4",
  "p",
  "div",
  "label",
  "small",
] as const;

const SPEEDS = [0.5, 1, 2, 3] as const;

const CUSTOM_PAIRS = [
  {
    label: "Primary → Fuchsia",
    from: "var(--primary)",
    to: "var(--fuchsia)",
  },
  {
    label: "Cyan → Emerald",
    from: "var(--cyan)",
    to: "var(--emerald)",
  },
  {
    label: "Amber → Rose",
    from: "var(--amber)",
    to: "var(--rose)",
  },
] as const;

const meta = preview.meta({
  ...title("primitives", "typography", "Effects", "animated-gradient-text"),
  component: AnimatedGradientText,
  tags: ["autodocs"],
  args: {
    children: "Fluid semantic tokens",
    preset: "primary",
    colorFrom: "",
    colorTo: "",
    speed: 1,
    variant: "h2",
    as: "span",
  },
  argTypes: {
    children: { control: "text" },
    preset: {
      control: "select",
      options: ANIMATED_GRADIENT_TEXT_PRESETS,
    },
    colorFrom: { control: "text" },
    colorTo: { control: "text" },
    speed: { control: { type: "number", min: 0.25, max: 4, step: 0.25 } },
    variant: {
      control: "select",
      options: VARIANTS,
    },
    as: {
      control: "select",
      options: TAGS,
    },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="AnimatedGradientText"
      title="Interactive Playground"
      description="Tune gradient preset, custom color stops, sweep speed, typography scale tier, and semantic element tag."
      specs={["CSS keyframes", "--bg-size", "17 presets"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <AnimatedGradientText
        {...args}
        colorFrom={args.colorFrom || undefined}
        colorTo={args.colorTo || undefined}
        weight="bold"
      />
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Base"
        subtitle="Default sweep"
        title="Primary Gradient Sweep"
        description="Lightweight CSS-keyframe gradient sweep cycling cleanly between semantic primary and secondary stops."
        specs={["animate-gradient", "8s linear", "reduced-motion safe"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <AnimatedGradientText variant="display" weight="bold">
          Structured clarity in motion
        </AnimatedGradientText>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Semantic & Categorical Presets"
        description="Every preset resolves exclusively to design-system CSS tokens and adapts across both light and dark modes."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={4}>
            {ANIMATED_GRADIENT_TEXT_PRESETS.map((preset) => (
              <Card key={preset} className="h-full">
                <CardContent className="flex flex-col items-start gap-2 py-5">
                  <Badge variant="subtle" color={preset} size="xs">
                    {preset}
                  </Badge>
                  <AnimatedGradientText
                    variant="h5"
                    weight="bold"
                    preset={preset}
                  >
                    Token harmony
                  </AnimatedGradientText>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Tuning"
        subtitle="Custom stops & speed"
        title="Dual Custom Stops & Speed Ladder"
        description="Override preset stops with colorFrom/colorTo and scale sweep cadence using the speed multiplier."
        specs={["colorFrom / colorTo", "0.5x–3x speed"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Custom Token Pairs</CardTitle>
              <CardDescription>
                Pair any two CSS custom properties directly on the effect.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {CUSTOM_PAIRS.map((pair) => (
                <div
                  key={pair.label}
                  className="border-line bg-inset flex flex-col gap-1 rounded-lg border px-4 py-3"
                >
                  <Typography variant="fineprint" family="mono" color="subtle">
                    {pair.label}
                  </Typography>
                  <AnimatedGradientText
                    variant="h5"
                    weight="bold"
                    colorFrom={pair.from}
                    colorTo={pair.to}
                  >
                    Dual-stop gradient
                  </AnimatedGradientText>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Speed Ladder</CardTitle>
              <CardDescription>
                Higher multipliers tighten animation duration and expand
                background size.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {SPEEDS.map((speed) => (
                <div
                  key={speed}
                  className="border-line bg-inset flex items-center justify-between gap-4 rounded-lg border px-4 py-3"
                >
                  <Badge variant="surface" size="xs" className="font-mono">
                    {speed}x
                  </Badge>
                  <AnimatedGradientText
                    variant="h6"
                    weight="bold"
                    preset="indigo"
                    speed={speed}
                  >
                    Kinetic sweep
                  </AnimatedGradientText>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </Stage>

      <Stage
        category="Scale"
        subtitle="Typography tiers"
        title="Display Through Caption Scale"
        description="Inherits exact fluid type sizing and semantic tags directly from Typography."
        specs={["display–caption", "polymorphic as"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-col gap-3 py-6">
            {(
              [
                "display",
                "h1",
                "h2",
                "h3",
                "h4",
                "h5",
                "lead",
                "caption",
              ] as const
            ).map((variant) => (
              <div
                key={variant}
                className="border-line flex items-baseline justify-between gap-4 border-b pb-3 last:border-b-0 last:pb-0"
              >
                <AnimatedGradientText
                  variant={variant}
                  weight={variant === "caption" ? "medium" : "bold"}
                  preset="violet"
                >
                  {variant === "caption"
                    ? "Caption metadata tier"
                    : "Kinetic typography"}
                </AnimatedGradientText>
                <Typography variant="fineprint" family="mono" color="subtle">
                  {variant}
                </Typography>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
});
