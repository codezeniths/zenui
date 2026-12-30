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
  MASK_CONTAINER_NEUTRALS,
  MASK_CONTAINER_VARIANTS,
  MaskContainer,
  type MaskContainerProps,
  type MaskContainerVariant,
} from "../../effects/mask-container";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

const APERTURE_OPTIONS = [
  { value: "small", label: "Compact", size: 0, revealSize: 280 },
  { value: "standard", label: "Standard", size: 0, revealSize: 480 },
  { value: "wide", label: "Wide", size: 0, revealSize: 700 },
] as const;

type ApertureKey = (typeof APERTURE_OPTIONS)[number]["value"];

function deriveApertureKey(revealSize?: number): ApertureKey {
  if (revealSize === undefined) return "standard";
  if (revealSize <= 340) return "small";
  if (revealSize >= 600) return "wide";
  return "standard";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "mask-container"),
  component: MaskContainer,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    variant: "primary",
    size: 0,
    revealSize: 480,
  },
  argTypes: {
    variant: { control: "select", options: [...MASK_CONTAINER_VARIANTS] },
    size: { control: { type: "range", min: 0, max: 120, step: 4 } },
    revealSize: { control: { type: "range", min: 140, max: 820, step: 20 } },
    maskImage: { control: "text" },
    revealClassName: { control: "text" },
    children: { control: false },
    revealText: { control: false },
  },
});

export default meta;

function MaskContainerStage({
  current,
  updateArgs,
}: {
  current: MaskContainerProps;
  updateArgs: (patch: Partial<MaskContainerProps>) => void;
}) {
  const activeVariant: MaskContainerVariant = current.variant ?? "primary";
  const activeAperture = deriveApertureKey(current.revealSize);

  const controls = (
    <>
      <BackgroundEffectRoleSelect<MaskContainerVariant>
        label="Reveal role"
        value={activeVariant}
        neutrals={MASK_CONTAINER_NEUTRALS}
        onValueChange={(variant) =>
          updateArgs({ variant, revealClassName: undefined })
        }
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<ApertureKey>
        label="Aperture"
        value={activeAperture}
        options={APERTURE_OPTIONS}
        onValueChange={(key) => {
          const preset = APERTURE_OPTIONS.find((item) => item.value === key);
          if (preset) {
            updateArgs({ size: preset.size, revealSize: preset.revealSize });
          }
        }}
      />
    </>
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <MaskContainer
        {...current}
        revealText={
          <BackgroundEffectHero
            badge={`Revealed · ${activeVariant}`}
            badgeColor={resolveBadgeColor(activeVariant)}
            heading="Clarity under the surface"
            subtext="Every semantic role pairs clean contrast automatically across both light and dark modes."
            primaryAction=""
            secondaryAction=""
            inheritColor
          />
        }
      >
        <BackgroundEffectHero
          badge="Hover or drag to inspect"
          badgeColor={resolveBadgeColor(activeVariant)}
          heading="Move across the aperture"
          subtext="A pointer-tracking mask reveals a contrasting layered hero directly beneath the surface."
          primaryAction="Get started"
          secondaryAction="Learn more"
        />
      </MaskContainer>
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Mask Container",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<MaskContainerProps>();
    return (
      <MaskContainerStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
