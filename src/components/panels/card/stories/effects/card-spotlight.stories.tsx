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
import { CardSpotlight } from "../../effects/card-spotlight";

const SPEEDS = [1.5, 4, 7] as const;
const DOT_SIZES = [2, 3, 4] as const;
const CARD_SIZES = ["sm", "md", "lg"] as const;
const CARD_VARIANTS = ["default", "elevated", "outline"] as const;

const meta = preview.meta({
  ...title("panels", "card", "Effects", "card-spotlight"),
  component: CardSpotlight,
  tags: ["autodocs"],
  args: {
    tone: "primary",
    radius: 350,
    animationSpeed: 4,
    dotSize: 3,
    cardRadius: "default",
    variant: "default",
    size: "default",
  },
  argTypes: {
    tone: { control: "select", options: CARD_EFFECT_TONES },
    radius: { control: { type: "number", min: 120, max: 520, step: 10 } },
    animationSpeed: {
      control: { type: "number", min: 0.5, max: 10, step: 0.5 },
    },
    dotSize: { control: { type: "number", min: 1, max: 6, step: 1 } },
    cardRadius: {
      control: "inline-radio",
      options: ["sm", "md", "lg", "xl", "2xl", "default"],
    },
    variant: { control: "inline-radio", options: CARD_VARIANTS },
    size: { control: "inline-radio", options: CARD_SIZES },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="CardSpotlight"
      title="Interactive Playground"
      description="Move your pointer across the card to reveal an animated semantic-tinted dot matrix beneath the cursor."
      specs={["2D canvas matrix", "radial ripple pulse", "17 tones"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <CardSpotlight {...args} className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle>Spotlight dot matrix</CardTitle>
            <Badge
              variant="tint"
              color={isCardEffectTone(args.tone) ? args.tone : "primary"}
              size="sm"
            >
              Hover me
            </Badge>
          </div>
          <CardDescription>
            Zero-dependency canvas recreating the CanvasRevealEffect ripple.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Typography variant="subtext" color="muted">
            Adjust spotlight radius, dot size, animation speed, and semantic
            tone using Controls.
          </Typography>
        </CardContent>
      </CardSpotlight>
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
        title="Cursor Spotlight Reveal"
        description="Hover to trigger an outward ripple sweep across a semantic-tinted dot matrix."
        specs={[
          "data-effect=card-spotlight",
          "theme-reactive",
          "reduced-motion",
        ]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <CardSpotlight tone="violet" className="w-full max-w-lg">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Interactive discovery</CardTitle>
              <Badge variant="tint" color="violet" size="sm">
                Canvas
              </Badge>
            </div>
            <CardDescription>
              Pointer entry replays the radial reveal pulse from center.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Typography variant="subtext" color="muted">
              Supports optional RGB revealColors arrays or automatic semantic
              CSS token resolution.
            </Typography>
          </CardContent>
        </CardSpotlight>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Semantic & Categorical Tones"
        description="Hover any card to inspect its resolved dot-matrix color token."
        specs={["17 roles", "live theme sync"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {CARD_EFFECT_TONES.map((tone) => (
              <CardSpotlight key={tone} tone={tone} size="sm" radius={220}>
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
              </CardSpotlight>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Tuning"
        subtitle="Speed & dot size"
        title="Ripple Cadence & Dot Density"
        description="Control animationSpeed and dotSize for subtle micro-texture or bold halftone reveals."
        specs={["1.5–7 speed", "2–4px dots"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            {SPEEDS.map((animationSpeed) => (
              <CardSpotlight
                key={animationSpeed}
                tone="cyan"
                animationSpeed={animationSpeed}
                size="sm"
              >
                <CardHeader>
                  <CardTitle>Speed {animationSpeed}x</CardTitle>
                  <CardDescription>Hover to replay intro sweep</CardDescription>
                </CardHeader>
              </CardSpotlight>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {DOT_SIZES.map((dotSize) => (
              <CardSpotlight
                key={dotSize}
                tone="emerald"
                dotSize={dotSize}
                size="sm"
              >
                <CardHeader>
                  <CardTitle>{dotSize}px dots</CardTitle>
                  <CardDescription>
                    Grid cell spacing scales with dot size
                  </CardDescription>
                </CardHeader>
              </CardSpotlight>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Scale"
        subtitle="Sizes & variants"
        title="Card Sizes & Base Variants"
        description="Spotlight mask clips accurately to Card bounds across density and variant combinations."
        specs={["sm / md / lg", "default / elevated / outline"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            {CARD_SIZES.map((size) => (
              <CardSpotlight key={size} tone="indigo" size={size}>
                <CardHeader>
                  <CardTitle>Size {size}</CardTitle>
                  <CardDescription>Hover to reveal dots</CardDescription>
                </CardHeader>
              </CardSpotlight>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {CARD_VARIANTS.map((variant) => (
              <CardSpotlight key={variant} tone="amber" variant={variant}>
                <CardHeader>
                  <CardTitle className="capitalize">{variant}</CardTitle>
                  <CardDescription>Base variant</CardDescription>
                </CardHeader>
              </CardSpotlight>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
