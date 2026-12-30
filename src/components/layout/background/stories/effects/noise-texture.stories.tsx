import { useArgs } from "storybook/preview-api";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectHero,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import {
  NoiseTexture,
  type NoiseTextureProps,
} from "../../effects/noise-texture";
import type { PatternFade } from "../../effects/_shared/fade-mask";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

const GRAIN_OPTIONS = [
  {
    value: "soft",
    label: "Soft",
    frequency: 0.82,
    octaves: 3,
    slope: 0.14,
    noiseOpacity: 0.34,
  },
  {
    value: "balanced",
    label: "Balanced",
    frequency: 0.65,
    octaves: 4,
    slope: 0.22,
    noiseOpacity: 0.52,
  },
  {
    value: "film",
    label: "Crisp film",
    frequency: 0.48,
    octaves: 6,
    slope: 0.36,
    noiseOpacity: 0.72,
  },
] as const;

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

type GrainKey = (typeof GRAIN_OPTIONS)[number]["value"];

function deriveGrainKey(slope?: number): GrainKey {
  if (slope === undefined) return "balanced";
  if (slope <= 0.18) return "soft";
  if (slope >= 0.3) return "film";
  return "balanced";
}

const meta = preview.meta({
  ...title("layout", "background", "Effects", "noise-texture"),
  component: NoiseTexture,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    frequency: 0.65,
    octaves: 4,
    slope: 0.22,
    noiseOpacity: 0.52,
    fade: "none",
  },
  argTypes: {
    frequency: { control: { type: "range", min: 0.1, max: 1.5, step: 0.05 } },
    octaves: { control: { type: "range", min: 1, max: 8, step: 1 } },
    slope: { control: { type: "range", min: 0.05, max: 0.8, step: 0.05 } },
    noiseOpacity: { control: { type: "range", min: 0.1, max: 1, step: 0.05 } },
    fade: { control: "select", options: FADE_OPTIONS.map((o) => o.value) },
  },
});

export default meta;

function NoiseTextureStage({
  current,
  updateArgs,
}: {
  current: NoiseTextureProps;
  updateArgs: (patch: Partial<NoiseTextureProps>) => void;
}) {
  const activeGrain = deriveGrainKey(current.slope);
  const activeFade: PatternFade = current.fade ?? "none";

  const controls = (
    <>
      <BackgroundEffectTabs<GrainKey>
        label="Grain"
        value={activeGrain}
        options={GRAIN_OPTIONS}
        onValueChange={(key) => {
          const preset = GRAIN_OPTIONS.find((item) => item.value === key);
          if (preset) {
            updateArgs({
              frequency: preset.frequency,
              octaves: preset.octaves,
              slope: preset.slope,
              noiseOpacity: preset.noiseOpacity,
            });
          }
        }}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<PatternFade>
        label="Fade mask"
        value={activeFade}
        options={FADE_OPTIONS}
        onValueChange={(fade) => updateArgs({ fade })}
      />
    </>
  );

  return (
    <BackgroundEffectStage controls={controls} viewportClassName="bg-section">
      <NoiseTexture {...current} />
      <BackgroundEffectHero
        badge="Monochrome · SVG Grain"
        badgeColor="neutral"
        heading="Tactile surface depth"
        subtext="Zero-asset procedural feTurbulence film grain that softens flat fills without raster images."
        primaryAction="Get started"
        secondaryAction="Learn more"
      />
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Noise Texture",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<NoiseTextureProps>();
    return (
      <NoiseTextureStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
