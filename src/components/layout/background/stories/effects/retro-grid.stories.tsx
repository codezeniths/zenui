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
  RETRO_GRID_NEUTRALS,
  RETRO_GRID_VARIANTS,
  RetroGrid,
  type RetroGridAnglePreset,
  type RetroGridProps,
  type RetroGridVariant,
} from "../../effects/retro-grid";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

const ANGLE_OPTIONS = [
  { value: "shallow", label: "Shallow" },
  { value: "standard", label: "Standard" },
  { value: "steep", label: "Steep" },
  { value: "extreme", label: "Extreme" },
] as const;

const SPEED_OPTIONS = [
  { value: "still", label: "Still", speed: 0 },
  { value: "calm", label: "Calm", speed: 0.6 },
  { value: "standard", label: "Standard", speed: 1.2 },
  { value: "fast", label: "Fast", speed: 2.8 },
] as const;

const DENSITY_OPTIONS = [
  { value: "dense", label: "Dense", cellSize: 36 },
  { value: "standard", label: "Standard", cellSize: 60 },
  { value: "sparse", label: "Sparse", cellSize: 96 },
] as const;

const GLOW_OPTIONS = [
  { value: "on", label: "On", horizonGlow: true },
  { value: "off", label: "Off", horizonGlow: false },
] as const;

type SpeedKey = (typeof SPEED_OPTIONS)[number]["value"];
type DensityKey = (typeof DENSITY_OPTIONS)[number]["value"];
type GlowKey = (typeof GLOW_OPTIONS)[number]["value"];

function deriveDensityKey(cellSize?: number): DensityKey {
  if (cellSize === undefined) return "standard";
  if (cellSize <= 46) return "dense";
  if (cellSize >= 80) return "sparse";
  return "standard";
}

function deriveSpeedKey(speed?: number): SpeedKey {
  if (speed === undefined) return "standard";
  if (speed === 0) return "still";
  if (speed <= 0.8) return "calm";
  if (speed >= 2) return "fast";
  return "standard";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "retro-grid"),
  component: RetroGrid,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    anglePreset: "standard",
    cellSize: 60,
    speed: 1.2,
    opacity: 0.72,
    variant: "primary",
    horizonGlow: true,
  },
  argTypes: {
    angle: { control: { type: "range", min: 15, max: 88, step: 1 } },
    anglePreset: {
      control: "select",
      options: ANGLE_OPTIONS.map((o) => o.value),
    },
    cellSize: { control: { type: "range", min: 24, max: 120, step: 4 } },
    speed: { control: { type: "range", min: 0, max: 4, step: 0.2 } },
    opacity: { control: { type: "range", min: 0.1, max: 1, step: 0.05 } },
    variant: { control: "select", options: [...RETRO_GRID_VARIANTS] },
    horizonGlow: { control: "boolean" },
    lightLineColor: { control: "text" },
    darkLineColor: { control: "text" },
  },
});

export default meta;

function RetroGridStage({
  current,
  updateArgs,
}: {
  current: RetroGridProps;
  updateArgs: (patch: Partial<RetroGridProps>) => void;
}) {
  const activeVariant: RetroGridVariant = current.variant ?? "primary";
  const activeAngle: RetroGridAnglePreset = current.anglePreset ?? "standard";
  const activeSpeed = deriveSpeedKey(current.speed);
  const activeDensity = deriveDensityKey(current.cellSize);
  const activeGlow: GlowKey = current.horizonGlow === false ? "off" : "on";

  const controls = (
    <>
      <BackgroundEffectRoleSelect<RetroGridVariant>
        label="Color role"
        value={activeVariant}
        neutrals={RETRO_GRID_NEUTRALS}
        onValueChange={(variant) => updateArgs({ variant })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<RetroGridAnglePreset>
        label="Angle"
        value={activeAngle}
        options={ANGLE_OPTIONS}
        onValueChange={(anglePreset) => updateArgs({ anglePreset })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<SpeedKey>
        label="Speed"
        value={activeSpeed}
        options={SPEED_OPTIONS}
        onValueChange={(key) => {
          const preset = SPEED_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ speed: preset.speed });
        }}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<DensityKey>
        label="Cells"
        value={activeDensity}
        options={DENSITY_OPTIONS}
        onValueChange={(key) => {
          const preset = DENSITY_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ cellSize: preset.cellSize });
        }}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<GlowKey>
        label="Horizon glow"
        value={activeGlow}
        options={GLOW_OPTIONS}
        onValueChange={(key) => {
          const preset = GLOW_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ horizonGlow: preset.horizonGlow });
        }}
      />
    </>
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <RetroGrid {...current} />
      <BackgroundEffectHero
        badge={`Retro grid · ${activeVariant}`}
        badgeColor={resolveBadgeColor(activeVariant)}
        heading="Perspective to the horizon"
        subtext="An anti-aliased WebGL fragment shader with matching role-tinted horizon glow and smooth CSS fallback."
        primaryAction="Get started"
        secondaryAction="Learn more"
      />
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Retro Grid",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<RetroGridProps>();
    return (
      <RetroGridStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
