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
import { GridPattern, type GridPatternProps } from "../../effects/grid-pattern";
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

const STROKE_OPTIONS = [
  { value: "solid", label: "Solid", strokeDasharray: "0", dashed: false },
  { value: "dashed", label: "Dashed", strokeDasharray: "4 4", dashed: true },
  { value: "dotted", label: "Dotted", strokeDasharray: "2 6", dashed: false },
] as const;

const DENSITY_OPTIONS = [
  { value: "airy", label: "Airy", cell: 64 },
  { value: "standard", label: "Standard", cell: 40 },
  { value: "dense", label: "Dense", cell: 24 },
] as const;

const SAMPLE_SQUARES: Array<[number, number]> = [
  [3, 2],
  [7, 4],
  [12, 3],
  [17, 5],
  [9, 8],
  [22, 6],
  [15, 11],
  [5, 10],
];

type StrokeKey = (typeof STROKE_OPTIONS)[number]["value"];
type DensityKey = (typeof DENSITY_OPTIONS)[number]["value"];

function deriveStrokeKey(dash?: string | number, dashed?: boolean): StrokeKey {
  if (dashed || dash === "4 4") return "dashed";
  if (dash === "2 6") return "dotted";
  return "solid";
}

function deriveDensityKey(width?: number): DensityKey {
  if (width === undefined) return "standard";
  if (width >= 54) return "airy";
  if (width <= 30) return "dense";
  return "standard";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "grid-pattern"),
  component: GridPattern,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    width: 40,
    height: 40,
    x: -1,
    y: -1,
    dashed: false,
    strokeDasharray: "0",
    variant: "primary",
    fade: "radial",
    squares: SAMPLE_SQUARES,
  },
  argTypes: {
    width: { control: { type: "range", min: 16, max: 96, step: 4 } },
    height: { control: { type: "range", min: 16, max: 96, step: 4 } },
    x: { control: { type: "number", min: -40, max: 40, step: 1 } },
    y: { control: { type: "number", min: -40, max: 40, step: 1 } },
    dashed: { control: "boolean" },
    strokeDasharray: { control: "text" },
    variant: { control: "select", options: [...GRID_PATTERN_VARIANTS] },
    fade: { control: "select", options: FADE_OPTIONS.map((o) => o.value) },
    squares: { control: "object" },
    lineClassName: { control: "text" },
    squaresClassName: { control: "text" },
  },
});

export default meta;

function GridPatternStage({
  current,
  updateArgs,
}: {
  current: GridPatternProps;
  updateArgs: (patch: Partial<GridPatternProps>) => void;
}) {
  const activeVariant: GridPatternVariant = current.variant ?? "primary";
  const activeFade: PatternFade = current.fade ?? "radial";
  const activeStroke = deriveStrokeKey(current.strokeDasharray, current.dashed);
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
      <BackgroundEffectTabs<StrokeKey>
        label="Stroke"
        value={activeStroke}
        options={STROKE_OPTIONS}
        onValueChange={(key) => {
          const preset = STROKE_OPTIONS.find((item) => item.value === key);
          if (preset) {
            updateArgs({
              strokeDasharray: preset.strokeDasharray,
              dashed: preset.dashed,
            });
          }
        }}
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
      <GridPattern {...current} />
      <BackgroundEffectHero
        badge={`Grid · ${activeVariant}`}
        badgeColor={resolveBadgeColor(activeVariant)}
        heading="Structure with zero overhead"
        subtext="A crisp static SVG coordinate grid with dashed strokes, highlighted cells, and semantic theme fidelity."
        primaryAction="Get started"
        secondaryAction="Learn more"
      />
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Grid Pattern",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<GridPatternProps>();
    return (
      <GridPatternStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
