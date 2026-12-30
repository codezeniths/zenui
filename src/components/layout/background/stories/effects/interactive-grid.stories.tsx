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
  GRID_PATTERN_NEUTRALS,
  GRID_PATTERN_VARIANTS,
  type GridPatternVariant,
} from "../../effects/_shared/grid-variants";
import {
  InteractiveGridPattern,
  type InteractiveGridPatternProps,
} from "../../effects/interactive-grid";
import type { PatternFade } from "../../effects/_shared/fade-mask";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

const FADE_OPTIONS = [
  { value: "none", label: "None" },
  { value: "radial", label: "Radial" },
  { value: "edges", label: "Edges" },
  { value: "center", label: "Center" },
  { value: "top", label: "Top" },
  { value: "bottom", label: "Bottom" },
  { value: "horizontal", label: "Horizontal" },
  { value: "vertical", label: "Vertical" },
] as const;

const DENSITY_OPTIONS = [
  { value: "airy", label: "Airy", cell: 64 },
  { value: "standard", label: "Standard", cell: 40 },
  { value: "dense", label: "Dense", cell: 24 },
] as const;

type DensityKey = (typeof DENSITY_OPTIONS)[number]["value"];

function deriveDensityKey(width?: number): DensityKey {
  if (width === undefined) return "standard";
  if (width >= 54) return "airy";
  if (width <= 30) return "dense";
  return "standard";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "interactive-grid"),
  component: InteractiveGridPattern,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    width: 40,
    height: 40,
    x: 0,
    y: 0,
    variant: "primary",
    fade: "radial",
  },
  argTypes: {
    width: { control: { type: "range", min: 20, max: 80, step: 4 } },
    height: { control: { type: "range", min: 20, max: 80, step: 4 } },
    x: { control: { type: "number", min: -40, max: 40, step: 1 } },
    y: { control: { type: "number", min: -40, max: 40, step: 1 } },
    squares: { control: "object" },
    variant: { control: "select", options: [...GRID_PATTERN_VARIANTS] },
    fade: { control: "select", options: FADE_OPTIONS.map((o) => o.value) },
    lineClassName: { control: "text" },
    squaresClassName: { control: "text" },
  },
});

export default meta;

function InteractiveGridStage({
  current,
  updateArgs,
}: {
  current: InteractiveGridPatternProps;
  updateArgs: (patch: Partial<InteractiveGridPatternProps>) => void;
}) {
  const activeVariant: GridPatternVariant = current.variant ?? "primary";
  const activeFade: PatternFade = current.fade ?? "radial";
  const activeDensity = deriveDensityKey(current.width);

  const controls = (
    <>
      <BackgroundEffectRoleSelect<GridPatternVariant>
        label="Color role"
        value={activeVariant}
        neutrals={GRID_PATTERN_NEUTRALS}
        onValueChange={(variant) => updateArgs({ variant })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<PatternFade>
        label="Fade mask"
        value={activeFade}
        options={FADE_OPTIONS}
        onValueChange={(fade) => updateArgs({ fade })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<DensityKey>
        label="Density"
        value={activeDensity}
        options={DENSITY_OPTIONS}
        onValueChange={(key) => {
          const preset = DENSITY_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ width: preset.cell, height: preset.cell });
        }}
      />
    </>
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <InteractiveGridPattern {...current} />
      <BackgroundEffectHero
        badge={`Interactive · ${activeVariant}`}
        badgeColor={resolveBadgeColor(activeVariant)}
        heading="Responsive geometry on hover"
        subtext="Move the pointer across the grid to illuminate cells instantly and watch them decay back to rest."
        primaryAction="Get started"
        secondaryAction="Learn more"
      />
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Interactive Grid",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<InteractiveGridPatternProps>();
    return (
      <InteractiveGridStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
