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
import { Typography } from "../../typography";

import {
  AURORA_TEXT_NAV_PRESETS,
  AURORA_TEXT_PRESETS,
  AURORA_TEXT_ROLE_PRESETS,
  AuroraText,
} from "../../effects/aurora-text";

const VARIANTS = [
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "lead",
  "paragraph",
  "subtext",
  "label",
  "caption",
] as const;

const TAGS = [
  "span",
  "h1",
  "h2",
  "h3",
  "h4",
  "p",
  "div",
  "label",
  "small",
] as const;

const SPEEDS = [0.5, 1, 2, 3] as const;

type NavPreset = (typeof AURORA_TEXT_NAV_PRESETS)[number];

const NAV_META: Record<
  NavPreset,
  { phrase: string; stops: string; swatches: readonly string[] }
> = {
  twilight: {
    phrase: "Dusk horizon",
    stops: "primary → violet → info",
    swatches: [
      "size-2 rounded-full bg-primary",
      "size-2 rounded-full bg-violet",
      "size-2 rounded-full bg-info",
    ],
  },
  horizon: {
    phrase: "Open sky",
    stops: "primary → info → cyan",
    swatches: [
      "size-2 rounded-full bg-primary",
      "size-2 rounded-full bg-info",
      "size-2 rounded-full bg-cyan",
    ],
  },
  breeze: {
    phrase: "Coastal mist",
    stops: "info → cyan → teal",
    swatches: [
      "size-2 rounded-full bg-info",
      "size-2 rounded-full bg-cyan",
      "size-2 rounded-full bg-teal",
    ],
  },
  vernal: {
    phrase: "Spring canopy",
    stops: "emerald → teal → cyan",
    swatches: [
      "size-2 rounded-full bg-emerald",
      "size-2 rounded-full bg-teal",
      "size-2 rounded-full bg-cyan",
    ],
  },
  orchard: {
    phrase: "Late harvest",
    stops: "gold → olive → emerald",
    swatches: [
      "size-2 rounded-full bg-gold",
      "size-2 rounded-full bg-olive",
      "size-2 rounded-full bg-emerald",
    ],
  },
  ember: {
    phrase: "Warm ember",
    stops: "amber → orange → rose",
    swatches: [
      "size-2 rounded-full bg-amber",
      "size-2 rounded-full bg-orange",
      "size-2 rounded-full bg-rose",
    ],
  },
  prism: {
    phrase: "Refracted light",
    stops: "indigo → violet → fuchsia",
    swatches: [
      "size-2 rounded-full bg-indigo",
      "size-2 rounded-full bg-violet",
      "size-2 rounded-full bg-fuchsia",
    ],
  },
  spectrum: {
    phrase: "Full spectrum",
    stops: "info → violet → fuchsia → rose",
    swatches: [
      "size-2 rounded-full bg-info",
      "size-2 rounded-full bg-violet",
      "size-2 rounded-full bg-fuchsia",
      "size-2 rounded-full bg-rose",
    ],
  },
};

const CURATED_PALETTES = [
  {
    name: "Spectrum",
    description: "Four-stop primary, cyan, emerald, and fuchsia blend.",
    colors: [
      "var(--primary)",
      "var(--cyan)",
      "var(--emerald)",
      "var(--fuchsia)",
    ],
  },
  {
    name: "Warmth",
    description: "Amber, orange, rose, and gold solar blend.",
    colors: ["var(--amber)", "var(--orange)", "var(--rose)", "var(--gold)"],
  },
  {
    name: "Depth",
    description: "Indigo, violet, teal, and info twilight blend.",
    colors: ["var(--indigo)", "var(--violet)", "var(--teal)", "var(--info)"],
  },
] as const;

const meta = preview.meta({
  ...title("primitives", "typography", "Effects", "aurora-text"),
  component: AuroraText,
  tags: ["autodocs"],
  args: {
    children: "Aurora display",
    preset: "primary",
    speed: 1,
    variant: "display",
    as: "span",
  },
  argTypes: {
    children: { control: "text" },
    preset: { control: "select", options: AURORA_TEXT_PRESETS },
    colors: { control: "object" },
    speed: { control: { type: "number", min: 0.25, max: 4, step: 0.25 } },
    variant: { control: "select", options: VARIANTS },
    as: { control: "select", options: TAGS },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="AuroraText"
      title="Interactive Playground"
      description="Configure preset palette across all 25 options, custom color stop array, speed multiplier, and semantic tag."
      specs={["CSS keyframes", "17 role presets", "8 nav presets"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <AuroraText {...args} weight="bold" />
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
        subtitle="Default multi-stop aurora"
        title="Flowing Semantic Aurora"
        description="Diagonal multi-stop gradient animated with pure CSS keyframes while preserving a dedicated screen-reader text copy."
        specs={["animate-aurora", "10s linear", "sr-only copy"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <AuroraText variant="display" weight="bold">
          Luminous interfaces
        </AuroraText>
      </Stage>

      <Stage
        category="Navigation"
        subtitle="8 nav-progress gradients"
        title="Navigation Progress Gradients"
        description="Harmonized multi-stop aurora palettes matched to the navigation progress bar presets."
        specs={["2x4 matrix", "token-only stops", "light + dark"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={4}>
            {AURORA_TEXT_NAV_PRESETS.map((preset) => {
              const info = NAV_META[preset];
              return (
                <Card key={preset} className="h-full">
                  <CardContent className="flex flex-col items-start gap-3 py-5">
                    <div className="flex w-full items-center justify-between gap-2">
                      <Badge variant="surface" size="xs">
                        {preset}
                      </Badge>
                      <div
                        className="flex items-center gap-1"
                        aria-hidden="true"
                      >
                        {info.swatches.map((swatch) => (
                          <div key={swatch} className={swatch} />
                        ))}
                      </div>
                    </div>
                    <AuroraText variant="h4" weight="bold" preset={preset}>
                      {info.phrase}
                    </AuroraText>
                    <Typography
                      variant="fineprint"
                      family="mono"
                      color="subtle"
                    >
                      {info.stops}
                    </Typography>
                  </CardContent>
                </Card>
              );
            })}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="Curated & 17-role blends"
        title="All 17 Color Roles & Custom Blends"
        description="Supply custom multi-stop arrays or select any semantic or categorical role preset."
        specs={["3 curated", "17 roles", "token-only"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-5">
          <Matrix columns={3}>
            {CURATED_PALETTES.map((palette) => (
              <Card key={palette.name}>
                <CardHeader>
                  <CardTitle>{palette.name}</CardTitle>
                  <CardDescription>{palette.description}</CardDescription>
                </CardHeader>
                <CardContent className="py-4">
                  <AuroraText
                    variant="h4"
                    weight="bold"
                    colors={palette.colors}
                  >
                    Aurora flow
                  </AuroraText>
                </CardContent>
              </Card>
            ))}
          </Matrix>

          <Matrix columns={4}>
            {AURORA_TEXT_ROLE_PRESETS.map((role) => (
              <Card key={role} className="h-full">
                <CardContent className="flex flex-col items-start gap-2 py-5">
                  <Badge variant="tint" color={role} size="xs">
                    {role}
                  </Badge>
                  <AuroraText variant="h5" weight="bold" preset={role}>
                    Aurora flow
                  </AuroraText>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Motion"
        subtitle="Speed multipliers"
        title="Speed Comparison"
        description="Scale the 10-second base cycle cleanly with the speed multiplier."
        specs={["0.5x–3x speed", "--aurora-duration"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-col gap-3 py-6">
            {SPEEDS.map((speed) => (
              <div
                key={speed}
                className="border-line bg-inset flex items-center justify-between gap-4 rounded-lg border px-4 py-3"
              >
                <Badge variant="surface" size="xs" className="font-mono">
                  {speed}x ({Math.round((10 / speed) * 10) / 10}s)
                </Badge>
                <AuroraText
                  variant="h4"
                  weight="bold"
                  preset="cyan"
                  speed={speed}
                >
                  Continuous flow
                </AuroraText>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
});
