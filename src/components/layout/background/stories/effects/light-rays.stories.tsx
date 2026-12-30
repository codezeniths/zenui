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
  LIGHT_RAYS_NEUTRALS,
  LIGHT_RAYS_VARIANTS,
  LightRays,
  type LightRaysProps,
  type LightRaysVariant,
} from "../../effects/light-rays";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

const DIFFUSION_OPTIONS = [
  { value: "crisp", label: "Crisp", count: 5, blur: 16 },
  { value: "balanced", label: "Balanced", count: 7, blur: 36 },
  { value: "misty", label: "Misty", count: 12, blur: 64 },
] as const;

const SPEED_OPTIONS = [
  { value: "slow", label: "Slow", speed: 18 },
  { value: "balanced", label: "Balanced", speed: 11 },
  { value: "fast", label: "Fast", speed: 5 },
] as const;

type DiffusionKey = (typeof DIFFUSION_OPTIONS)[number]["value"];
type SpeedKey = (typeof SPEED_OPTIONS)[number]["value"];

function deriveDiffusionKey(blur?: number): DiffusionKey {
  if (blur === undefined) return "balanced";
  if (blur <= 24) return "crisp";
  if (blur >= 50) return "misty";
  return "balanced";
}

function deriveSpeedKey(speed?: number): SpeedKey {
  if (speed === undefined) return "balanced";
  if (speed >= 15) return "slow";
  if (speed <= 7) return "fast";
  return "balanced";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "light-rays"),
  component: LightRays,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    variant: "primary",
    count: 7,
    blur: 36,
    speed: 11,
    length: "100%",
  },
  argTypes: {
    variant: { control: "select", options: [...LIGHT_RAYS_VARIANTS] },
    count: { control: { type: "range", min: 1, max: 16, step: 1 } },
    color: { control: "text" },
    blur: { control: { type: "range", min: 8, max: 80, step: 4 } },
    speed: { control: { type: "range", min: 4, max: 28, step: 2 } },
    length: { control: "text" },
  },
});

export default meta;

function LightRaysStage({
  current,
  updateArgs,
}: {
  current: LightRaysProps;
  updateArgs: (patch: Partial<LightRaysProps>) => void;
}) {
  const activeVariant: LightRaysVariant = current.variant ?? "primary";
  const activeDiffusion = deriveDiffusionKey(current.blur);
  const activeSpeed = deriveSpeedKey(current.speed);

  const controls = (
    <>
      <BackgroundEffectRoleSelect<LightRaysVariant>
        label="Color role"
        value={activeVariant}
        neutrals={LIGHT_RAYS_NEUTRALS}
        onValueChange={(variant) => updateArgs({ variant, color: undefined })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<DiffusionKey>
        label="Diffusion"
        value={activeDiffusion}
        options={DIFFUSION_OPTIONS}
        onValueChange={(key) => {
          const preset = DIFFUSION_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ count: preset.count, blur: preset.blur });
        }}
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
    </>
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <LightRays {...current} />
      <BackgroundEffectHero
        badge={`Light rays · ${activeVariant}`}
        badgeColor={resolveBadgeColor(activeVariant)}
        heading="Soft volumetric atmosphere"
        subtext="Top-edge shafts sway smoothly using mode-adaptive alpha blending visible on both light and dark surfaces."
        primaryAction="Get started"
        secondaryAction="Learn more"
      />
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Light Rays",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<LightRaysProps>();
    return (
      <LightRaysStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
