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
  AmbientGlowCard,
  type AmbientGlowIntensity,
  type AmbientGlowPreset,
  type AmbientGlowSize,
} from "../../effects/ambient-glow";
import {
  CARD_EFFECT_TONES,
  isCardEffectTone,
} from "../../effects/_shared/tone-utils";

const PRESETS: readonly AmbientGlowPreset[] = [
  "top-right",
  "top-left",
  "bottom-right",
  "bottom-left",
  "top-center",
  "diagonal",
  "diagonal-reverse",
  "podium",
];

const INTENSITIES: readonly AmbientGlowIntensity[] = [
  "whisper",
  "subtle",
  "soft",
  "vivid",
];

const GLOW_SIZES: readonly AmbientGlowSize[] = ["sm", "md", "lg"];
const CARD_SIZES = ["sm", "md", "lg"] as const;
const CARD_VARIANTS = ["default", "elevated", "outline"] as const;

const meta = preview.meta({
  ...title("panels", "card", "Effects", "ambient-glow"),
  component: AmbientGlowCard,
  tags: ["autodocs"],
  args: {
    tone: "primary",
    secondaryTone: "violet",
    glowPreset: "diagonal",
    intensity: "soft",
    glowSize: "md",
    hoverBoost: true,
    variant: "default",
    size: "default",
  },
  argTypes: {
    tone: { control: "select", options: CARD_EFFECT_TONES },
    secondaryTone: { control: "select", options: CARD_EFFECT_TONES },
    glowPreset: { control: "select", options: PRESETS },
    intensity: { control: "inline-radio", options: INTENSITIES },
    glowSize: { control: "inline-radio", options: GLOW_SIZES },
    hoverBoost: { control: "boolean" },
    variant: { control: "inline-radio", options: CARD_VARIANTS },
    size: { control: "inline-radio", options: CARD_SIZES },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="AmbientGlowCard"
      title="Interactive Playground"
      description="Tune semantic tone, secondary tone, preset spot layout, intensity ramp, orb size, hover boost, and base Card variant or size."
      specs={["8 presets", "4 intensities", "17 semantic tones"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <AmbientGlowCard {...args} className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle>Ambient aura surface</CardTitle>
            <Badge
              variant="tint"
              color={isCardEffectTone(args.tone) ? args.tone : "primary"}
              size="sm"
            >
              {args.glowPreset}
            </Badge>
          </div>
          <CardDescription>
            Soft corner orbs and overhead cones tied to design tokens.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Typography variant="subtext" color="muted">
            Hover over the card to boost opacity smoothly when hoverBoost is
            enabled.
          </Typography>
        </CardContent>
      </AmbientGlowCard>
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
        title="Diagonal Ambient Glow"
        description="Balanced primary corner spotlight with a softer opposing secondary orb behind crisp foreground typography."
        specs={[
          "data-effect=ambient-glow",
          "OKLab tokens",
          "reduced-motion safe",
        ]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <AmbientGlowCard
          tone="primary"
          secondaryTone="indigo"
          glowPreset="diagonal"
          intensity="soft"
          className="w-full max-w-lg"
        >
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Workspace telemetry</CardTitle>
              <Badge variant="tint" color="primary" size="sm">
                Live
              </Badge>
            </div>
            <CardDescription>
              Calm ambient illumination behind structured content.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Typography variant="subtext" color="muted">
              Drop AmbientGlow inside any Card or use AmbientGlowCard for an
              isolated container with hover boosting.
            </Typography>
          </CardContent>
        </AmbientGlowCard>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Semantic & Categorical Tones"
        description="Every tone resolves straight to CSS custom properties and adapts across light and dark modes."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {CARD_EFFECT_TONES.map((tone) => (
              <AmbientGlowCard
                key={tone}
                tone={tone}
                size="sm"
                intensity="vivid"
                glowPreset="diagonal"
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
              </AmbientGlowCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Presets"
        subtitle="Layouts & intensities"
        title="Glow Presets & Intensity Ladder"
        description="Choose between corner orbs, overhead cones, diagonals, and three-point podium lighting."
        specs={["8 presets", "whisper–vivid"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={4}>
            {PRESETS.map((preset) => (
              <AmbientGlowCard
                key={preset}
                tone="violet"
                secondaryTone="cyan"
                glowPreset={preset}
                intensity="soft"
                size="sm"
              >
                <CardHeader>
                  <CardTitle>{preset}</CardTitle>
                  <CardDescription>Spot layout preset</CardDescription>
                </CardHeader>
              </AmbientGlowCard>
            ))}
          </Matrix>

          <Matrix columns={4}>
            {INTENSITIES.map((intensity) => (
              <AmbientGlowCard
                key={intensity}
                tone="emerald"
                glowPreset="top-right"
                intensity={intensity}
                size="sm"
              >
                <CardHeader>
                  <CardTitle className="capitalize">{intensity}</CardTitle>
                  <CardDescription>Opacity ramp step</CardDescription>
                </CardHeader>
              </AmbientGlowCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Scale"
        subtitle="Sizes & variants"
        title="Card Sizes & Base Variants"
        description="AmbientGlow preserves exact base Card spacing tiers and surface elevation variants."
        specs={["sm / md / lg", "default / elevated / outline"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            {CARD_SIZES.map((size) => (
              <AmbientGlowCard
                key={size}
                tone="indigo"
                glowPreset="diagonal"
                intensity="soft"
                size={size}
              >
                <CardHeader>
                  <CardTitle>Size {size}</CardTitle>
                  <CardDescription>Card density tier</CardDescription>
                </CardHeader>
                <CardContent>
                  <Typography variant="subtext" color="muted">
                    Inner padding inherits from base card tokens.
                  </Typography>
                </CardContent>
              </AmbientGlowCard>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {CARD_VARIANTS.map((variant) => (
              <AmbientGlowCard
                key={variant}
                tone="rose"
                glowPreset="podium"
                intensity="soft"
                variant={variant}
              >
                <CardHeader>
                  <CardTitle className="capitalize">{variant}</CardTitle>
                  <CardDescription>Base surface variant</CardDescription>
                </CardHeader>
                <CardContent>
                  <Typography variant="subtext" color="muted">
                    Consistent contrast across surface styles.
                  </Typography>
                </CardContent>
              </AmbientGlowCard>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
