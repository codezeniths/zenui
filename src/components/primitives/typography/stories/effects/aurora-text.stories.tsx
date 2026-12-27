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

import { AURORA_TEXT_PRESETS, AuroraText } from "../../effects/aurora-text";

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

const CURATED_PALETTES = [
  {
    name: "Spectrum",
    colors: [
      "var(--primary)",
      "var(--cyan)",
      "var(--emerald)",
      "var(--fuchsia)",
    ],
  },
  {
    name: "Warmth",
    colors: ["var(--amber)", "var(--orange)", "var(--rose)", "var(--gold)"],
  },
  {
    name: "Depth",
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
      description="Configure preset palette, custom color stop array, CSS animation speed multiplier, typography variant, and tag."
      specs={["CSS keyframes", "sr-only backup", "17 presets"]}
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
        description="Diagonal 4-stop gradient animated with pure CSS keyframes while preserving a dedicated screen-reader text copy."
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
        category="Palettes"
        subtitle="Curated & 17-role blends"
        title="Theme-Curated Palettes & All 17 Presets"
        description="Supply custom multi-stop arrays or select any semantic or categorical preset."
        specs={["3 curated", "17 presets", "token-only"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-5">
          <Matrix columns={3}>
            {CURATED_PALETTES.map((palette) => (
              <Card key={palette.name}>
                <CardHeader>
                  <CardTitle>{palette.name}</CardTitle>
                  <CardDescription>Custom 4-stop blend.</CardDescription>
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
            {AURORA_TEXT_PRESETS.map((preset) => (
              <Card key={preset} className="h-full">
                <CardContent className="flex flex-col items-start gap-2 py-5">
                  <Badge variant="subtle" color={preset} size="xs">
                    {preset}
                  </Badge>
                  <AuroraText variant="h5" weight="bold" preset={preset}>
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
        subtitle="Speed steps"
        title="Animation Cadence Comparison"
        description="Scale the 10-second base cycle with the speed multiplier."
        specs={["0.5x–3x speed", "--aurora-duration"]}
        surface="ambient"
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

      <Stage
        category="Scale"
        subtitle="Typography tiers"
        title="Display Through Caption Scale"
        description="Pairs seamlessly with every Typography scale tier and font family."
        specs={["display–caption", "bg-clip-text"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-col gap-3 py-6">
            {(
              [
                "display",
                "h1",
                "h2",
                "h3",
                "h4",
                "h5",
                "lead",
                "caption",
              ] as const
            ).map((variant) => (
              <div
                key={variant}
                className="border-line flex items-baseline justify-between gap-4 border-b pb-3 last:border-b-0 last:pb-0"
              >
                <AuroraText
                  variant={variant}
                  weight={variant === "caption" ? "medium" : "bold"}
                  preset="fuchsia"
                >
                  {variant === "caption"
                    ? "Caption metadata tier"
                    : "Aurora headline"}
                </AuroraText>
                <Typography variant="fineprint" family="mono" color="subtle">
                  {variant}
                </Typography>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
});
