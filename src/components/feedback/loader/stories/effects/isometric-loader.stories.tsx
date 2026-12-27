import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { IsometricLoader } from "../../effects/isometric-loader";
import { LOADER_COLOR_ROLES } from "../../effects/_shared/loader-colors";

const SIZE_LADDER = [
  { size: "sm" as const, label: "Small (0.75x)", detail: "18px cubes" },
  { size: "md" as const, label: "Medium (1.0x)", detail: "24px cubes" },
  { size: "lg" as const, label: "Large (1.35x)", detail: "32px cubes" },
  { size: 1.6, label: "Custom (1.6x)", detail: "38px cubes" },
] as const;

const SPEED_LADDER = [
  { duration: 1.2, label: "1.2s (fast)" },
  { duration: 2.4, label: "2.4s (default)" },
  { duration: 4.0, label: "4.0s (ambient)" },
] as const;

const meta = preview.meta({
  ...title("feedback", "loader", "Effects", "isometric-loader"),
  component: IsometricLoader,
  tags: ["autodocs"],
  args: {
    size: "md",
    duration: 2.4,
    label: "Loading",
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg", 0.5, 1.0, 1.6] },
    duration: { control: { type: "number", min: 0.8, max: 6, step: 0.2 } },
    color: { control: "select", options: [...LOADER_COLOR_ROLES] },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="IsometricLoader"
      title="Interactive Playground"
      description="Tune preset or numeric scale, CSS keyframe cycle duration, semantic color role, and accessible label."
      specs={["pure CSS 3D", "zero motion/react", "17 color roles"]}
      surface="ambient"
      align="center"
      height="medium"
    >
      <IsometricLoader {...args} />
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Base"
        subtitle="Default hero"
        title="Pure CSS 3D Isometric Sliding Blocks"
        description="Five cubic perspective blocks cascade through an isometric coordination lattice powered purely by loader.css keyframes."
        specs={["data-effect=isometric", "square1–square5 keyframes"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <IsometricLoader size="lg" />
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Semantic & Categorical Roles"
        description="Front, top, and right 3D cube faces resolve cleanly to base, subtle, and emphasis tokens for every palette role."
        specs={["17 roles", "3-face shading"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {LOADER_COLOR_ROLES.map((color) => (
              <Card key={color} variant="elevated" className="h-full">
                <CardContent className="flex flex-col items-center gap-2 py-4 text-center">
                  <IsometricLoader
                    size="sm"
                    color={color}
                    label={`${color} isometric loader`}
                  />
                  <Badge variant="tint" color={color} size="xs">
                    {color}
                  </Badge>
                  <Typography variant="fineprint" family="mono" color="muted">
                    var(--{color})
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Scale & Speed"
        subtitle="Size presets, custom scale & duration"
        title="Scale & Cycle Speed Ladders"
        description="Scale smoothly from compact sm panels to custom numeric multipliers, and adjust cycle duration via --loader-duration."
        specs={["sm / md / lg / custom", "1.2s–4.0s"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Card variant="default">
            <CardContent className="grid grid-cols-1 items-end gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
              {SIZE_LADDER.map(({ size, label, detail }) => (
                <div
                  key={String(size)}
                  className="flex flex-col items-center gap-2 text-center"
                >
                  <IsometricLoader size={size} label={label} />
                  <Typography variant="label" color="emphasis">
                    {label}
                  </Typography>
                  <Typography variant="caption" color="muted">
                    {detail}
                  </Typography>
                </div>
              ))}
            </CardContent>
          </Card>

          <Matrix columns={3}>
            {SPEED_LADDER.map(({ duration, label }) => (
              <Card key={duration} variant="section" className="h-full">
                <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
                  <IsometricLoader
                    size="sm"
                    color="cyan"
                    duration={duration}
                    label={label}
                  />
                  <Typography variant="label" color="emphasis">
                    {label}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Context"
        subtitle="Status labels & card surface"
        title="Workspace Initialization Cards"
        description="Pair the pure CSS isometric lattice with clear status copy inside elevated cards and recessed inset surfaces."
        specs={["Card elevated", "inset well", "sr-only label"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>Compiling Shader Graph</CardTitle>
                <Badge variant="tint" color="violet" size="xs">
                  GPU
                </Badge>
              </div>
              <CardDescription>
                Building WebGL pipeline variants for active scene
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-line bg-inset flex flex-col items-center gap-3 rounded-xl border py-6">
                <IsometricLoader
                  size="sm"
                  color="violet"
                  label="Compiling shader graph"
                />
                <Typography variant="caption" color="muted">
                  Zero JS animation loop overhead
                </Typography>
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>Indexing Vector Store</CardTitle>
                <Badge variant="tint" color="teal" size="xs">
                  Syncing
                </Badge>
              </div>
              <CardDescription>
                Re-balancing shard partitions across regions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-line bg-inset flex flex-col items-center gap-3 rounded-xl border py-6">
                <IsometricLoader
                  size="sm"
                  color="teal"
                  duration={3.0}
                  label="Indexing vector store"
                />
                <Typography variant="caption" color="muted">
                  Reduced-motion safe static lattice
                </Typography>
              </div>
            </CardContent>
          </Card>
        </div>
      </Stage>
    </div>
  ),
});
