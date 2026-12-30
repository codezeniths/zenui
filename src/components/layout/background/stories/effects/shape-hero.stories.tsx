import { useArgs } from "storybook/preview-api";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  getBackgroundHeroButtonClasses,
  resolveBadgeColor,
} from "#storybook/kit";
import {
  SHAPE_HERO_NEUTRALS,
  SHAPE_HERO_VARIANTS,
  ShapeHero,
  type ShapeHeroProps,
  type ShapeHeroVariant,
} from "../../effects/shape-hero";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

const FILL_OPTIONS = [
  { value: "light", label: "Light", fill: 0.14 },
  { value: "standard", label: "Standard", fill: 0.28 },
  { value: "full", label: "Dense", fill: 0.45 },
] as const;

type FillKey = (typeof FILL_OPTIONS)[number]["value"];

function deriveFillKey(fill?: number): FillKey {
  if (fill === undefined) return "standard";
  if (fill <= 0.19) return "light";
  if (fill >= 0.36) return "full";
  return "standard";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "shape-hero"),
  component: ShapeHero,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    as: "h1",
    variant: "primary",
    title: "Components with a little gravity",
    description:
      "Interactive surfaces with gentle physics. Grab a shape and throw it.",
    fill: 0.28,
  },
  argTypes: {
    as: { control: "inline-radio", options: ["h1", "h2", "h3", "p"] },
    variant: { control: "select", options: [...SHAPE_HERO_VARIANTS] },
    title: { control: "text" },
    description: { control: "text" },
    fill: { control: { type: "range", min: 0.1, max: 0.55, step: 0.05 } },
    eyebrow: { control: false },
    actions: { control: false },
    shapes: { control: false },
  },
});

export default meta;

function ShapeHeroStage({
  current,
  updateArgs,
}: {
  current: ShapeHeroProps;
  updateArgs: (patch: Partial<ShapeHeroProps>) => void;
}) {
  const activeVariant: ShapeHeroVariant = current.variant ?? "primary";
  const activeFill = deriveFillKey(current.fill);

  const controls = (
    <>
      <BackgroundEffectRoleSelect<ShapeHeroVariant>
        label="Accent role"
        value={activeVariant}
        neutrals={SHAPE_HERO_NEUTRALS}
        onValueChange={(variant) => updateArgs({ variant })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<FillKey>
        label="Pile density"
        value={activeFill}
        options={FILL_OPTIONS}
        onValueChange={(key) => {
          const preset = FILL_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ fill: preset.fill });
        }}
      />
    </>
  );

  const badgeColor = resolveBadgeColor(activeVariant);
  const buttonClasses = getBackgroundHeroButtonClasses(badgeColor);

  return (
    <BackgroundEffectStage controls={controls}>
      <ShapeHero
        {...current}
        eyebrow={
          <Badge variant="tint" color={badgeColor} size="sm">
            {`Gravity · ${activeVariant}`}
          </Badge>
        }
        actions={
          <>
            <Button
              variant="primary"
              radius="full"
              className={buttonClasses.primary}
            >
              Browse components
            </Button>
            <Button
              variant="outline"
              radius="full"
              className={buttonClasses.outline}
            >
              Read the docs
            </Button>
          </>
        }
      />
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Shape Hero",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<ShapeHeroProps>();
    return (
      <ShapeHeroStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
