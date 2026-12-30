import { useArgs } from "storybook/preview-api";

import {
  AnimatedGridPattern,
  type AnimatedGridPatternProps,
} from "../../effects/animated-grid-pattern";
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
  GRID_PATTERN_NEUTRALS,
  GRID_PATTERN_VARIANTS,
  type GridPatternVariant,
} from "../../effects/_shared/grid-variants";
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

const TIMING_OPTIONS = [
  { value: "continuous", label: "Continuous", repeatDelay: 0 },
  { value: "staggered", label: "Staggered", repeatDelay: 0.8 },
  { value: "sparse", label: "Sparse", repeatDelay: 2.4 },
] as const;

const SPEED_OPTIONS = [
  { value: "slow", label: "Slow", duration: 5.5 },
  { value: "balanced", label: "Balanced", duration: 2.8 },
  { value: "fast", label: "Fast", duration: 0.9 },
] as const;

const DENSITY_OPTIONS = [
  { value: "airy", label: "Airy", cell: 60, numSquares: 10 },
  { value: "standard", label: "Standard", cell: 40, numSquares: 22 },
  { value: "dense", label: "Dense", cell: 24, numSquares: 40 },
] as const;

type TimingKey = (typeof TIMING_OPTIONS)[number]["value"];
type SpeedKey = (typeof SPEED_OPTIONS)[number]["value"];
type DensityKey = (typeof DENSITY_OPTIONS)[number]["value"];

function deriveTimingKey(repeatDelay?: number): TimingKey {
  if (repeatDelay === undefined) return "staggered";
  if (repeatDelay <= 0.15) return "continuous";
  if (repeatDelay >= 1.6) return "sparse";
  return "staggered";
}

function deriveSpeedKey(duration?: number): SpeedKey {
  if (duration === undefined) return "balanced";
  if (duration >= 4.2) return "slow";
  if (duration <= 1.5) return "fast";
  return "balanced";
}

function deriveDensityKey(width?: number): DensityKey {
  if (width === undefined) return "standard";
  if (width >= 50) return "airy";
  if (width <= 30) return "dense";
  return "standard";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "animated-grid-pattern"),
  component: AnimatedGridPattern,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    width: 40,
    height: 40,
    x: -1,
    y: -1,
    strokeDasharray: "0",
    numSquares: 22,
    minDistance: 2,
    maxOpacity: 0.72,
    duration: 2.8,
    repeatDelay: 0.8,
    variant: "primary",
    fade: "radial",
    seed: 1,
  },
  argTypes: {
    width: { control: { type: "range", min: 16, max: 96, step: 4 } },
    height: { control: { type: "range", min: 16, max: 96, step: 4 } },
    x: { control: { type: "number", min: -40, max: 40, step: 1 } },
    y: { control: { type: "number", min: -40, max: 40, step: 1 } },
    strokeDasharray: { control: "text" },
    numSquares: { control: { type: "range", min: 1, max: 48, step: 1 } },
    minDistance: { control: { type: "range", min: 0, max: 8, step: 1 } },
    maxOpacity: { control: { type: "range", min: 0.1, max: 1, step: 0.05 } },
    duration: { control: { type: "range", min: 1, max: 10, step: 0.5 } },
    repeatDelay: { control: { type: "range", min: 0, max: 4, step: 0.2 } },
    variant: { control: "select", options: [...GRID_PATTERN_VARIANTS] },
    fade: {
      control: "select",
      options: FADE_OPTIONS.map((option) => option.value),
    },
    seed: { control: { type: "number", min: 1, max: 999, step: 1 } },
    lineClassName: { control: "text" },
    squaresClassName: { control: "text" },
  },
});

export default meta;

function AnimatedGridStage({
  current,
  updateArgs,
}: {
  current: AnimatedGridPatternProps;
  updateArgs: (patch: Partial<AnimatedGridPatternProps>) => void;
}) {
  const activeVariant: GridPatternVariant = current.variant ?? "primary";
  const activeFade: PatternFade = current.fade ?? "radial";
  const activeTiming = deriveTimingKey(current.repeatDelay);
  const activeSpeed = deriveSpeedKey(current.duration);
  const activeDensity = deriveDensityKey(current.width);

  const controls = (
    <>
      <BackgroundEffectRoleSelect<GridPatternVariant>
        label="Color role"
        value={activeVariant}
        neutrals={GRID_PATTERN_NEUTRALS}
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
      <BackgroundEffectTabs<TimingKey>
        label="Timing"
        value={activeTiming}
        options={TIMING_OPTIONS}
        onValueChange={(key) => {
          const preset = TIMING_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ repeatDelay: preset.repeatDelay });
        }}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<SpeedKey>
        label="Speed"
        value={activeSpeed}
        options={SPEED_OPTIONS}
        onValueChange={(key) => {
          const preset = SPEED_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ duration: preset.duration });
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
              width: preset.cell,
              height: preset.cell,
              numSquares: preset.numSquares,
            });
          }
        }}
      />
    </>
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <AnimatedGridPattern {...current} />
      <BackgroundEffectHero
        badge={`Grid · ${activeVariant}`}
        badgeColor={resolveBadgeColor(activeVariant)}
        heading="Structured motion at scale"
        subtext="A calm coordinate matrix built from semantic tokens, distant cell pacing, and reduced-motion stability."
        primaryAction="Get started"
        secondaryAction="Learn more"
      />
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Animated Grid Pattern",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<AnimatedGridPatternProps>();
    return (
      <AnimatedGridStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
