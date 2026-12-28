import { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "../../typography";

import {
  ANIMATED_GRADIENT_TEXT_NAV_PRESETS,
  ANIMATED_GRADIENT_TEXT_PRESETS,
  ANIMATED_GRADIENT_TEXT_ROLE_PRESETS,
  AnimatedGradientText,
  type AnimatedGradientTextPreset,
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

const HERO_PRESETS: readonly AnimatedGradientTextPreset[] = [
  "primary",
  "twilight",
  "horizon",
  "breeze",
  "vernal",
  "orchard",
  "ember",
  "prism",
  "spectrum",
];

type NavPreset = (typeof ANIMATED_GRADIENT_TEXT_NAV_PRESETS)[number];

const NAV_META: Record<
  NavPreset,
  { phrase: string; stops: string; swatches: readonly string[] }
> = {
  twilight: {
    phrase: "Dusk horizon",
    stops: "primary → violet → info",
    swatches: [
      "size-2 rounded-full bg-primary",
      "size-2 rounded-full bg-violet",
      "size-2 rounded-full bg-info",
    ],
  },
  horizon: {
    phrase: "Open sky",
    stops: "primary → info → cyan",
    swatches: [
      "size-2 rounded-full bg-primary",
      "size-2 rounded-full bg-info",
      "size-2 rounded-full bg-cyan",
    ],
  },
  breeze: {
    phrase: "Coastal mist",
    stops: "info → cyan → teal",
    swatches: [
      "size-2 rounded-full bg-info",
      "size-2 rounded-full bg-cyan",
      "size-2 rounded-full bg-teal",
    ],
  },
  vernal: {
    phrase: "Spring canopy",
    stops: "emerald → teal → cyan",
    swatches: [
      "size-2 rounded-full bg-emerald",
      "size-2 rounded-full bg-teal",
      "size-2 rounded-full bg-cyan",
    ],
  },
  orchard: {
    phrase: "Late harvest",
    stops: "gold → olive → emerald",
    swatches: [
      "size-2 rounded-full bg-gold",
      "size-2 rounded-full bg-olive",
      "size-2 rounded-full bg-emerald",
    ],
  },
  ember: {
    phrase: "Warm ember",
    stops: "amber → orange → rose",
    swatches: [
      "size-2 rounded-full bg-amber",
      "size-2 rounded-full bg-orange",
      "size-2 rounded-full bg-rose",
    ],
  },
  prism: {
    phrase: "Refracted light",
    stops: "indigo → violet → fuchsia",
    swatches: [
      "size-2 rounded-full bg-indigo",
      "size-2 rounded-full bg-violet",
      "size-2 rounded-full bg-fuchsia",
    ],
  },
  spectrum: {
    phrase: "Full spectrum",
    stops: "info → violet → fuchsia → rose",
    swatches: [
      "size-2 rounded-full bg-info",
      "size-2 rounded-full bg-violet",
      "size-2 rounded-full bg-fuchsia",
      "size-2 rounded-full bg-rose",
    ],
  },
};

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

function HeroGradientSwitcher() {
  const [preset, setPreset] = useState<AnimatedGradientTextPreset>("twilight");

  return (
    <div className="flex w-full max-w-4xl flex-col items-center gap-6 text-center">
      <div className="flex flex-col items-center gap-3">
        <AnimatedGradientText variant="display" weight="bold" preset={preset}>
          Structured clarity in motion
        </AnimatedGradientText>
        <Typography variant="caption" color="muted">
          The primary preset pairs primary and subtle ink tokens for crisp
          contrast even on neutral monochrome palettes.
        </Typography>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {HERO_PRESETS.map((item) => (
          <Button
            key={item}
            size="xs"
            variant={preset === item ? "primary" : "outline"}
            onClick={() => setPreset(item)}
          >
            {item}
          </Button>
        ))}
      </div>
    </div>
  );
}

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
      description="Tune gradient preset across all 25 options, custom color stops, sweep speed, and semantic element tag."
      specs={["CSS keyframes", "17 role presets", "8 nav presets"]}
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
        subtitle="Interactive hero sweep"
        title="Gradient Sweep Hero"
        description="Switch between monochrome-safe primary and all eight navigation-progress blends across a fluid display headline."
        specs={["animate-gradient", "8s linear", "reduced-motion safe"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <HeroGradientSwitcher />
      </Stage>

      <Stage
        category="Navigation"
        subtitle="8 nav-progress gradients"
        title="Navigation Progress Gradients"
        description="Multi-stop atmospheric blends designed for continuous navigation bars, loading rails, and expressive display accents."
        specs={["2x4 matrix", "token-only stops", "light + dark"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={4}>
            {ANIMATED_GRADIENT_TEXT_NAV_PRESETS.map((preset) => {
              const info = NAV_META[preset];
              return (
                <Card key={preset} className="h-full">
                  <CardContent className="flex flex-col items-start gap-3 py-5">
                    <div className="flex w-full items-center justify-between gap-2">
                      <Badge variant="surface" size="xs">
                        {preset}
                      </Badge>
                      <div
                        className="flex items-center gap-1"
                        aria-hidden="true"
                      >
                        {info.swatches.map((swatch) => (
                          <div key={swatch} className={swatch} />
                        ))}
                      </div>
                    </div>
                    <AnimatedGradientText
                      variant="h4"
                      weight="bold"
                      preset={preset}
                    >
                      {info.phrase}
                    </AnimatedGradientText>
                    <Typography
                      variant="fineprint"
                      family="mono"
                      color="subtle"
                    >
                      {info.stops}
                    </Typography>
                  </CardContent>
                </Card>
              );
            })}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Semantic & Categorical Presets"
        description="Every role preset resolves exclusively to design-system CSS tokens and adapts cleanly across both light and dark modes."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={4}>
            {ANIMATED_GRADIENT_TEXT_ROLE_PRESETS.map((role) => (
              <Card key={role} className="h-full">
                <CardContent className="flex flex-col items-start gap-2 py-5">
                  <Badge variant="tint" color={role} size="xs">
                    {role}
                  </Badge>
                  <AnimatedGradientText
                    variant="h5"
                    weight="bold"
                    preset={role}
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
        title="Speed & Custom Pairs"
        description="Override preset stops with colorFrom/colorTo and tune sweep cadence with the speed multiplier."
        specs={["colorFrom / colorTo", "0.5x–3x speed"]}
        surface="flat"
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
              <CardTitle>Speed Comparison</CardTitle>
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
                    preset="prism"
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
    </div>
  ),
});
