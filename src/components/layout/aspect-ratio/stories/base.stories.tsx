import { ASPECT_RATIO_PRESETS, AspectRatio } from "../index";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const PRESET_ENTRIES = Object.entries(ASPECT_RATIO_PRESETS);

const PRESET_HINTS: Record<string, string> = {
  square: "Avatars & gallery tiles",
  landscape: "Standard photo frames",
  portrait: "Editorial & mobile cards",
  video: "HD widescreen embeds",
  cinema: "Ultrawide hero banners",
  golden: "Balanced feature blocks",
};

const meta = preview.meta({
  ...title("layout", "aspect-ratio", "Base"),
  component: AspectRatio,
  args: {
    ratio: 16 / 9,
  },
  argTypes: {
    ratio: { control: { type: "number", min: 0.25, max: 4, step: 0.1 } },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="AspectRatio playground"
      description="Locks media, charts, and card frames to deterministic proportional ratios across responsive container widths."
      specs={["ASPECT_RATIO_PRESETS", "ratio prop"]}
      surface="ambient"
      height="medium"
    >
      <div className="w-full max-w-sm">
        <AspectRatio {...args}>
          <div className="border-line bg-card flex size-full flex-col items-center justify-center gap-2 rounded-xl border p-4">
            <Typography variant="data" color="muted">
              {Number(args.ratio ?? 16 / 9).toFixed(2)} : 1
            </Typography>
            <Badge variant="surface" size="xs" className="font-mono">
              responsive frame
            </Badge>
          </div>
        </AspectRatio>
      </div>
    </Stage>
  ),
});

export const Presets = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Built-in ratio presets"
      title="Aspect ratio presets"
      description="Standard proportions exposed through ASPECT_RATIO_PRESETS for video players, avatars, portraits, and widescreen banners."
      specs={PRESET_ENTRIES.map(([k]) => k)}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid
        cols="none"
        gap="none"
        className="mx-auto max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {PRESET_ENTRIES.map(([name, ratio]) => (
          <div
            key={name}
            className="border-line bg-card flex flex-col justify-between gap-3 rounded-xl border p-4"
          >
            <div className="flex items-baseline justify-between gap-2">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium capitalize"
              >
                {name}
              </Typography>
              <Badge variant="surface" size="xs" className="font-mono">
                {Number(ratio).toFixed(2)}
              </Badge>
            </div>
            <AspectRatio ratio={Number(ratio)}>
              <div className="border-line bg-section flex size-full items-center justify-center rounded-lg border">
                <Typography variant="fineprint" family="mono" color="muted">
                  {name}
                </Typography>
              </div>
            </AspectRatio>
            <Typography as="span" className="text-foreground-subtle text-xs">
              {PRESET_HINTS[name] ?? "Proportional frame"}
            </Typography>
          </div>
        ))}
      </Grid>
    </Stage>
  ),
});
