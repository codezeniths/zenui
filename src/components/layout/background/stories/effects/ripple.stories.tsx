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
  Ripple,
  RIPPLE_NEUTRALS,
  RIPPLE_VARIANTS,
  type RippleProps,
  type RippleVariant,
} from "../../effects/ripple";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

const SCALE_OPTIONS = [
  {
    value: "tight",
    label: "Tight",
    mainCircleSize: 120,
    numCircles: 6,
    mainCircleOpacity: 0.42,
  },
  {
    value: "standard",
    label: "Standard",
    mainCircleSize: 210,
    numCircles: 8,
    mainCircleOpacity: 0.34,
  },
  {
    value: "expansive",
    label: "Expansive",
    mainCircleSize: 260,
    numCircles: 12,
    mainCircleOpacity: 0.28,
  },
] as const;

type ScaleKey = (typeof SCALE_OPTIONS)[number]["value"];

function deriveScaleKey(size?: number): ScaleKey {
  if (size === undefined) return "standard";
  if (size <= 150) return "tight";
  if (size >= 240) return "expansive";
  return "standard";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "ripple"),
  component: Ripple,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    mainCircleSize: 210,
    mainCircleOpacity: 0.34,
    numCircles: 8,
    variant: "primary",
  },
  argTypes: {
    mainCircleSize: { control: { type: "range", min: 60, max: 320, step: 10 } },
    mainCircleOpacity: {
      control: { type: "range", min: 0.08, max: 0.65, step: 0.04 },
    },
    numCircles: { control: { type: "range", min: 2, max: 14, step: 1 } },
    variant: { control: "select", options: [...RIPPLE_VARIANTS] },
  },
});

export default meta;

function RippleStage({
  current,
  updateArgs,
}: {
  current: RippleProps;
  updateArgs: (patch: Partial<RippleProps>) => void;
}) {
  const activeVariant: RippleVariant = current.variant ?? "primary";
  const activeScale = deriveScaleKey(current.mainCircleSize);

  const controls = (
    <>
      <BackgroundEffectRoleSelect<RippleVariant>
        label="Color role"
        value={activeVariant}
        neutrals={RIPPLE_NEUTRALS}
        onValueChange={(variant) => updateArgs({ variant })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<ScaleKey>
        label="Scale"
        value={activeScale}
        options={SCALE_OPTIONS}
        onValueChange={(key) => {
          const preset = SCALE_OPTIONS.find((item) => item.value === key);
          if (preset) {
            updateArgs({
              mainCircleSize: preset.mainCircleSize,
              numCircles: preset.numCircles,
              mainCircleOpacity: preset.mainCircleOpacity,
            });
          }
        }}
      />
    </>
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <Ripple {...current} />
      <BackgroundEffectHero
        badge={`Ripple · ${activeVariant}`}
        badgeColor={resolveBadgeColor(activeVariant)}
        heading="Acoustic waves from center"
        subtext="Pure CSS keyframe wavefronts radiate smoothly behind hero copy with automatic reduced-motion suppression."
        primaryAction="Get started"
        secondaryAction="Learn more"
      />
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Ripple",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<RippleProps>();
    return (
      <RippleStage current={{ ...args, ...liveArgs }} updateArgs={updateArgs} />
    );
  },
});
