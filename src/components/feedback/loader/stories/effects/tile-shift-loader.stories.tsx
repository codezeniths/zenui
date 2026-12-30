import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  LOADER_COLOR_ROLES,
  type LoaderEffectColor,
} from "../../effects/_shared/loader-colors";
import {
  TILE_SHIFT_FINISHES,
  type TileShiftFinish,
  TileShiftLoader,
} from "../../effects/tile-shift-loader";

const ALL_COLORS: readonly LoaderEffectColor[] = [
  ...LOADER_COLOR_ROLES,
  "neutral",
];

const FINISH_DETAILS: Record<
  TileShiftFinish,
  { name: string; detail: string }
> = {
  matte: {
    name: "Matte",
    detail:
      "Soft satin gradient, crisp hairline border, delicate ambient lift.",
  },
  frosted: {
    name: "Frosted",
    detail: "Translucent glass tint with subtle backdrop blur and rim sheen.",
  },
  glow: {
    name: "Glow",
    detail: "Minimal tinted surface edged by a quiet diffused luminous halo.",
  },
};

const SPEEDS: ReadonlyArray<{
  duration: number;
  label: string;
  detail: string;
}> = [
  { duration: 1.4, label: "Brisk", detail: "1.4s cycle" },
  { duration: 2.4, label: "Balanced", detail: "2.4s default" },
  { duration: 3.6, label: "Calm", detail: "3.6s cycle" },
];

const meta = preview.meta({
  ...title("feedback", "loader", "Effects", "tile-shift-loader"),
  component: TileShiftLoader,
  tags: ["!autodocs"],
  args: {
    size: "md",
    finish: "matte",
    duration: 2.4,
    label: "Loading",
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    finish: { control: "inline-radio", options: [...TILE_SHIFT_FINISHES] },
    color: { control: "select", options: [...ALL_COLORS] },
    duration: { control: { type: "range", min: 1.0, max: 5.0, step: 0.2 } },
    label: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Tile Shift Loader",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="TileShiftLoader"
        title="Interactive Playground"
        description="Minimal flat sliding tiles with crisp rounded edges and subtle matte, frosted, or glow depth — pure CSS keyframes with only the 5 active tiles in the DOM."
        specs={["5 active tiles", "3 flat finishes", "17 roles + neutral"]}
        surface="ambient"
        align="center"
        height="medium"
      >
        <TileShiftLoader {...args} />
      </Stage>

      <Stage
        category="Finishes"
        subtitle="Flat tactile surfaces"
        title="Matte, Frosted & Glow"
        description="Each finish builds quiet material depth from hairline borders, soft inner highlights, and subtle ambient diffusion using theme tokens only."
        specs={["matte", "frosted", "glow"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={3}>
            {TILE_SHIFT_FINISHES.map((finish) => (
              <Card key={finish} variant="elevated" className="h-full">
                <CardContent className="flex flex-col items-center justify-between gap-4 py-6 text-center">
                  <TileShiftLoader
                    size="md"
                    finish={finish}
                    label={`${FINISH_DETAILS[finish].name} tile shift loader`}
                  />
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="flex items-center gap-2">
                      <Typography
                        variant="label"
                        className="text-foreground-emphasis font-semibold"
                      >
                        {FINISH_DETAILS[finish].name}
                      </Typography>
                      <Badge variant="tint" size="xs" className="font-mono">
                        {finish}
                      </Badge>
                    </div>
                    <Typography variant="fineprint" color="muted">
                      {FINISH_DETAILS[finish].detail}
                    </Typography>
                  </div>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles + neutral"
        title="All Semantic & Categorical Roles"
        description="Every tile gradient, hairline border, and subtle ambient glow adapts cleanly across all 17 palettes and both light and dark modes."
        specs={["18 colors", "OKLab color-mix"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {ALL_COLORS.map((color) => (
              <Card key={color} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-2 py-5 text-center">
                  <TileShiftLoader
                    size="sm"
                    color={color}
                    label={`${color} tile shift loader`}
                    className="p-2"
                  />
                  <Badge variant="tint" color={color} size="xs">
                    {color}
                  </Badge>
                  <Typography variant="fineprint" family="mono" color="muted">
                    {color === "neutral"
                      ? "var(--foreground)"
                      : `var(--${color})`}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Timing"
        subtitle="Cycle speed cadence"
        title="Cycle Speed"
        description="Tune cycle duration to match workflow tempo."
        specs={["1.4s / 2.4s / 3.6s"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="border-line bg-card mx-auto w-full max-w-5xl rounded-xl border px-6 py-8">
          <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-3">
            {SPEEDS.map(({ duration, label, detail }) => (
              <div
                key={duration}
                className="flex flex-col items-center gap-2 text-center"
              >
                <TileShiftLoader
                  size="sm"
                  duration={duration}
                  finish="glow"
                  label={`${label} speed tile shift loader`}
                  className="p-2"
                />
                <Typography
                  variant="label"
                  className="text-foreground-emphasis font-semibold"
                >
                  {label}
                </Typography>
                <Typography variant="fineprint" family="mono" color="muted">
                  {detail}
                </Typography>
              </div>
            ))}
          </div>
        </div>
      </Stage>

      <Stage
        category="Usage"
        subtitle="In-context surfaces"
        title="Workspace Context Cards"
        description="Quiet enough to sit inside calm product surfaces while still communicating unmistakable forward motion."
        specs={["matte", "frosted", "glow"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={3}>
            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-3 py-7 text-center">
                <TileShiftLoader
                  size="sm"
                  finish="matte"
                  color="info"
                  label="Reindexing workspace"
                />
                <Typography
                  variant="label"
                  className="text-foreground-emphasis font-semibold"
                >
                  Reindexing workspace
                </Typography>
                <Typography variant="fineprint" color="muted">
                  Syncing layout tokens across cached routes.
                </Typography>
              </CardContent>
            </Card>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-3 py-7 text-center">
                <TileShiftLoader
                  size="sm"
                  finish="frosted"
                  color="success"
                  label="Preparing preview"
                />
                <Typography
                  variant="label"
                  className="text-foreground-emphasis font-semibold"
                >
                  Preparing preview
                </Typography>
                <Typography variant="fineprint" color="muted">
                  Compiling static assets for review.
                </Typography>
              </CardContent>
            </Card>
            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-3 py-7 text-center">
                <TileShiftLoader
                  size="sm"
                  finish="glow"
                  color="violet"
                  label="Arranging blocks"
                />
                <Typography
                  variant="label"
                  className="text-foreground-emphasis font-semibold"
                >
                  Arranging blocks
                </Typography>
                <Typography variant="fineprint" color="muted">
                  Rebalancing queued pipeline tasks.
                </Typography>
              </CardContent>
            </Card>
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
