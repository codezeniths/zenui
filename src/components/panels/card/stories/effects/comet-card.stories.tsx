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
import { CometCard } from "../../effects/comet-card";

const SHADOW_DEPTHS = ["none", "subtle", "medium", "deep"] as const;
const CARD_SIZES = ["sm", "md", "lg"] as const;
const CARD_VARIANTS = ["default", "elevated", "outline"] as const;

const meta = preview.meta({
  ...title("panels", "card", "Effects", "comet-card"),
  component: CometCard,
  tags: ["autodocs"],
  args: {
    tone: "primary",
    rotateDepth: 17.5,
    translateDepth: 20,
    zDepth: 45,
    scaleOnHover: 1.04,
    glareOpacity: 0.4,
    glareSize: 80,
    shadowDepth: "deep",
    variant: "default",
    size: "default",
  },
  argTypes: {
    tone: { control: "select", options: CARD_EFFECT_TONES },
    rotateDepth: { control: { type: "number", min: 0, max: 35, step: 0.5 } },
    translateDepth: { control: { type: "number", min: 0, max: 40, step: 2 } },
    zDepth: { control: { type: "number", min: 0, max: 90, step: 5 } },
    scaleOnHover: {
      control: { type: "number", min: 1, max: 1.15, step: 0.01 },
    },
    glareOpacity: { control: { type: "number", min: 0, max: 1, step: 0.05 } },
    glareSize: { control: { type: "number", min: 30, max: 120, step: 5 } },
    shadowDepth: { control: "inline-radio", options: SHADOW_DEPTHS },
    variant: { control: "inline-radio", options: CARD_VARIANTS },
    size: { control: "inline-radio", options: CARD_SIZES },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="CometCard"
      title="Interactive Playground"
      description="Tune angular tilt, translation drift, Z lift, hover scale, specular glare tone, and shadow depth."
      specs={["spring physics", "specular glare", "17 tones"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <CometCard {...args} className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle>Gyroscopic tilt card</CardTitle>
            <Badge
              variant="tint"
              color={isCardEffectTone(args.tone) ? args.tone : "primary"}
              size="sm"
            >
              {args.shadowDepth}
            </Badge>
          </div>
          <CardDescription>
            Move your pointer across the surface for spring-damped motion.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Typography variant="subtext" color="muted">
            Automatically settles flat under prefers-reduced-motion.
          </Typography>
        </CardContent>
      </CometCard>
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
        title="Spring-Damped Gyroscopic Tilt"
        description="Combines distant 3D perspective, soft translation drift, and a tone-matched specular sheen."
        specs={["data-effect=comet-card", "zen-card-perspective-distant"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <CometCard
          tone="indigo"
          shadowDepth="medium"
          className="w-full max-w-lg"
        >
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Featured showcase</CardTitle>
              <Badge variant="tint" color="indigo" size="sm">
                3D Tilt
              </Badge>
            </div>
            <CardDescription>
              Physical depth lift paired with token-driven glare.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Typography variant="subtext" color="muted">
              Hover around corners to experience spring stiffness and damping.
            </Typography>
          </CardContent>
        </CometCard>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Specular Glare Tones"
        description="Each tone tints the moving specular highlight across light and dark modes."
        specs={["17 roles", "OKLab sheen"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {CARD_EFFECT_TONES.map((tone) => (
              <CometCard
                key={tone}
                tone={tone}
                size="sm"
                shadowDepth="subtle"
                rotateDepth={12}
                translateDepth={10}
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
              </CometCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Tuning"
        subtitle="Shadow depth"
        title="Elevation Shadow Presets"
        description="Four depth levels scale ambient drop shadow intensity cleanly via semantic tokens."
        specs={["none / subtle / medium / deep"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {SHADOW_DEPTHS.map((shadowDepth) => (
              <CometCard
                key={shadowDepth}
                tone="cyan"
                shadowDepth={shadowDepth}
                size="sm"
              >
                <CardHeader>
                  <CardTitle className="capitalize">{shadowDepth}</CardTitle>
                  <CardDescription>Shadow depth</CardDescription>
                </CardHeader>
              </CometCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Scale"
        subtitle="Sizes & variants"
        title="Card Sizes & Base Variants"
        description="Works cleanly across compact, standard, and roomy cards."
        specs={["sm / md / lg", "default / elevated / outline"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            {CARD_SIZES.map((size) => (
              <CometCard
                key={size}
                tone="primary"
                size={size}
                shadowDepth="subtle"
              >
                <CardHeader>
                  <CardTitle>Size {size}</CardTitle>
                  <CardDescription>Card density</CardDescription>
                </CardHeader>
              </CometCard>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {CARD_VARIANTS.map((variant) => (
              <CometCard
                key={variant}
                tone="violet"
                variant={variant}
                shadowDepth="subtle"
              >
                <CardHeader>
                  <CardTitle className="capitalize">{variant}</CardTitle>
                  <CardDescription>Base variant</CardDescription>
                </CardHeader>
              </CometCard>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
