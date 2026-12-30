import { useArgs } from "storybook/preview-api";

import {
  BACKGROUND_BEAMS_NEUTRALS,
  BACKGROUND_BEAMS_VARIANTS,
  BackgroundBeams,
  type BackgroundBeamsProps,
  type BackgroundBeamsVariant,
} from "../../effects/background-beams";
import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectHero,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  resolveBadgeColor,
} from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

const TRAIL_OPTIONS = [
  { value: "short", label: "Short", trailLength: 0.05 },
  { value: "medium", label: "Medium", trailLength: 0.1 },
  { value: "long", label: "Long", trailLength: 0.16 },
] as const;

const SPEED_OPTIONS = [
  { value: "slow", label: "Slow", speed: 0.45 },
  { value: "balanced", label: "Balanced", speed: 1 },
  { value: "fast", label: "Fast", speed: 2.5 },
] as const;

const PATH_OPTIONS = [
  { value: "subtle", label: "Subtle", pathOpacity: 0.14 },
  { value: "visible", label: "Visible", pathOpacity: 0.24 },
  { value: "bold", label: "Bold", pathOpacity: 0.48 },
] as const;

type TrailKey = (typeof TRAIL_OPTIONS)[number]["value"];
type SpeedKey = (typeof SPEED_OPTIONS)[number]["value"];
type PathKey = (typeof PATH_OPTIONS)[number]["value"];

function deriveTrailKey(trailLength?: number): TrailKey {
  if (trailLength === undefined) return "short";
  if (trailLength <= 0.075) return "short";
  if (trailLength >= 0.13) return "long";
  return "medium";
}

function deriveSpeedKey(speed?: number): SpeedKey {
  if (speed === undefined) return "balanced";
  if (speed <= 0.65) return "slow";
  if (speed >= 1.6) return "fast";
  return "balanced";
}

function derivePathKey(pathOpacity?: number): PathKey {
  if (pathOpacity === undefined) return "visible";
  if (pathOpacity <= 0.19) return "subtle";
  if (pathOpacity >= 0.36) return "bold";
  return "visible";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "background-beams"),
  component: BackgroundBeams,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    variant: "primary",
    trailLength: 0.05,
    speed: 1,
    pathOpacity: 0.24,
  },
  argTypes: {
    variant: { control: "select", options: [...BACKGROUND_BEAMS_VARIANTS] },
    trailLength: {
      control: { type: "range", min: 0.03, max: 0.25, step: 0.01 },
    },
    speed: { control: { type: "range", min: 0.2, max: 3, step: 0.1 } },
    pathOpacity: { control: { type: "range", min: 0.05, max: 1, step: 0.05 } },
    colorFrom: { control: "text" },
    colorVia: { control: "text" },
    colorTo: { control: "text" },
  },
});

export default meta;

function BackgroundBeamsStage({
  current,
  updateArgs,
}: {
  current: BackgroundBeamsProps;
  updateArgs: (patch: Partial<BackgroundBeamsProps>) => void;
}) {
  const activeVariant: BackgroundBeamsVariant = current.variant ?? "primary";
  const activeTrail = deriveTrailKey(current.trailLength);
  const activeSpeed = deriveSpeedKey(current.speed);
  const activePath = derivePathKey(current.pathOpacity);

  const controls = (
    <>
      <BackgroundEffectRoleSelect<BackgroundBeamsVariant>
        label="Color role"
        value={activeVariant}
        neutrals={BACKGROUND_BEAMS_NEUTRALS}
        onValueChange={(variant) =>
          updateArgs({
            variant,
            colorFrom: undefined,
            colorVia: undefined,
            colorTo: undefined,
          })
        }
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<TrailKey>
        label="Beam length"
        value={activeTrail}
        options={TRAIL_OPTIONS}
        onValueChange={(key) => {
          const preset = TRAIL_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ trailLength: preset.trailLength });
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
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<PathKey>
        label="Track paths"
        value={activePath}
        options={PATH_OPTIONS}
        onValueChange={(key) => {
          const preset = PATH_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ pathOpacity: preset.pathOpacity });
        }}
      />
    </>
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <BackgroundBeams {...current} />
      <BackgroundEffectHero
        badge={`Beams · ${activeVariant}`}
        badgeColor={resolveBadgeColor(activeVariant)}
        heading="Radiant motion across every curve"
        subtext="Full-bleed layered splines carry slender, crisp beams across every corner including the bottom-left edge."
        primaryAction="Get started"
        secondaryAction="Learn more"
      />
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Background Beams",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<BackgroundBeamsProps>();
    return (
      <BackgroundBeamsStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
