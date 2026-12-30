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
  DOT_FIELD_NEUTRALS,
  DOT_FIELD_VARIANTS,
  DotField,
  type DotFieldProps,
  type DotFieldVariant,
} from "../../effects/dot-field";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

const DENSITY_OPTIONS = [
  { value: "dense", label: "Dense", spacing: 11 },
  { value: "standard", label: "Standard", spacing: 16 },
  { value: "wide", label: "Wide", spacing: 26 },
] as const;

const MOTION_OPTIONS = [
  { value: "interactive", label: "Interactive", interactive: true },
  { value: "still", label: "Static", interactive: false },
] as const;

const SEED_OPTIONS = [
  { value: "7", label: "Seed 7", seed: 7 },
  { value: "19", label: "Seed 19", seed: 19 },
  { value: "42", label: "Seed 42", seed: 42 },
] as const;

type DensityKey = (typeof DENSITY_OPTIONS)[number]["value"];
type MotionKey = (typeof MOTION_OPTIONS)[number]["value"];
type SeedKey = (typeof SEED_OPTIONS)[number]["value"];

function deriveDensityKey(spacing?: number): DensityKey {
  if (spacing === undefined) return "standard";
  if (spacing <= 13) return "dense";
  if (spacing >= 22) return "wide";
  return "standard";
}

function deriveSeedKey(seed?: number): SeedKey {
  if (seed === 19) return "19";
  if (seed === 42) return "42";
  return "7";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "dot-field"),
  component: DotField,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    variant: "primary",
    spacing: 16,
    interactive: true,
    seed: 7,
  },
  argTypes: {
    variant: { control: "select", options: [...DOT_FIELD_VARIANTS] },
    spacing: { control: { type: "range", min: 8, max: 36, step: 2 } },
    interactive: { control: "boolean" },
    seed: { control: { type: "number", min: 1, max: 999, step: 1 } },
    children: { control: false },
  },
});

export default meta;

function DotFieldStage({
  current,
  updateArgs,
}: {
  current: DotFieldProps;
  updateArgs: (patch: Partial<DotFieldProps>) => void;
}) {
  const activeVariant: DotFieldVariant = current.variant ?? "primary";
  const activeDensity = deriveDensityKey(current.spacing);
  const activeMotion: MotionKey =
    current.interactive === false ? "still" : "interactive";
  const activeSeed = deriveSeedKey(current.seed);

  const controls = (
    <>
      <BackgroundEffectRoleSelect<DotFieldVariant>
        label="Color role"
        value={activeVariant}
        neutrals={DOT_FIELD_NEUTRALS}
        onValueChange={(variant) => updateArgs({ variant })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<DensityKey>
        label="Density"
        value={activeDensity}
        options={DENSITY_OPTIONS}
        onValueChange={(key) => {
          const preset = DENSITY_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ spacing: preset.spacing });
        }}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<MotionKey>
        label="Motion"
        value={activeMotion}
        options={MOTION_OPTIONS}
        onValueChange={(key) => {
          const preset = MOTION_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ interactive: preset.interactive });
        }}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<SeedKey>
        label="Pattern"
        value={activeSeed}
        options={SEED_OPTIONS}
        onValueChange={(key) => {
          const preset = SEED_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ seed: preset.seed });
        }}
      />
    </>
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <DotField {...current}>
        <BackgroundEffectHero
          badge={`Dot field · ${activeVariant}`}
          badgeColor={resolveBadgeColor(activeVariant)}
          heading="Leave a wake in motion"
          subtext="Swipe fast across the halftone membrane to push dots aside, or click anywhere to send a shockwave."
          primaryAction="Get started"
          secondaryAction="Learn more"
        />
      </DotField>
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Dot Field",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<DotFieldProps>();
    return (
      <DotFieldStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
