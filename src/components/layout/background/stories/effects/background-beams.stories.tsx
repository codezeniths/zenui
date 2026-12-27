import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { BackgroundBeams } from "../../effects/background-beams";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const COLOR_OPTIONS = [
  "var(--primary)",
  "var(--secondary)",
  "var(--success)",
  "var(--warning)",
  "var(--info)",
  "var(--destructive)",
  "var(--rose)",
  "var(--orange)",
  "var(--amber)",
  "var(--gold)",
  "var(--olive)",
  "var(--emerald)",
  "var(--teal)",
  "var(--cyan)",
  "var(--indigo)",
  "var(--violet)",
  "var(--fuchsia)",
] as const;

const ROLE_PRESETS: ReadonlyArray<{
  label: string;
  colorFrom: string;
  colorVia: string;
  colorTo: string;
  badgeColor:
    | "primary"
    | "success"
    | "warning"
    | "info"
    | "destructive"
    | "cyan"
    | "violet"
    | "rose"
    | "emerald";
}> = [
  {
    label: "Primary",
    colorFrom: "var(--primary)",
    colorVia: "var(--secondary)",
    colorTo: "var(--indigo)",
    badgeColor: "primary",
  },
  {
    label: "Cyan / Teal",
    colorFrom: "var(--cyan)",
    colorVia: "var(--teal)",
    colorTo: "var(--emerald)",
    badgeColor: "cyan",
  },
  {
    label: "Violet / Fuchsia",
    colorFrom: "var(--violet)",
    colorVia: "var(--fuchsia)",
    colorTo: "var(--indigo)",
    badgeColor: "violet",
  },
  {
    label: "Success",
    colorFrom: "var(--emerald)",
    colorVia: "var(--success)",
    colorTo: "var(--olive)",
    badgeColor: "success",
  },
  {
    label: "Warning",
    colorFrom: "var(--amber)",
    colorVia: "var(--warning)",
    colorTo: "var(--gold)",
    badgeColor: "warning",
  },
  {
    label: "Destructive",
    colorFrom: "var(--rose)",
    colorVia: "var(--destructive)",
    colorTo: "var(--orange)",
    badgeColor: "destructive",
  },
];

const meta = preview.meta({
  ...title("layout", "background", "Effects", "background-beams"),
  component: BackgroundBeams,
  tags: ["autodocs"],
  args: {
    colorFrom: "var(--primary)",
    colorVia: "var(--secondary)",
    colorTo: "var(--indigo)",
  },
  argTypes: {
    colorFrom: { control: "select", options: [...COLOR_OPTIONS] },
    colorVia: { control: "select", options: [...COLOR_OPTIONS] },
    colorTo: { control: "select", options: [...COLOR_OPTIONS] },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="bg-background border-line relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl border">
      <BackgroundBeams {...args} />
      <Card variant="elevated" className="relative max-w-md">
        <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
          <Badge variant="tint" color="primary" size="xs">
            background-beams
          </Badge>
          <Typography variant="h4" color="heading">
            Radiant spline paths
          </Typography>
          <Typography variant="subtext" color="muted">
            Fifty layered SVG curves carry slow animated gradients driven by
            semantic CSS variables.
          </Typography>
        </CardContent>
      </Card>
    </div>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="Full-frame hero readability"
        title="BackgroundBeams atmospheric stage"
        description="Soft diagonal light trails maintain clear foreground legibility for display copy and calls to action."
        specs={["50 SVG splines", "3-stop gradient", "reduced-motion"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="bg-background border-line relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border">
          <BackgroundBeams />
          <div className="relative flex max-w-lg flex-col items-center gap-3 px-6 text-center">
            <Badge variant="tint" color="primary" size="xs">
              Atmospheric
            </Badge>
            <Typography variant="h2" color="heading">
              Crafted for clarity
            </Typography>
            <Typography variant="lead" color="muted">
              Animated gradients sweep smoothly across curved paths without
              competing with foreground copy.
            </Typography>
          </div>
        </div>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="Semantic 3-stop presets"
        title="Color role combinations"
        description="All stops consume CSS variables directly so light and dark themes stay harmonious."
        specs={["17 color tokens", "3 gradient stops"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {ROLE_PRESETS.map((preset) => (
            <div
              key={preset.label}
              className="bg-background border-line relative h-44 overflow-hidden rounded-lg border"
            >
              <BackgroundBeams
                colorFrom={preset.colorFrom}
                colorVia={preset.colorVia}
                colorTo={preset.colorTo}
              />
              <div className="relative flex h-full items-end p-3">
                <Badge variant="tint" color={preset.badgeColor} size="xs">
                  {preset.label}
                </Badge>
              </div>
            </div>
          ))}
        </Matrix>
      </Stage>

      <Stage
        category="Composition"
        subtitle="Card & full-spectrum roles"
        title="17-role monochrome beams"
        description="Each semantic role works cleanly as a monochrome beam gradient by matching start, mid, and end stops."
        specs={["monochrome beams", "all 17 tokens"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={4}>
          {[
            "primary",
            "secondary",
            "success",
            "warning",
            "info",
            "destructive",
            "rose",
            "orange",
            "amber",
            "gold",
            "olive",
            "emerald",
            "teal",
            "cyan",
            "indigo",
            "violet",
            "fuchsia",
          ].map((role) => (
            <div
              key={role}
              className="bg-background border-line relative h-28 overflow-hidden rounded-lg border"
            >
              <BackgroundBeams
                colorFrom={`var(--${role})`}
                colorVia={`var(--${role})`}
                colorTo={`var(--${role})`}
              />
              <div className="relative flex h-full items-end p-2">
                <Badge variant="outline" size="xs">
                  {role}
                </Badge>
              </div>
            </div>
          ))}
        </Matrix>
      </Stage>
    </div>
  ),
});
