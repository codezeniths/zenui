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
  TOPO_BACKGROUND_NEUTRALS,
  TOPO_BACKGROUND_VARIANTS,
  TopoBackground,
  type TopoBackgroundProps,
  type TopoBackgroundVariant,
} from "../../effects/topo-background";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

const DENSITY_OPTIONS = [
  { value: "dense", label: "Dense", interval: 0.045 },
  { value: "standard", label: "Standard", interval: 0.07 },
  { value: "minimal", label: "Minimal", interval: 0.12 },
] as const;

const MOTION_OPTIONS = [
  { value: "still", label: "Still", speed: 0, interactive: false },
  { value: "calm", label: "Calm", speed: 0.8, interactive: true },
  { value: "brisk", label: "Brisk", speed: 2.2, interactive: true },
] as const;

const LABELS_OPTIONS = [
  { value: "on", label: "On", labels: true },
  { value: "off", label: "Off", labels: false },
] as const;

type DensityKey = (typeof DENSITY_OPTIONS)[number]["value"];
type MotionKey = (typeof MOTION_OPTIONS)[number]["value"];
type LabelsKey = (typeof LABELS_OPTIONS)[number]["value"];

function deriveDensityKey(interval?: number): DensityKey {
  if (interval === undefined) return "standard";
  if (interval <= 0.055) return "dense";
  if (interval >= 0.1) return "minimal";
  return "standard";
}

function deriveMotionKey(speed?: number, interactive?: boolean): MotionKey {
  if (speed === 0 && !interactive) return "still";
  if (speed !== undefined && speed >= 1.6) return "brisk";
  return "calm";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "topo-background"),
  component: TopoBackground,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    variant: "primary",
    interval: 0.07,
    speed: 0.8,
    interactive: true,
    seed: 26,
    labels: true,
  },
  argTypes: {
    variant: { control: "select", options: [...TOPO_BACKGROUND_VARIANTS] },
    interval: { control: { type: "range", min: 0.03, max: 0.16, step: 0.01 } },
    speed: { control: { type: "range", min: 0, max: 3, step: 0.2 } },
    interactive: { control: "boolean" },
    seed: { control: { type: "number", min: 1, max: 999, step: 1 } },
    labels: { control: "boolean" },
    children: { control: false },
  },
});

export default meta;

function TopoBackgroundStage({
  current,
  updateArgs,
}: {
  current: TopoBackgroundProps;
  updateArgs: (patch: Partial<TopoBackgroundProps>) => void;
}) {
  const activeVariant: TopoBackgroundVariant = current.variant ?? "primary";
  const activeDensity = deriveDensityKey(current.interval);
  const activeMotion = deriveMotionKey(current.speed, current.interactive);
  const activeLabels: LabelsKey = current.labels === false ? "off" : "on";

  const controls = (
    <>
      <BackgroundEffectRoleSelect<TopoBackgroundVariant>
        label="Color role"
        value={activeVariant}
        neutrals={TOPO_BACKGROUND_NEUTRALS}
        onValueChange={(variant) => updateArgs({ variant })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<DensityKey>
        label="Contours"
        value={activeDensity}
        options={DENSITY_OPTIONS}
        onValueChange={(key) => {
          const preset = DENSITY_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ interval: preset.interval });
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
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<LabelsKey>
        label="Labels"
        value={activeLabels}
        options={LABELS_OPTIONS}
        onValueChange={(key) => {
          const preset = LABELS_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ labels: preset.labels });
        }}
      />
    </>
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <TopoBackground {...current}>
        <BackgroundEffectHero
          badge={`Topo · ${activeVariant}`}
          badgeColor={resolveBadgeColor(activeVariant)}
          heading="Terrain that responds to you"
          subtext="Move the cursor to raise a hill across marching-squares contours, or click to send a ripple."
          primaryAction="Get started"
          secondaryAction="Learn more"
        />
      </TopoBackground>
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Topo Background",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<TopoBackgroundProps>();
    return (
      <TopoBackgroundStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
