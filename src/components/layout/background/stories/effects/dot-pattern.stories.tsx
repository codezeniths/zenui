import { useArgs } from "storybook/preview-api";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectHero,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  resolveBadgeColor,
} from "#storybook/kit";
import {
  DOT_PATTERN_NEUTRALS,
  DOT_PATTERN_VARIANTS,
  DotPattern,
  type DotPatternProps,
  type DotPatternVariant,
} from "../../effects/dot-pattern";
import type { PatternFade } from "../../effects/_shared/fade-mask";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

const FADE_OPTIONS = [
  { value: "none", label: "None" },
  { value: "radial", label: "Radial" },
  { value: "edges", label: "Edges" },
  { value: "center", label: "Center" },
  { value: "top", label: "Top" },
  { value: "bottom", label: "Bottom" },
  { value: "horizontal", label: "Horizontal" },
  { value: "vertical", label: "Vertical" },
] as const;

const MODE_OPTIONS = [
  { value: "static", label: "Static", glow: false },
  { value: "glow", label: "Glow", glow: true },
] as const;

const DENSITY_OPTIONS = [
  { value: "tight", label: "Tight", spacing: 14, cr: 1 },
  { value: "standard", label: "Standard", spacing: 24, cr: 1.5 },
  { value: "airy", label: "Airy", spacing: 36, cr: 2 },
] as const;

type ModeKey = (typeof MODE_OPTIONS)[number]["value"];
type DensityKey = (typeof DENSITY_OPTIONS)[number]["value"];

function deriveDensityKey(width?: number): DensityKey {
  if (width === undefined) return "standard";
  if (width <= 18) return "tight";
  if (width >= 30) return "airy";
  return "standard";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "dot-pattern"),
  component: DotPattern,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    width: 24,
    height: 24,
    x: 0,
    y: 0,
    cx: 1,
    cy: 1,
    cr: 1.5,
    variant: "primary",
    fade: "radial",
    glow: true,
  },
  argTypes: {
    width: { control: { type: "range", min: 10, max: 64, step: 2 } },
    height: { control: { type: "range", min: 10, max: 64, step: 2 } },
    x: { control: { type: "number", min: -24, max: 24, step: 1 } },
    y: { control: { type: "number", min: -24, max: 24, step: 1 } },
    cx: { control: { type: "number", min: 0, max: 20, step: 1 } },
    cy: { control: { type: "number", min: 0, max: 20, step: 1 } },
    cr: { control: { type: "range", min: 0.5, max: 4, step: 0.25 } },
    variant: { control: "select", options: [...DOT_PATTERN_VARIANTS] },
    fade: { control: "select", options: FADE_OPTIONS.map((o) => o.value) },
    glow: { control: "boolean" },
  },
});

export default meta;

function DotPatternStage({
  current,
  updateArgs,
}: {
  current: DotPatternProps;
  updateArgs: (patch: Partial<DotPatternProps>) => void;
}) {
  const activeVariant: DotPatternVariant = current.variant ?? "primary";
  const activeFade: PatternFade = current.fade ?? "radial";
  const activeMode: ModeKey = current.glow ? "glow" : "static";
  const activeDensity = deriveDensityKey(current.width);

  const controls = (
    <>
      <BackgroundEffectRoleSelect<DotPatternVariant>
        label="Color role"
        value={activeVariant}
        neutrals={DOT_PATTERN_NEUTRALS}
        onValueChange={(variant) => updateArgs({ variant })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<PatternFade>
        label="Fade mask"
        value={activeFade}
        options={FADE_OPTIONS}
        onValueChange={(fade) => updateArgs({ fade })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<ModeKey>
        label="Motion"
        value={activeMode}
        options={MODE_OPTIONS}
        onValueChange={(key) => {
          const preset = MODE_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ glow: preset.glow });
        }}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<DensityKey>
        label="Density"
        value={activeDensity}
        options={DENSITY_OPTIONS}
        onValueChange={(key) => {
          const preset = DENSITY_OPTIONS.find((item) => item.value === key);
          if (preset) {
            updateArgs({
              width: preset.spacing,
              height: preset.spacing,
              cr: preset.cr,
            });
          }
        }}
      />
    </>
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <DotPattern {...current} />
      <BackgroundEffectHero
        badge={`Dots · ${activeVariant}`}
        badgeColor={resolveBadgeColor(activeVariant)}
        heading="Texture with quiet precision"
        subtext="Resolution-independent SVG dots paired with full-canvas ambient glow matching the active color role."
        primaryAction="Get started"
        secondaryAction="Learn more"
      />
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Dot Pattern",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<DotPatternProps>();
    return (
      <DotPatternStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
