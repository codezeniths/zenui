import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../index";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  CARD_EFFECT_TONES,
  isCardEffectTone,
} from "../../effects/_shared/tone-utils";
import { ParticleCard } from "../../effects/particle-card";

const SPACINGS = [12, 20, 28] as const;
const CARD_SIZES = ["sm", "md", "lg"] as const;
const CARD_VARIANTS = ["default", "elevated", "outline"] as const;

const meta = preview.meta({
  ...title("panels", "card", "Effects", "particle-card"),
  component: ParticleCard,
  tags: ["autodocs"],
  args: {
    tone: "primary",
    spacing: 20,
    interactive: true,
    seed: 42,
    particleOpacity: 0.6,
    variant: "default",
    size: "default",
  },
  argTypes: {
    tone: { control: "select", options: CARD_EFFECT_TONES },
    spacing: { control: { type: "number", min: 8, max: 40, step: 2 } },
    interactive: { control: "boolean" },
    seed: { control: { type: "number", min: 1, max: 999, step: 1 } },
    particleOpacity: {
      control: { type: "number", min: 0.1, max: 1, step: 0.05 },
    },
    variant: { control: "inline-radio", options: CARD_VARIANTS },
    size: { control: "inline-radio", options: CARD_SIZES },
  },
});

export default meta;

export const Playground = meta.story({
  tags: ["!test"],
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="ParticleCard"
      title="Interactive Playground"
      description="Swipe fast across the card to leave a wake in the halftone membrane, or click empty surface space to send a shockwave."
      specs={["shared DotFieldCanvas", "prefers-reduced-motion", "17 tones"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <ParticleCard {...args} className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle>Halftone particle field</CardTitle>
            <Badge
              variant="tint"
              color={isCardEffectTone(args.tone) ? args.tone : "primary"}
              size="sm"
            >
              Interactive
            </Badge>
          </div>
          <CardDescription>
            Powered by the shared `_shared/dot-field-canvas` physics engine.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Typography variant="subtext" color="muted">
            Adjust spacing, seed, opacity, tone, and interactivity via Controls.
          </Typography>
        </CardContent>
      </ParticleCard>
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
        subtitle="Default hero"
        title="Spring-Membrane Halftone Field"
        description="Deterministic Perlin-noise dot field responding fluidly to pointer wakes and click shockwaves."
        specs={["data-effect=particle-card", "DPR aware", "auto-sleep"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <ParticleCard
          tone="cyan"
          spacing={18}
          particleOpacity={0.75}
          className="w-full max-w-lg"
        >
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Acoustic membrane</CardTitle>
              <Badge variant="tint" color="cyan" size="sm">
                Swipe / Click
              </Badge>
            </div>
            <CardDescription>
              Renders a crisp static frame under prefers-reduced-motion.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Typography variant="subtext" color="muted">
              Physics sleeps automatically when settled to conserve CPU and
              battery.
            </Typography>
          </CardContent>
        </ParticleCard>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Semantic & Categorical Tones"
        description="Every particle field resolves its fill color directly from semantic CSS tokens."
        specs={["17 roles", "live theme sync"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {CARD_EFFECT_TONES.map((tone, idx) => (
              <ParticleCard
                key={tone}
                tone={tone}
                seed={10 + idx * 7}
                spacing={22}
                interactive={false}
                particleOpacity={0.7}
                size="sm"
              >
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="capitalize">{tone}</CardTitle>
                    <Badge variant="tint" color={tone} size="xs">
                      {tone}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Typography variant="fineprint" family="mono" color="muted">
                    var(--{tone})
                  </Typography>
                </CardContent>
              </ParticleCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Tuning"
        subtitle="Grid density"
        title="Dot Spacing Ladder"
        description="Tight spacing creates a rich halftone print texture; wider spacing keeps backgrounds quiet."
        specs={["12px / 20px / 28px"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={3}>
            {SPACINGS.map((spacing) => (
              <ParticleCard
                key={spacing}
                tone="indigo"
                spacing={spacing}
                particleOpacity={0.75}
                size="sm"
              >
                <CardHeader>
                  <CardTitle>{spacing}px spacing</CardTitle>
                  <CardDescription>Swipe to ripple dots</CardDescription>
                </CardHeader>
              </ParticleCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Scale"
        subtitle="Sizes & variants"
        title="Card Sizes & Base Variants"
        description="Particle layer clips smoothly inside Card radius with an edge-fade mask."
        specs={["sm / md / lg", "default / elevated / outline"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            {CARD_SIZES.map((size) => (
              <ParticleCard
                key={size}
                tone="emerald"
                spacing={22}
                interactive={false}
                size={size}
              >
                <CardHeader>
                  <CardTitle>Size {size}</CardTitle>
                  <CardDescription>Density preset</CardDescription>
                </CardHeader>
              </ParticleCard>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {CARD_VARIANTS.map((variant) => (
              <ParticleCard
                key={variant}
                tone="violet"
                spacing={22}
                interactive={false}
                variant={variant}
              >
                <CardHeader>
                  <CardTitle className="capitalize">{variant}</CardTitle>
                  <CardDescription>Base variant</CardDescription>
                </CardHeader>
              </ParticleCard>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
