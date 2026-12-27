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
  OrbitalRingsCard,
  type OrbitalRingsIntensity,
  type OrbitalRingsPlacement,
  type OrbitalRingsSize,
} from "../../effects/orbital-rings";

const PLACEMENTS: readonly OrbitalRingsPlacement[] = [
  "split-right",
  "top-right-cluster",
  "bottom-right",
  "diagonal",
];

const RING_SIZES: readonly OrbitalRingsSize[] = ["sm", "md", "lg"];
const INTENSITIES: readonly OrbitalRingsIntensity[] = [
  "whisper",
  "subtle",
  "soft",
];
const CARD_SIZES = ["sm", "md", "lg"] as const;
const CARD_VARIANTS = ["default", "elevated", "outline"] as const;

const meta = preview.meta({
  ...title("panels", "card", "Effects", "orbital-rings"),
  component: OrbitalRingsCard,
  tags: ["autodocs"],
  args: {
    tone: "primary",
    secondaryTone: "cyan",
    placement: "split-right",
    ringSize: "md",
    intensity: "subtle",
    bordered: true,
    hoverScale: true,
    variant: "default",
    size: "default",
  },
  argTypes: {
    tone: { control: "select", options: CARD_EFFECT_TONES },
    secondaryTone: { control: "select", options: CARD_EFFECT_TONES },
    placement: { control: "select", options: PLACEMENTS },
    ringSize: { control: "inline-radio", options: RING_SIZES },
    intensity: { control: "inline-radio", options: INTENSITIES },
    bordered: { control: "boolean" },
    hoverScale: { control: "boolean" },
    variant: { control: "inline-radio", options: CARD_VARIANTS },
    size: { control: "inline-radio", options: CARD_SIZES },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="OrbitalRingsCard"
      title="Interactive Playground"
      description="Tune primary/secondary tokens, arc placement, ring scale, tint intensity, hairline borders, and hover expansion."
      specs={["4 placements", "3 intensities", "17 tones"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <OrbitalRingsCard {...args} className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle>Orbital corner arcs</CardTitle>
            <Badge
              variant="tint"
              color={isCardEffectTone(args.tone) ? args.tone : "primary"}
              size="sm"
            >
              {args.placement}
            </Badge>
          </div>
          <CardDescription>
            Layered translucent discs expanding gently on hover.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Typography variant="subtext" color="muted">
            Rendered behind card content with zero contrast loss in light or
            dark themes.
          </Typography>
        </CardContent>
      </OrbitalRingsCard>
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
        title="Layered Orbital Geometry"
        description="Decorative corner arcs anchored cleanly inside an isolated Card stacking context."
        specs={[
          "data-effect=orbital-rings",
          "OKLab arcs",
          "reduced-motion safe",
        ]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <OrbitalRingsCard
          tone="amber"
          secondaryTone="orange"
          placement="diagonal"
          intensity="soft"
          className="w-full max-w-lg"
        >
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Quarterly summary</CardTitle>
              <Badge variant="tint" color="amber" size="sm">
                Arcs
              </Badge>
            </div>
            <CardDescription>
              Hover to trigger the gentle orbital scale transition.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Typography variant="subtext" color="muted">
              Optional hairline borders frame each translucent disc crisply.
            </Typography>
          </CardContent>
        </OrbitalRingsCard>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Semantic & Categorical Tones"
        description="Every tone resolves straight to CSS tokens for ring fills and borders."
        specs={["17 roles", "OKLab borders"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {CARD_EFFECT_TONES.map((tone) => (
              <OrbitalRingsCard
                key={tone}
                tone={tone}
                placement="split-right"
                intensity="soft"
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
              </OrbitalRingsCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Presets"
        subtitle="Placements & intensities"
        title="Arc Placements & Opacity Levels"
        description="Explore all four geometric layouts alongside whisper, subtle, and soft intensities."
        specs={["4 placements", "3 intensities", "bordered toggle"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={4}>
            {PLACEMENTS.map((placement) => (
              <OrbitalRingsCard
                key={placement}
                tone="teal"
                secondaryTone="cyan"
                placement={placement}
                intensity="soft"
                size="sm"
              >
                <CardHeader>
                  <CardTitle>{placement}</CardTitle>
                  <CardDescription>Placement preset</CardDescription>
                </CardHeader>
              </OrbitalRingsCard>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {INTENSITIES.map((intensity, index) => (
              <OrbitalRingsCard
                key={intensity}
                tone="indigo"
                placement="top-right-cluster"
                intensity={intensity}
                bordered={index !== 1}
                size="sm"
              >
                <CardHeader>
                  <CardTitle className="capitalize">{intensity}</CardTitle>
                  <CardDescription>
                    {index !== 1 ? "Bordered arcs" : "Borderless arcs"}
                  </CardDescription>
                </CardHeader>
              </OrbitalRingsCard>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Scale"
        subtitle="Sizes & variants"
        title="Card Sizes & Base Variants"
        description="Ring geometry clips cleanly to Card bounds across every density and surface variant."
        specs={["sm / md / lg", "default / elevated / outline"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            {CARD_SIZES.map((size) => (
              <OrbitalRingsCard key={size} tone="violet" size={size}>
                <CardHeader>
                  <CardTitle>Size {size}</CardTitle>
                  <CardDescription>Card density</CardDescription>
                </CardHeader>
              </OrbitalRingsCard>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {CARD_VARIANTS.map((variant) => (
              <OrbitalRingsCard key={variant} tone="emerald" variant={variant}>
                <CardHeader>
                  <CardTitle className="capitalize">{variant}</CardTitle>
                  <CardDescription>Base variant</CardDescription>
                </CardHeader>
              </OrbitalRingsCard>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
