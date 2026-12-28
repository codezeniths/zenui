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
import { MagicCard } from "../../effects/magic-card";

const CARD_SIZES = ["sm", "md", "lg"] as const;
const CARD_VARIANTS = ["default", "elevated", "outline"] as const;

const meta = preview.meta({
  ...title("panels", "card", "Effects", "magic-card"),
  component: MagicCard,
  tags: ["!autodocs"],
  args: {
    tone: "primary",
    mode: "gradient",
    gradientSize: 260,
    gradientOpacity: 0.8,
    variant: "default",
    size: "default",
  },
  argTypes: {
    tone: { control: "select", options: CARD_EFFECT_TONES },
    mode: { control: "inline-radio", options: ["gradient", "orb"] },
    gradientSize: { control: { type: "number", min: 120, max: 420, step: 10 } },
    gradientOpacity: {
      control: { type: "number", min: 0.1, max: 1, step: 0.05 },
    },
    gradientFrom: { control: "select", options: CARD_EFFECT_TONES },
    gradientTo: { control: "select", options: CARD_EFFECT_TONES },
    variant: { control: "inline-radio", options: CARD_VARIANTS },
    size: { control: "inline-radio", options: CARD_SIZES },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Magic Card",
  render: (args) => {
    const shared = {
      tone: args.tone,
      gradientSize: args.gradientSize,
      gradientFrom: args.gradientFrom,
      gradientTo: args.gradientTo,
      variant: args.variant,
      size: args.size,
      className: "w-full max-w-md",
    };
    const body = (
      <>
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle>Magic spotlight card</CardTitle>
            <Badge
              variant="tint"
              color={isCardEffectTone(args.tone) ? args.tone : "primary"}
              size="sm"
            >
              {args.mode ?? "gradient"}
            </Badge>
          </div>
          <CardDescription>
            Move your pointer inside the card to inspect border torch and orb
            modes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Typography variant="subtext" color="muted">
            Uses `.zen-gradient-hover-border` from card.css in gradient mode.
          </Typography>
        </CardContent>
      </>
    );
    return (
      <div className="flex flex-col gap-6">
        <Stage
          category="Effects"
          subtitle="MagicCard"
          title="Interactive Playground"
          description="Toggle between gradient torch border mode and kinetic spring-damped orb mode."
          specs={["gradient / orb", "spring tracking", "17 tones"]}
          surface="ambient"
          align="center"
          height="fit"
        >
          {args.mode === "orb" ? (
            <MagicCard {...shared} mode="orb">
              {body}
            </MagicCard>
          ) : (
            <MagicCard
              {...shared}
              mode="gradient"
              gradientOpacity={args.gradientOpacity}
            >
              {body}
            </MagicCard>
          )}
        </Stage>

        <Stage
          category="Base"
          subtitle="Default hero"
          title="Gradient Torch & Kinetic Orb Modes"
          description="Dual interaction modes built around a single Card container with automatic global blur reset."
          specs={["data-effect=magic-card", "reduced-motion safe"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto w-full max-w-5xl">
            <Matrix columns={2}>
              <MagicCard
                tone="fuchsia"
                gradientTo="indigo"
                mode="gradient"
                gradientSize={260}
              >
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle>Gradient mode</CardTitle>
                    <Badge variant="tint" color="fuchsia" size="sm">
                      Torch
                    </Badge>
                  </div>
                  <CardDescription>
                    Cursor-tracking masked border highlight plus soft interior
                    wash.
                  </CardDescription>
                </CardHeader>
              </MagicCard>

              <MagicCard
                mode="orb"
                glowFrom="violet"
                glowTo="cyan"
                glowSize={280}
                glowOpacity={0.65}
              >
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle>Orb mode</CardTitle>
                    <Badge variant="tint" color="cyan" size="sm">
                      Kinetic
                    </Badge>
                  </div>
                  <CardDescription>
                    Spring-damped glowing sphere drifting beneath foreground
                    content.
                  </CardDescription>
                </CardHeader>
              </MagicCard>
            </Matrix>
          </div>
        </Stage>

        <Stage
          category="Palettes"
          subtitle="17 color roles"
          title="All 17 Semantic & Categorical Tones"
          description="Hover across cards to see each semantic role drive both border spotlight and interior tint."
          specs={["17 roles", "OKLab alpha"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto w-full max-w-6xl">
            <Matrix columns={4}>
              {CARD_EFFECT_TONES.map((tone) => (
                <MagicCard key={tone} tone={tone} mode="gradient" size="sm">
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
                </MagicCard>
              ))}
            </Matrix>
          </div>
        </Stage>

        <Stage
          category="Tuning"
          subtitle="Orb configurations"
          title="Ambient Orb Sizes & Token Pairs"
          description="Orb mode rests centered and softly expands to follow the cursor on hover."
          specs={["glowSize", "glowOpacity", "glowFrom / glowTo"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto w-full max-w-6xl">
            <Matrix columns={3}>
              <MagicCard
                mode="orb"
                glowFrom="emerald"
                glowTo="teal"
                glowSize={200}
                glowOpacity={0.65}
                size="sm"
              >
                <CardHeader>
                  <CardTitle>Compact emerald orb</CardTitle>
                  <CardDescription>200px sphere</CardDescription>
                </CardHeader>
              </MagicCard>

              <MagicCard
                mode="orb"
                glowFrom="amber"
                glowTo="rose"
                glowSize={280}
                glowOpacity={0.7}
                size="sm"
              >
                <CardHeader>
                  <CardTitle>Warm amber–rose orb</CardTitle>
                  <CardDescription>280px sphere</CardDescription>
                </CardHeader>
              </MagicCard>

              <MagicCard
                mode="orb"
                glowFrom="cyan"
                glowTo="indigo"
                glowSize={340}
                glowOpacity={0.65}
                size="sm"
              >
                <CardHeader>
                  <CardTitle>Wide cyan–indigo orb</CardTitle>
                  <CardDescription>340px sphere</CardDescription>
                </CardHeader>
              </MagicCard>
            </Matrix>
          </div>
        </Stage>

        <Stage
          category="Scale"
          subtitle="Sizes & variants"
          title="Card Sizes & Base Variants"
          description="Compatible with every Card size tier and base elevation variant."
          specs={["sm / md / lg", "default / elevated / outline"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
            <Matrix columns={3}>
              {CARD_SIZES.map((size) => (
                <MagicCard
                  key={size}
                  tone="primary"
                  mode="gradient"
                  size={size}
                >
                  <CardHeader>
                    <CardTitle>Size {size}</CardTitle>
                    <CardDescription>Density preset</CardDescription>
                  </CardHeader>
                </MagicCard>
              ))}
            </Matrix>

            <Matrix columns={3}>
              {CARD_VARIANTS.map((variant) => (
                <MagicCard
                  key={variant}
                  tone="violet"
                  mode="orb"
                  variant={variant}
                >
                  <CardHeader>
                    <CardTitle className="capitalize">{variant}</CardTitle>
                    <CardDescription>Base variant</CardDescription>
                  </CardHeader>
                </MagicCard>
              ))}
            </Matrix>
          </div>
        </Stage>
      </div>
    );
  },
});
