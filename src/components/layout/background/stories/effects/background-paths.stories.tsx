import { useArgs } from "storybook/preview-api";

import {
  BACKGROUND_PATHS_NEUTRALS,
  BACKGROUND_PATHS_VARIANTS,
  BackgroundPaths,
  type BackgroundPathsProps,
  type BackgroundPathsVariant,
} from "../../effects/background-paths";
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

const GEOMETRY_OPTIONS = [
  { value: "diagonal", label: "Diagonal", angle: -8, spread: 1, count: 42 },
  { value: "tight", label: "Tight", angle: -24, spread: 0.5, count: 28 },
  { value: "wide", label: "Wide", angle: 0, spread: 1.55, count: 60 },
  { value: "steep", label: "Steep", angle: 26, spread: 0.85, count: 24 },
] as const;

const MOTION_OPTIONS = [
  { value: "still", label: "Still", speed: 0, interactive: false },
  { value: "calm", label: "Calm", speed: 0.6, interactive: true },
  { value: "flowing", label: "Flowing", speed: 1.4, interactive: true },
  { value: "brisk", label: "Brisk", speed: 3.2, interactive: true },
] as const;

type GeometryKey = (typeof GEOMETRY_OPTIONS)[number]["value"];
type MotionKey = (typeof MOTION_OPTIONS)[number]["value"];

function deriveGeometryKey(angle?: number, spread?: number): GeometryKey {
  if (angle !== undefined && angle >= 15) return "steep";
  if (angle !== undefined && angle <= -18) return "tight";
  if (spread !== undefined && spread >= 1.3) return "wide";
  return "diagonal";
}

function deriveMotionKey(speed?: number, interactive?: boolean): MotionKey {
  if (speed === 0 && !interactive) return "still";
  if (speed !== undefined && speed >= 2.2) return "brisk";
  if (speed !== undefined && speed <= 0.8) return "calm";
  return "flowing";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "background-paths"),
  component: BackgroundPaths,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    variant: "primary",
    count: 42,
    spread: 1,
    angle: -8,
    speed: 1.4,
    interactive: true,
  },
  argTypes: {
    variant: { control: "select", options: [...BACKGROUND_PATHS_VARIANTS] },
    count: { control: { type: "range", min: 6, max: 90, step: 3 } },
    spread: { control: { type: "range", min: 0.2, max: 2, step: 0.1 } },
    angle: { control: { type: "range", min: -45, max: 45, step: 1 } },
    speed: { control: { type: "range", min: 0, max: 4, step: 0.2 } },
    interactive: { control: "boolean" },
    children: { control: false },
  },
});

export default meta;

function BackgroundPathsStage({
  current,
  updateArgs,
}: {
  current: BackgroundPathsProps;
  updateArgs: (patch: Partial<BackgroundPathsProps>) => void;
}) {
  const activeVariant: BackgroundPathsVariant = current.variant ?? "primary";
  const activeGeometry = deriveGeometryKey(current.angle, current.spread);
  const activeMotion = deriveMotionKey(current.speed, current.interactive);

  const controls = (
    <>
      <BackgroundEffectRoleSelect<BackgroundPathsVariant>
        label="Color role"
        value={activeVariant}
        neutrals={BACKGROUND_PATHS_NEUTRALS}
        onValueChange={(variant) => updateArgs({ variant })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<GeometryKey>
        label="Geometry"
        value={activeGeometry}
        options={GEOMETRY_OPTIONS}
        onValueChange={(key) => {
          const preset = GEOMETRY_OPTIONS.find((item) => item.value === key);
          if (preset) {
            updateArgs({
              angle: preset.angle,
              spread: preset.spread,
              count: preset.count,
            });
          }
        }}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<MotionKey>
        label="Motion"
        value={activeMotion}
        options={MOTION_OPTIONS}
        onValueChange={(key) => {
          const preset = MOTION_OPTIONS.find((item) => item.value === key);
          if (preset) {
            updateArgs({
              speed: preset.speed,
              interactive: preset.interactive,
            });
          }
        }}
      />
    </>
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <BackgroundPaths {...current}>
        <BackgroundEffectHero
          badge={`Paths · ${activeVariant}`}
          badgeColor={resolveBadgeColor(activeVariant)}
          heading="Calm motion that follows you"
          subtext="Three depth-layered canvas ribbons flow smoothly and part gently around the pointer."
          primaryAction="Get started"
          secondaryAction="Learn more"
        />
      </BackgroundPaths>
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Background Paths",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<BackgroundPathsProps>();
    return (
      <BackgroundPathsStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
