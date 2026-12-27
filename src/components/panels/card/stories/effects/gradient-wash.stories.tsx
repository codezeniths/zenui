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
import {
  GradientWashCard,
  type GradientWashDirection,
  type GradientWashIntensity,
  type GradientWashTrigger,
} from "../../effects/gradient-wash";

const TRIGGERS: readonly GradientWashTrigger[] = [
  "hover",
  "always",
  "hover-boost",
];

const DIRECTIONS: readonly GradientWashDirection[] = [
  "right",
  "left",
  "bottom",
  "top",
  "bottom-right",
  "bottom-left",
  "top-right",
  "top-left",
  "radial-tr",
  "radial-tl",
  "radial-br",
  "radial-center",
];

const INTENSITIES: readonly GradientWashIntensity[] = [
  "whisper",
  "subtle",
  "soft",
  "vivid",
];

const CARD_SIZES = ["sm", "md", "lg"] as const;
const CARD_VARIANTS = ["default", "elevated", "outline"] as const;

const meta = preview.meta({
  ...title("panels", "card", "Effects", "gradient-wash"),
  component: GradientWashCard,
  tags: ["autodocs"],
  args: {
    tone: "primary",
    secondaryTone: "cyan",
    trigger: "always",
    direction: "bottom-right",
    intensity: "subtle",
    variant: "default",
    size: "default",
  },
  argTypes: {
    tone: { control: "select", options: CARD_EFFECT_TONES },
    secondaryTone: { control: "select", options: CARD_EFFECT_TONES },
    trigger: { control: "inline-radio", options: TRIGGERS },
    direction: { control: "select", options: DIRECTIONS },
    intensity: { control: "inline-radio", options: INTENSITIES },
    variant: { control: "inline-radio", options: CARD_VARIANTS },
    size: { control: "inline-radio", options: CARD_SIZES },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="GradientWashCard"
      title="Interactive Playground"
      description="Tune primary tone, secondary sweep tone, visibility trigger, direction or radial anchor, and OKLab tint intensity."
      specs={["12 directions", "3 triggers", "4 intensities"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <GradientWashCard {...args} className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle>Surface wash card</CardTitle>
            <Badge
              variant="tint"
              color={isCardEffectTone(args.tone) ? args.tone : "primary"}
              size="sm"
            >
              {args.trigger}
            </Badge>
          </div>
          <CardDescription>
            OKLab translucent tint wash keeping text contrast calm.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Typography variant="subtext" color="muted">
            Direction: {args.direction} · Intensity: {args.intensity}.
          </Typography>
        </CardContent>
      </GradientWashCard>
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
        title="Dual-Hue Surface Wash"
        description="Translucent directional color wash adapting naturally across light and dark themes."
        specs={["data-effect=gradient-wash", "OKLab color-mix"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <GradientWashCard
          tone="teal"
          secondaryTone="cyan"
          trigger="always"
          direction="radial-tr"
          intensity="soft"
          className="w-full max-w-lg"
        >
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Module overview</CardTitle>
              <Badge variant="tint" color="teal" size="sm">
                Always on
              </Badge>
            </div>
            <CardDescription>
              Radial corner tint behind structured metadata and actions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Typography variant="subtext" color="muted">
              Switch trigger to hover for silent resting cards that illuminate
              only on interaction.
            </Typography>
          </CardContent>
        </GradientWashCard>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Semantic & Categorical Tones"
        description="Always-on directional washes across every palette token."
        specs={["17 roles", "mode-adaptive"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {CARD_EFFECT_TONES.map((tone) => (
              <GradientWashCard
                key={tone}
                tone={tone}
                size="sm"
                trigger="always"
                direction="bottom-right"
                intensity="soft"
              >
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="capitalize">{tone}</CardTitle>
                    <Badge variant="tint" color={tone} size="xs">
                      wash
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Typography variant="fineprint" family="mono" color="muted">
                    var(--{tone})
                  </Typography>
                </CardContent>
              </GradientWashCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Presets"
        subtitle="Triggers, intensities & directions"
        title="Visibility Triggers & Direction Grid"
        description="Compare hover, always, and hover-boost lifecycles plus all linear and radial wash anchors."
        specs={["3 triggers", "4 intensities", "12 directions"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            {TRIGGERS.map((trigger) => (
              <GradientWashCard
                key={trigger}
                tone="indigo"
                trigger={trigger}
                intensity="vivid"
                size="sm"
              >
                <CardHeader>
                  <CardTitle>{trigger}</CardTitle>
                  <CardDescription>Trigger mode</CardDescription>
                </CardHeader>
              </GradientWashCard>
            ))}
          </Matrix>

          <Matrix columns={4}>
            {INTENSITIES.map((intensity) => (
              <GradientWashCard
                key={intensity}
                tone="violet"
                trigger="always"
                intensity={intensity}
                direction="right"
                size="sm"
              >
                <CardHeader>
                  <CardTitle className="capitalize">{intensity}</CardTitle>
                  <CardDescription>Intensity step</CardDescription>
                </CardHeader>
              </GradientWashCard>
            ))}
          </Matrix>

          <Matrix columns={4}>
            {DIRECTIONS.map((direction) => (
              <GradientWashCard
                key={direction}
                tone="emerald"
                trigger="always"
                intensity="soft"
                direction={direction}
                size="sm"
              >
                <CardHeader>
                  <CardTitle>{direction}</CardTitle>
                  <CardDescription>Wash direction</CardDescription>
                </CardHeader>
              </GradientWashCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Scale"
        subtitle="Sizes & variants"
        title="Card Sizes & Base Variants"
        description="Surface wash clips strictly inside base Card radius across sizes and variants."
        specs={["sm / md / lg", "default / elevated / outline"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            {CARD_SIZES.map((size) => (
              <GradientWashCard
                key={size}
                tone="amber"
                trigger="always"
                intensity="soft"
                size={size}
              >
                <CardHeader>
                  <CardTitle>Size {size}</CardTitle>
                  <CardDescription>Density preset</CardDescription>
                </CardHeader>
              </GradientWashCard>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {CARD_VARIANTS.map((variant) => (
              <GradientWashCard
                key={variant}
                tone="rose"
                trigger="always"
                intensity="soft"
                variant={variant}
              >
                <CardHeader>
                  <CardTitle className="capitalize">{variant}</CardTitle>
                  <CardDescription>Base variant</CardDescription>
                </CardHeader>
              </GradientWashCard>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
