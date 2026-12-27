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
import { GradientHoverCard } from "../../effects/gradient-hover-border";

const BORDER_WIDTHS = [1, 1.5, 2.5] as const;
const CARD_SIZES = ["sm", "md", "lg"] as const;
const CARD_VARIANTS = ["default", "elevated", "outline"] as const;

const TWO_TONE_PAIRS = [
  { from: "cyan", to: "indigo", label: "Cyan → Indigo" },
  { from: "amber", to: "rose", label: "Amber → Rose" },
  { from: "emerald", to: "teal", label: "Emerald → Teal" },
  { from: "violet", to: "fuchsia", label: "Violet → Fuchsia" },
] as const;

const meta = preview.meta({
  ...title("panels", "card", "Effects", "gradient-hover-border"),
  component: GradientHoverCard,
  tags: ["autodocs"],
  args: {
    tone: "primary",
    gradientSize: 160,
    gradientOpacity: 0.55,
    borderWidth: 1.25,
    restingBorderColor: "var(--line)",
    variant: "default",
    size: "default",
  },
  argTypes: {
    tone: { control: "select", options: CARD_EFFECT_TONES },
    gradientFrom: { control: "select", options: CARD_EFFECT_TONES },
    gradientTo: { control: "select", options: CARD_EFFECT_TONES },
    gradientSize: { control: { type: "number", min: 80, max: 320, step: 10 } },
    gradientOpacity: {
      control: { type: "number", min: 0.1, max: 1, step: 0.05 },
    },
    borderWidth: { control: { type: "number", min: 1, max: 4, step: 0.25 } },
    restingBorderColor: { control: "text" },
    variant: { control: "inline-radio", options: CARD_VARIANTS },
    size: { control: "inline-radio", options: CARD_SIZES },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="GradientHoverCard"
      title="Interactive Playground"
      description="Move your pointer along the card perimeter to illuminate the masked hairline border beam."
      specs={[
        "zen-gradient-hover-border",
        "mask-composite: exclude",
        "17 tones",
      ]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <GradientHoverCard {...args} className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle>Cursor-tracking border</CardTitle>
            <Badge
              variant="tint"
              color={isCardEffectTone(args.tone) ? args.tone : "primary"}
              size="sm"
            >
              Hover edge
            </Badge>
          </div>
          <CardDescription>
            Subtle hairline illumination that fades smoothly in place on exit.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Typography variant="subtext" color="muted">
            Supports single-tone highlights or dual gradientFrom/gradientTo
            sweeps.
          </Typography>
        </CardContent>
      </GradientHoverCard>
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
        title="Two-Tone Perimeter Highlight"
        description="Rests on a quiet hairline border and lights up strictly along the hovered edge."
        specs={["data-effect=gradient-hover-border", "reduced-motion safe"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <GradientHoverCard
          gradientFrom="cyan"
          gradientTo="indigo"
          gradientSize={200}
          gradientOpacity={0.75}
          className="w-full max-w-lg"
        >
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Edge-illuminated panel</CardTitle>
              <Badge variant="tint" color="cyan" size="sm">
                Two-tone
              </Badge>
            </div>
            <CardDescription>
              Pointer exit coordinates are preserved so opacity fades cleanly.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Typography variant="subtext" color="muted">
              Automatic window blur and visibility cleanup prevents stuck hover
              highlights.
            </Typography>
          </CardContent>
        </GradientHoverCard>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Semantic & Categorical Tones"
        description="Hover near any card edge to preview its resolved perimeter color."
        specs={["17 roles", "OKLab tokens"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {CARD_EFFECT_TONES.map((tone) => (
              <GradientHoverCard
                key={tone}
                tone={tone}
                gradientOpacity={0.8}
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
              </GradientHoverCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Tuning"
        subtitle="Two-tone pairs & stroke widths"
        title="Dual Gradient Sweeps & Border Widths"
        description="Combine gradientFrom/gradientTo and adjust borderWidth for fine or assertive perimeters."
        specs={["4 pairs", "1px–2.5px"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={4}>
            {TWO_TONE_PAIRS.map((pair) => (
              <GradientHoverCard
                key={pair.label}
                gradientFrom={pair.from}
                gradientTo={pair.to}
                gradientOpacity={0.85}
                size="sm"
              >
                <CardHeader>
                  <CardTitle>{pair.label}</CardTitle>
                  <CardDescription>Dual-stop hover border</CardDescription>
                </CardHeader>
              </GradientHoverCard>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {BORDER_WIDTHS.map((borderWidth) => (
              <GradientHoverCard
                key={borderWidth}
                tone="violet"
                borderWidth={borderWidth}
                gradientOpacity={0.85}
                size="sm"
              >
                <CardHeader>
                  <CardTitle>{borderWidth}px stroke</CardTitle>
                  <CardDescription>Masked perimeter thickness</CardDescription>
                </CardHeader>
              </GradientHoverCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Scale"
        subtitle="Sizes & variants"
        title="Card Sizes & Base Variants"
        description="Scales seamlessly across compact, medium, and large cards."
        specs={["sm / md / lg", "default / elevated / outline"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            {CARD_SIZES.map((size) => (
              <GradientHoverCard key={size} tone="emerald" size={size}>
                <CardHeader>
                  <CardTitle>Size {size}</CardTitle>
                  <CardDescription>Density tier</CardDescription>
                </CardHeader>
              </GradientHoverCard>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {CARD_VARIANTS.map((variant) => (
              <GradientHoverCard key={variant} tone="indigo" variant={variant}>
                <CardHeader>
                  <CardTitle className="capitalize">{variant}</CardTitle>
                  <CardDescription>Base variant</CardDescription>
                </CardHeader>
              </GradientHoverCard>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
