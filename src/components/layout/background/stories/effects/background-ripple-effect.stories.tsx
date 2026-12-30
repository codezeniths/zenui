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
  BackgroundRippleEffect,
  type BackgroundRippleEffectProps,
  RIPPLE_GRID_NEUTRALS,
  RIPPLE_GRID_VARIANTS,
  type RippleGridVariant,
} from "../../effects/background-ripple-effect";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

const DENSITY_OPTIONS = [
  { value: "fine", label: "Fine", cellSize: 36 },
  { value: "standard", label: "Standard", cellSize: 56 },
  { value: "broad", label: "Broad", cellSize: 84 },
] as const;

const WAVE_OPTIONS = [
  { value: "slow", label: "Slow", speed: 0.5 },
  { value: "normal", label: "Normal", speed: 1 },
  { value: "snappy", label: "Snappy", speed: 2.2 },
] as const;

type DensityKey = (typeof DENSITY_OPTIONS)[number]["value"];
type WaveKey = (typeof WAVE_OPTIONS)[number]["value"];

function deriveDensityKey(cellSize?: number): DensityKey {
  if (cellSize === undefined) return "standard";
  if (cellSize <= 44) return "fine";
  if (cellSize >= 72) return "broad";
  return "standard";
}

function deriveWaveKey(speed?: number): WaveKey {
  if (speed === undefined) return "normal";
  if (speed <= 0.7) return "slow";
  if (speed >= 1.6) return "snappy";
  return "normal";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "background-ripple-effect"),
  component: BackgroundRippleEffect,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    cellSize: 56,
    speed: 1,
    pulseOnChange: true,
    variant: "primary",
  },
  argTypes: {
    rows: { control: { type: "range", min: 3, max: 24, step: 1 } },
    cols: { control: { type: "range", min: 4, max: 48, step: 1 } },
    cellSize: { control: { type: "range", min: 24, max: 96, step: 4 } },
    speed: { control: { type: "range", min: 0.3, max: 3, step: 0.1 } },
    pulseOnChange: { control: "boolean" },
    variant: { control: "select", options: [...RIPPLE_GRID_VARIANTS] },
    borderColor: { control: "text" },
    fillColor: { control: "text" },
  },
});

export default meta;

function BackgroundRippleStage({
  current,
  updateArgs,
}: {
  current: BackgroundRippleEffectProps;
  updateArgs: (patch: Partial<BackgroundRippleEffectProps>) => void;
}) {
  const activeVariant: RippleGridVariant = current.variant ?? "primary";
  const activeDensity = deriveDensityKey(current.cellSize);
  const activeWave = deriveWaveKey(current.speed);

  const controls = (
    <>
      <BackgroundEffectRoleSelect<RippleGridVariant>
        label="Color role"
        value={activeVariant}
        neutrals={RIPPLE_GRID_NEUTRALS}
        onValueChange={(variant) => updateArgs({ variant })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<DensityKey>
        label="Cell density"
        value={activeDensity}
        options={DENSITY_OPTIONS}
        onValueChange={(key) => {
          const preset = DENSITY_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ cellSize: preset.cellSize });
        }}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<WaveKey>
        label="Wave speed"
        value={activeWave}
        options={WAVE_OPTIONS}
        onValueChange={(key) => {
          const preset = WAVE_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ speed: preset.speed });
        }}
      />
    </>
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <BackgroundRippleEffect {...current} />
      <BackgroundEffectHero
        badge={`Ripple · ${activeVariant}`}
        badgeColor={resolveBadgeColor(activeVariant)}
        heading="Click anywhere to send a wave"
        subtext="A responsive coordinate matrix that radiates harmonic shockwaves outward without remounting the grid."
        primaryAction="Get started"
        secondaryAction="Learn more"
      />
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Background Ripple Effect",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<BackgroundRippleEffectProps>();
    return (
      <BackgroundRippleStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
