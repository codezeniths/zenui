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
  CANVAS_REVEAL_NEUTRALS,
  CANVAS_REVEAL_VARIANTS,
  CanvasRevealEffect,
  type CanvasRevealEffectProps,
  type CanvasRevealVariant,
} from "../../effects/canvas-reveal-effect";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

const SPEED_OPTIONS = [
  { value: "slow", label: "Slow", animationSpeed: 0.35 },
  { value: "balanced", label: "Balanced", animationSpeed: 0.8 },
  { value: "fast", label: "Fast", animationSpeed: 2 },
] as const;

const DENSITY_OPTIONS = [
  { value: "fine", label: "Fine", dotSize: 2, totalSize: 4 },
  { value: "standard", label: "Standard", dotSize: 3, totalSize: 6 },
  { value: "coarse", label: "Coarse", dotSize: 5, totalSize: 9 },
] as const;

const FADE_OPTIONS = [
  { value: "on", label: "On", showGradient: true },
  { value: "off", label: "Off", showGradient: false },
] as const;

type SpeedKey = (typeof SPEED_OPTIONS)[number]["value"];
type DensityKey = (typeof DENSITY_OPTIONS)[number]["value"];
type FadeKey = (typeof FADE_OPTIONS)[number]["value"];

function deriveSpeedKey(speed?: number): SpeedKey {
  if (speed === undefined) return "balanced";
  if (speed <= 0.5) return "slow";
  if (speed >= 1.4) return "fast";
  return "balanced";
}

function deriveDensityKey(totalSize?: number): DensityKey {
  if (totalSize === undefined) return "standard";
  if (totalSize <= 4) return "fine";
  if (totalSize >= 8) return "coarse";
  return "standard";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "canvas-reveal-effect"),
  component: CanvasRevealEffect,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    variant: "primary",
    animationSpeed: 0.8,
    dotSize: 3,
    totalSize: 6,
    showGradient: true,
    replayKey: 0,
  },
  argTypes: {
    variant: { control: "select", options: [...CANVAS_REVEAL_VARIANTS] },
    animationSpeed: { control: { type: "range", min: 0.1, max: 4, step: 0.1 } },
    dotSize: { control: { type: "range", min: 1, max: 10, step: 1 } },
    totalSize: { control: { type: "range", min: 2, max: 16, step: 1 } },
    showGradient: { control: "boolean" },
    replayKey: { control: { type: "number", min: 0, step: 1 } },
    colors: { control: "object" },
    opacities: { control: "object" },
    containerClassName: { control: "text" },
  },
});

export default meta;

function CanvasRevealStage({
  current,
  updateArgs,
}: {
  current: CanvasRevealEffectProps;
  updateArgs: (patch: Partial<CanvasRevealEffectProps>) => void;
}) {
  const activeVariant: CanvasRevealVariant = current.variant ?? "primary";
  const activeSpeed = deriveSpeedKey(current.animationSpeed);
  const activeDensity = deriveDensityKey(current.totalSize);
  const activeFade: FadeKey = current.showGradient === false ? "off" : "on";

  const controls = (
    <>
      <BackgroundEffectRoleSelect<CanvasRevealVariant>
        label="Color role"
        value={activeVariant}
        neutrals={CANVAS_REVEAL_NEUTRALS}
        onValueChange={(variant) => updateArgs({ variant, colors: undefined })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<SpeedKey>
        label="Reveal speed"
        value={activeSpeed}
        options={SPEED_OPTIONS}
        onValueChange={(key) => {
          const preset = SPEED_OPTIONS.find((item) => item.value === key);
          if (preset) {
            updateArgs({
              animationSpeed: preset.animationSpeed,
              replayKey: (current.replayKey ?? 0) + 1,
            });
          }
        }}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<DensityKey>
        label="Dot density"
        value={activeDensity}
        options={DENSITY_OPTIONS}
        onValueChange={(key) => {
          const preset = DENSITY_OPTIONS.find((item) => item.value === key);
          if (preset) {
            updateArgs({
              dotSize: preset.dotSize,
              totalSize: preset.totalSize,
            });
          }
        }}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<FadeKey>
        label="Fade"
        value={activeFade}
        options={FADE_OPTIONS}
        onValueChange={(key) => {
          const preset = FADE_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ showGradient: preset.showGradient });
        }}
      />
    </>
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <CanvasRevealEffect {...current} className="absolute inset-0" />
      <BackgroundEffectHero
        badge={`Shader · ${activeVariant}`}
        badgeColor={resolveBadgeColor(activeVariant)}
        heading="GPU dot-matrix reveal"
        subtext="A GLSL3 shader matrix that resolves semantic theme tokens live across light and dark modes."
        primaryAction="Get started"
        secondaryAction="Learn more"
      />
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Canvas Reveal Effect",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<CanvasRevealEffectProps>();
    return (
      <CanvasRevealStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
