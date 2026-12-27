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
import { BorderBeamCard } from "../../effects/border-beam";

const DURATIONS = [3, 6, 10, 14] as const;
const BEAM_SIZES = [60, 110, 160] as const;
const CARD_SIZES = ["sm", "md", "lg"] as const;
const CARD_VARIANTS = ["default", "elevated", "outline"] as const;

const meta = preview.meta({
  ...title("panels", "card", "Effects", "border-beam"),
  component: BorderBeamCard,
  tags: ["autodocs"],
  args: {
    tone: "primary",
    colorFrom: "",
    colorTo: "",
    beamSize: 100,
    duration: 6,
    borderWidth: 1.5,
    reverse: false,
    variant: "default",
    size: "default",
  },
  argTypes: {
    tone: { control: "select", options: CARD_EFFECT_TONES },
    colorFrom: { control: "text" },
    colorTo: { control: "text" },
    beamSize: { control: { type: "number", min: 40, max: 240, step: 10 } },
    duration: { control: { type: "number", min: 1, max: 20, step: 0.5 } },
    borderWidth: { control: { type: "number", min: 1, max: 4, step: 0.5 } },
    reverse: { control: "boolean" },
    variant: { control: "inline-radio", options: CARD_VARIANTS },
    size: { control: "inline-radio", options: CARD_SIZES },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="BorderBeamCard"
      title="Interactive Playground"
      description="Tune beam tone, custom start/end colors, beam length, cycle duration, border width, travel direction, and base Card props."
      specs={["mask-composite: intersect", "offset-path", "17 tones"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <BorderBeamCard
        {...args}
        colorFrom={args.colorFrom || undefined}
        colorTo={args.colorTo || undefined}
        className="w-full max-w-md"
      >
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle>Traveling border beam</CardTitle>
            <Badge
              variant="tint"
              color={isCardEffectTone(args.tone) ? args.tone : "primary"}
              size="sm"
            >
              {args.reverse ? "Reverse" : "Forward"}
            </Badge>
          </div>
          <CardDescription>
            Tight border-hugging specular glow with zero inward bleed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Typography variant="subtext" color="muted">
            Rendered via `.zen-card-border-beam-mask` in card.css with full
            reduced-motion suppression.
          </Typography>
        </CardContent>
      </BorderBeamCard>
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
        title="Perimeter Laser Beam"
        description="Continuous glowing beam tracing the card perimeter along a CSS offset-path."
        specs={[
          "data-effect=border-beam",
          "dual masked track",
          "reduced-motion",
        ]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <BorderBeamCard
          tone="cyan"
          colorTo="indigo"
          beamSize={130}
          duration={6}
          className="w-full max-w-lg"
        >
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Deployment pipeline</CardTitle>
              <Badge variant="tint" color="cyan" size="sm">
                Active
              </Badge>
            </div>
            <CardDescription>
              Edge-clipped rim glow keeping interior content completely clear.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Typography variant="subtext" color="muted">
              Supports reverse travel, dual custom colors, and tunable border
              stroke width.
            </Typography>
          </CardContent>
        </BorderBeamCard>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Semantic & Categorical Tones"
        description="Every tone maps directly to design-system tokens with mode-adaptive OKLab mixing."
        specs={["17 roles", "OKLab trail"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {CARD_EFFECT_TONES.map((tone) => (
              <BorderBeamCard key={tone} tone={tone} size="sm" beamSize={90}>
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
              </BorderBeamCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Tuning"
        subtitle="Speed, size & direction"
        title="Duration Ladder, Beam Lengths & Reverse Travel"
        description="Adjust orbit cadence, arc length, and travel direction to match card emphasis."
        specs={["3s–14s", "60–160px", "forward / reverse"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={4}>
            {DURATIONS.map((duration) => (
              <BorderBeamCard
                key={duration}
                tone="violet"
                duration={duration}
                size="sm"
              >
                <CardHeader>
                  <CardTitle>{duration}s loop</CardTitle>
                  <CardDescription>Orbit duration</CardDescription>
                </CardHeader>
              </BorderBeamCard>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {BEAM_SIZES.map((beamSize, index) => (
              <BorderBeamCard
                key={beamSize}
                tone="emerald"
                beamSize={beamSize}
                reverse={index % 2 === 1}
                borderWidth={index === 2 ? 2.5 : 1.5}
                size="sm"
              >
                <CardHeader>
                  <CardTitle>{beamSize}px beam</CardTitle>
                  <CardDescription>
                    {index % 2 === 1
                      ? "Reverse direction"
                      : "Forward direction"}
                  </CardDescription>
                </CardHeader>
              </BorderBeamCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Scale"
        subtitle="Sizes & variants"
        title="Card Sizes & Base Variants"
        description="Perimeter beam adapts cleanly across radius, padding, and surface variants."
        specs={["sm / md / lg", "default / elevated / outline"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            {CARD_SIZES.map((size) => (
              <BorderBeamCard key={size} tone="primary" size={size}>
                <CardHeader>
                  <CardTitle>Size {size}</CardTitle>
                  <CardDescription>Density preset</CardDescription>
                </CardHeader>
                <CardContent>
                  <Typography variant="subtext" color="muted">
                    Border track follows card corner radius.
                  </Typography>
                </CardContent>
              </BorderBeamCard>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {CARD_VARIANTS.map((variant) => (
              <BorderBeamCard key={variant} tone="amber" variant={variant}>
                <CardHeader>
                  <CardTitle className="capitalize">{variant}</CardTitle>
                  <CardDescription>Base variant</CardDescription>
                </CardHeader>
                <CardContent>
                  <Typography variant="subtext" color="muted">
                    Compatible with solid, elevated, and outlined cards.
                  </Typography>
                </CardContent>
              </BorderBeamCard>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
