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
import { ShineBorderCard } from "../../effects/shine-border";

const DURATIONS = [4, 8, 14, 20] as const;
const BORDER_WIDTHS = [1, 1.5, 2.5] as const;
const CARD_SIZES = ["sm", "md", "lg"] as const;
const CARD_VARIANTS = ["default", "elevated", "outline"] as const;

const MULTI_STOP_PALETTES = [
  {
    label: "Primary · Cyan · Violet",
    colors: ["primary", "cyan", "violet"] as const,
  },
  {
    label: "Amber · Orange · Rose",
    colors: ["amber", "orange", "rose"] as const,
  },
  {
    label: "Emerald · Teal · Cyan",
    colors: ["emerald", "teal", "cyan"] as const,
  },
] as const;

const meta = preview.meta({
  ...title("panels", "card", "Effects", "shine-border"),
  component: ShineBorderCard,
  tags: ["autodocs"],
  args: {
    tone: "primary",
    duration: 14,
    borderWidth: 1.5,
    variant: "default",
    size: "default",
  },
  argTypes: {
    tone: { control: "select", options: CARD_EFFECT_TONES },
    duration: { control: { type: "number", min: 2, max: 30, step: 1 } },
    borderWidth: { control: { type: "number", min: 1, max: 4, step: 0.5 } },
    variant: { control: "inline-radio", options: CARD_VARIANTS },
    size: { control: "inline-radio", options: CARD_SIZES },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="ShineBorderCard"
      title="Interactive Playground"
      description="Tune shine tone, loop duration, border thickness, and base Card variant or size."
      specs={["CSS @keyframes shine", "zero JS loop", "17 tones"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <ShineBorderCard {...args} className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle>CSS radiant shine border</CardTitle>
            <Badge
              variant="tint"
              color={isCardEffectTone(args.tone) ? args.tone : "primary"}
              size="sm"
            >
              {args.duration}s
            </Badge>
          </div>
          <CardDescription>
            Pure CSS keyframe sweep using `.zen-shine-border` and
            `.zen-animate-shine`.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Typography variant="subtext" color="muted">
            Zero motion/react JS overhead — automatically suppressed by
            prefers-reduced-motion in card.css.
          </Typography>
        </CardContent>
      </ShineBorderCard>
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
        title="Multi-Stop CSS Shine Sweep"
        description="Gracefully sweeps a radial gradient around the perimeter mask with pure CSS keyframes."
        specs={["data-effect=shine-border", "mask-composite: exclude"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <ShineBorderCard
          shineColor={["primary", "cyan", "violet"]}
          duration={10}
          borderWidth={2}
          className="w-full max-w-lg"
        >
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Pro workspace plan</CardTitle>
              <Badge variant="tint" color="violet" size="sm">
                Featured
              </Badge>
            </div>
            <CardDescription>
              Zero-JS border sweep with native reduced-motion handling.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Typography variant="subtext" color="muted">
              Supports single semantic tones or multi-token gradient arrays via
              shineColor.
            </Typography>
          </CardContent>
        </ShineBorderCard>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Semantic & Categorical Tones"
        description="Single-tone and paired shines resolve directly to semantic CSS custom properties."
        specs={["17 roles", "OKLab tokens"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {CARD_EFFECT_TONES.map((tone) => (
              <ShineBorderCard
                key={tone}
                shineColor={[tone]}
                duration={10}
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
              </ShineBorderCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Tuning"
        subtitle="Multi-stop, duration & width"
        title="Gradient Stops, Loop Cadence & Stroke Width"
        description="Combine semantic tokens for iridescent rims or tighten loop timing for emphasis."
        specs={["3 palettes", "4s–20s", "1–2.5px"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            {MULTI_STOP_PALETTES.map((palette) => (
              <ShineBorderCard
                key={palette.label}
                shineColor={[...palette.colors]}
                duration={9}
                size="sm"
              >
                <CardHeader>
                  <CardTitle>{palette.label}</CardTitle>
                  <CardDescription>Multi-stop shineColor</CardDescription>
                </CardHeader>
              </ShineBorderCard>
            ))}
          </Matrix>

          <Matrix columns={4}>
            {DURATIONS.map((duration) => (
              <ShineBorderCard
                key={duration}
                tone="indigo"
                duration={duration}
                size="sm"
              >
                <CardHeader>
                  <CardTitle>{duration}s sweep</CardTitle>
                  <CardDescription>CSS loop duration</CardDescription>
                </CardHeader>
              </ShineBorderCard>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {BORDER_WIDTHS.map((borderWidth) => (
              <ShineBorderCard
                key={borderWidth}
                tone="rose"
                borderWidth={borderWidth}
                duration={10}
                size="sm"
              >
                <CardHeader>
                  <CardTitle>{borderWidth}px stroke</CardTitle>
                  <CardDescription>Border mask thickness</CardDescription>
                </CardHeader>
              </ShineBorderCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Scale"
        subtitle="Sizes & variants"
        title="Card Sizes & Base Variants"
        description="Radiant border conforms cleanly to every Card padding tier and surface style."
        specs={["sm / md / lg", "default / elevated / outline"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            {CARD_SIZES.map((size) => (
              <ShineBorderCard key={size} tone="cyan" size={size}>
                <CardHeader>
                  <CardTitle>Size {size}</CardTitle>
                  <CardDescription>Density preset</CardDescription>
                </CardHeader>
              </ShineBorderCard>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {CARD_VARIANTS.map((variant) => (
              <ShineBorderCard key={variant} tone="emerald" variant={variant}>
                <CardHeader>
                  <CardTitle className="capitalize">{variant}</CardTitle>
                  <CardDescription>Base variant</CardDescription>
                </CardHeader>
              </ShineBorderCard>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
