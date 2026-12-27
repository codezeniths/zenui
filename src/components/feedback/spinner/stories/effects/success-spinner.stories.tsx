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

import type { SpinnerEffectColor } from "../../effects/_shared/spinner-colors";
import { SuccessSpinner } from "../../effects/success-spinner";

const COLORS: readonly SpinnerEffectColor[] = [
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
];

const SIZE_LADDER = [
  { token: "xs", size: 14 },
  { token: "sm", size: 20 },
  { token: "md", size: 28 },
  { token: "lg", size: 40 },
  { token: "xl", size: 52 },
] as const;

const SPEED_OPTIONS = [
  { label: "Slow", speed: 2.4, note: "2.4s cycle" },
  { label: "Default", speed: 1.2, note: "1.2s cycle" },
  { label: "Fast", speed: 0.6, note: "0.6s cycle" },
] as const;

const DEFAULT_COLOR: SpinnerEffectColor = COLORS[2] ?? "success";

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "success-spinner"),
  component: SuccessSpinner,
  tags: ["autodocs"],
  args: {
    size: 28,
    color: DEFAULT_COLOR,
    speed: 1.2,
    label: "Success operation in progress",
  },
  argTypes: {
    size: { control: { type: "range", min: 14, max: 72, step: 2 } },
    color: {
      control: "select",
      options: [...COLORS, "neutral", "muted", "current"],
    },
    accentColor: {
      control: "select",
      options: [undefined, ...COLORS, "neutral", "muted", "current"],
    },
    speed: { control: { type: "range", min: 0.4, max: 4, step: 0.1 } },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="SuccessSpinner"
      title="Interactive Playground"
      description="Counter-rotating emerald arcs with a soft pulsing core bound to semantic success tokens by default."
      specs={["dual arcs", "pulse core", "blur halo"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <SuccessSpinner {...args} />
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
        subtitle="Semantic confirmation context"
        title="Success Laser Arc Spinner"
        description="Designed for integrity checks, verification pipelines, and positive async confirmation states."
        specs={["var(--success)", "var(--success-ink)", "1.2s cycle"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <Card className="h-full">
            <CardContent className="flex flex-col items-center justify-center gap-4 py-8">
              <SuccessSpinner size={44} />
              <Badge variant="tint" color="success" size="xs">
                Default success role
              </Badge>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardContent className="flex items-center justify-center gap-4 py-8">
              <SuccessSpinner size={20} />
              <Typography
                as="span"
                className="text-success-ink text-sm font-medium"
              >
                Verifying deployment checksum...
              </Typography>
            </CardContent>
          </Card>
        </Matrix>
      </Stage>

      <Stage
        category="Colors"
        subtitle="Full 17-role palette"
        title="All 17 Semantic & Categorical Roles"
        description="Defaults to success while accepting any of the 17 palette roles plus an independent accentColor arc."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>Color Role Matrix</CardTitle>
            <CardDescription>
              The secondary arc automatically pairs with the matching semantic
              ink token.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-6 py-6">
            {COLORS.map((role) => (
              <div key={role} className="flex w-20 flex-col items-center gap-2">
                <SuccessSpinner size={28} color={role} />
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {role}
                </Typography>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Sizes"
        subtitle="xs through xl ladder"
        title="Optical Size Ladder"
        description="Core diameter (35%) and halo (65%) scale automatically from the size prop."
        specs={["14px", "20px", "28px", "40px", "52px"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-wrap items-end justify-around gap-8 py-8">
            {SIZE_LADDER.map(({ token, size }) => (
              <div key={token} className="flex flex-col items-center gap-3">
                <SuccessSpinner size={size} />
                <Badge variant="surface" size="xs" className="font-mono">
                  {token} ({size}px)
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Motion"
        subtitle="Cadence comparison"
        title="Speed Cadence Comparison"
        description="Outer rotation (1x) and counter-rotating inner arc / pulse (0.67x) stay synchronized across speeds."
        specs={["slow 2.4s", "default 1.2s", "fast 0.6s"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {SPEED_OPTIONS.map(({ label, speed, note }) => (
            <Card key={label} className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <SuccessSpinner size={36} speed={speed} />
                <Badge variant="tint" color="success" size="xs">
                  {label} · {note}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </Matrix>
      </Stage>
    </div>
  ),
});
