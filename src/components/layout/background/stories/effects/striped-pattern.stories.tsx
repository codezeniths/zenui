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
  STRIPED_PATTERN_NEUTRALS,
  STRIPED_PATTERN_VARIANTS,
  StripedPattern,
  type StripedPatternProps,
  type StripedPatternVariant,
} from "../../effects/striped-pattern";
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

const DIRECTION_OPTIONS = [
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
] as const;

const DENSITY_OPTIONS = [
  { value: "fine", label: "Fine", size: 8, strokeWidth: 0.7 },
  { value: "standard", label: "Standard", size: 12, strokeWidth: 0.85 },
  { value: "wide", label: "Wide", size: 22, strokeWidth: 1.1 },
] as const;

type DirectionKey = (typeof DIRECTION_OPTIONS)[number]["value"];
type DensityKey = (typeof DENSITY_OPTIONS)[number]["value"];

function deriveDensityKey(width?: number): DensityKey {
  if (width === undefined) return "standard";
  if (width <= 9) return "fine";
  if (width >= 18) return "wide";
  return "standard";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "striped-pattern"),
  component: StripedPattern,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    direction: "left",
    width: 12,
    height: 12,
    strokeWidth: 0.85,
    variant: "primary",
    fade: "edges",
  },
  argTypes: {
    direction: { control: "inline-radio", options: ["left", "right"] },
    width: { control: { type: "range", min: 6, max: 32, step: 2 } },
    height: { control: { type: "range", min: 6, max: 32, step: 2 } },
    strokeWidth: { control: { type: "range", min: 0.4, max: 3, step: 0.1 } },
    variant: { control: "select", options: [...STRIPED_PATTERN_VARIANTS] },
    fade: { control: "select", options: FADE_OPTIONS.map((o) => o.value) },
  },
});

export default meta;

function StripedPatternStage({
  current,
  updateArgs,
}: {
  current: StripedPatternProps;
  updateArgs: (patch: Partial<StripedPatternProps>) => void;
}) {
  const activeVariant: StripedPatternVariant = current.variant ?? "primary";
  const activeFade: PatternFade = current.fade ?? "edges";
  const activeDirection: DirectionKey = current.direction ?? "left";
  const activeDensity = deriveDensityKey(current.width);

  const controls = (
    <>
      <BackgroundEffectRoleSelect<StripedPatternVariant>
        label="Color role"
        value={activeVariant}
        neutrals={STRIPED_PATTERN_NEUTRALS}
        onValueChange={(variant) => updateArgs({ variant })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<DirectionKey>
        label="Direction"
        value={activeDirection}
        options={DIRECTION_OPTIONS}
        onValueChange={(direction) => updateArgs({ direction })}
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
              width: preset.size,
              height: preset.size,
              strokeWidth: preset.strokeWidth,
            });
          }
        }}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<PatternFade>
        label="Fade mask"
        value={activeFade}
        options={FADE_OPTIONS}
        onValueChange={(fade) => updateArgs({ fade })}
      />
    </>
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <StripedPattern {...current} />
      <BackgroundEffectHero
        badge={`Stripes · ${activeVariant}`}
        badgeColor={resolveBadgeColor(activeVariant)}
        heading="Drafting precision in motion"
        subtext="Crisp diagonal SVG hatching with tunable direction, spacing, fade masks, and semantic color roles."
        primaryAction="Get started"
        secondaryAction="Learn more"
      />
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Striped Pattern",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<StripedPatternProps>();
    return (
      <StripedPatternStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
