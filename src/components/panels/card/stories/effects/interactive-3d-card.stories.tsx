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
import { Interactive3DCard } from "../../effects/interactive-3d-card";

const DEPTHS = [6, 15, 25] as const;
const CARD_SIZES = ["sm", "md", "lg"] as const;
const CARD_VARIANTS = ["default", "elevated", "outline"] as const;

const meta = preview.meta({
  ...title("panels", "card", "Effects", "interactive-3d-card"),
  component: Interactive3DCard,
  tags: ["autodocs"],
  args: {
    tone: "indigo",
    rotateDepth: 15,
    glareOpacity: 0.16,
    variant: "default",
    size: "default",
  },
  argTypes: {
    tone: { control: "select", options: CARD_EFFECT_TONES },
    rotateDepth: { control: { type: "number", min: 0, max: 35, step: 1 } },
    glareOpacity: { control: { type: "number", min: 0, max: 0.6, step: 0.02 } },
    glareColor: { control: "text" },
    variant: { control: "inline-radio", options: CARD_VARIANTS },
    size: { control: "inline-radio", options: CARD_SIZES },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="Interactive3DCard"
      title="Interactive Playground"
      description="Decoupled static-stage 3D tilt preventing recursive edge jitter while gliding a specular sheen across the card."
      specs={["zen-card-perspective-1000", "static hit box", "17 tones"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <Interactive3DCard {...args} className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle>Static-stage 3D tilt</CardTitle>
            <Badge
              variant="tint"
              color={isCardEffectTone(args.tone) ? args.tone : "primary"}
              size="sm"
            >
              {args.rotateDepth}°
            </Badge>
          </div>
          <CardDescription>
            Hover edges confidently — the pointer stage never transforms.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Typography variant="subtext" color="muted">
            Adjust tilt angle, glare opacity, semantic tone, and base Card
            props.
          </Typography>
        </CardContent>
      </Interactive3DCard>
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
        title="Jitter-Free Perspective Tilt"
        description="Outer stationary container tracks pointer coordinates smoothly across the rotating inner card."
        specs={["data-effect=interactive-3d-card", "reduced-motion safe"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <Interactive3DCard
          tone="indigo"
          rotateDepth={14}
          glareOpacity={0.22}
          className="w-full max-w-lg"
        >
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Tactile hardware surface</CardTitle>
              <Badge variant="tint" color="indigo" size="sm">
                Tilt
              </Badge>
            </div>
            <CardDescription>
              Spring-smoothed rotation paired with a subtle radial sheen.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Typography variant="subtext" color="muted">
              Uses `.zen-card-perspective-1000` and `.zen-card-preserve-3d` from
              card.css.
            </Typography>
          </CardContent>
        </Interactive3DCard>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Specular Sheen Tones"
        description="Hover across cards to see each semantic tone tint the moving reflection."
        specs={["17 roles", "OKLab sheen"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {CARD_EFFECT_TONES.map((tone) => (
              <Interactive3DCard
                key={tone}
                tone={tone}
                rotateDepth={10}
                glareOpacity={0.24}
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
              </Interactive3DCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Tuning"
        subtitle="Tilt angle"
        title="Rotation Depth Comparison"
        description="Scale from restrained dashboard tilt up to expressive showcase tilt."
        specs={["6° / 15° / 25°"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={3}>
            {DEPTHS.map((rotateDepth) => (
              <Interactive3DCard
                key={rotateDepth}
                tone="cyan"
                rotateDepth={rotateDepth}
                size="sm"
              >
                <CardHeader>
                  <CardTitle>{rotateDepth}° max tilt</CardTitle>
                  <CardDescription>
                    Hover corner to compare depth
                  </CardDescription>
                </CardHeader>
              </Interactive3DCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Scale"
        subtitle="Sizes & variants"
        title="Card Sizes & Base Variants"
        description="Maintains clean padding and surface borders across all Card variants."
        specs={["sm / md / lg", "default / elevated / outline"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            {CARD_SIZES.map((size) => (
              <Interactive3DCard key={size} tone="primary" size={size}>
                <CardHeader>
                  <CardTitle>Size {size}</CardTitle>
                  <CardDescription>Density tier</CardDescription>
                </CardHeader>
              </Interactive3DCard>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {CARD_VARIANTS.map((variant) => (
              <Interactive3DCard key={variant} tone="emerald" variant={variant}>
                <CardHeader>
                  <CardTitle className="capitalize">{variant}</CardTitle>
                  <CardDescription>Base variant</CardDescription>
                </CardHeader>
              </Interactive3DCard>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
