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
  Spotlight,
  SPOTLIGHT_NEUTRALS,
  SPOTLIGHT_VARIANTS,
  type SpotlightProps,
  type SpotlightVariant,
} from "../../effects/spotlight";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

const SPEED_OPTIONS = [
  { value: "calm", label: "Calm", duration: 14, xOffset: 60 },
  { value: "balanced", label: "Balanced", duration: 8, xOffset: 110 },
  { value: "dynamic", label: "Dynamic", duration: 4, xOffset: 180 },
] as const;

const WIDTH_OPTIONS = [
  { value: "focused", label: "Focused", width: 360, smallWidth: 180 },
  { value: "standard", label: "Standard", width: 560, smallWidth: 240 },
  { value: "wide", label: "Wide", width: 820, smallWidth: 340 },
] as const;

type SpeedKey = (typeof SPEED_OPTIONS)[number]["value"];
type WidthKey = (typeof WIDTH_OPTIONS)[number]["value"];

function deriveSpeedKey(duration?: number): SpeedKey {
  if (duration === undefined) return "balanced";
  if (duration >= 11) return "calm";
  if (duration <= 5.5) return "dynamic";
  return "balanced";
}

function deriveWidthKey(width?: number): WidthKey {
  if (width === undefined) return "standard";
  if (width <= 440) return "focused";
  if (width >= 700) return "wide";
  return "standard";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "spotlight"),
  component: Spotlight,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    variant: "primary",
    translateY: -350,
    width: 560,
    height: 1380,
    smallWidth: 240,
    duration: 8,
    xOffset: 110,
  },
  argTypes: {
    variant: { control: "select", options: [...SPOTLIGHT_VARIANTS] },
    translateY: { control: { type: "range", min: -600, max: 0, step: 25 } },
    width: { control: { type: "range", min: 200, max: 900, step: 20 } },
    height: { control: { type: "range", min: 600, max: 1800, step: 40 } },
    smallWidth: { control: { type: "range", min: 100, max: 480, step: 20 } },
    duration: { control: { type: "range", min: 2, max: 20, step: 1 } },
    xOffset: { control: { type: "range", min: 0, max: 240, step: 10 } },
    gradientFirst: { control: "text" },
    gradientSecond: { control: "text" },
    gradientThird: { control: "text" },
  },
});

export default meta;

function SpotlightStage({
  current,
  updateArgs,
}: {
  current: SpotlightProps;
  updateArgs: (patch: Partial<SpotlightProps>) => void;
}) {
  const activeVariant: SpotlightVariant = current.variant ?? "primary";
  const activeSpeed = deriveSpeedKey(current.duration);
  const activeWidth = deriveWidthKey(current.width);

  const controls = (
    <>
      <BackgroundEffectRoleSelect<SpotlightVariant>
        label="Color role"
        value={activeVariant}
        neutrals={SPOTLIGHT_NEUTRALS}
        onValueChange={(variant) =>
          updateArgs({
            variant,
            gradientFirst: undefined,
            gradientSecond: undefined,
            gradientThird: undefined,
          })
        }
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<SpeedKey>
        label="Sweep"
        value={activeSpeed}
        options={SPEED_OPTIONS}
        onValueChange={(key) => {
          const preset = SPEED_OPTIONS.find((item) => item.value === key);
          if (preset) {
            updateArgs({ duration: preset.duration, xOffset: preset.xOffset });
          }
        }}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<WidthKey>
        label="Cone width"
        value={activeWidth}
        options={WIDTH_OPTIONS}
        onValueChange={(key) => {
          const preset = WIDTH_OPTIONS.find((item) => item.value === key);
          if (preset) {
            updateArgs({ width: preset.width, smallWidth: preset.smallWidth });
          }
        }}
      />
    </>
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <Spotlight {...current} />
      <BackgroundEffectHero
        badge={`Spotlight · ${activeVariant}`}
        badgeColor={resolveBadgeColor(activeVariant)}
        heading="Focus where it matters"
        subtext="Symmetrical sweeping radial cones frame hero copy softly using semantic color roles."
        primaryAction="Get started"
        secondaryAction="Learn more"
      />
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Spotlight",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<SpotlightProps>();
    return (
      <SpotlightStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
