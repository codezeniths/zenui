import { Compass, Sparkles } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Section, Stage } from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  HOVER_BORDER_COLORS,
  type HoverBorderColor,
  HoverBorderGradient,
} from "../../effects/hover-border-gradient";

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const SPEEDS = [0.6, 1.2, 2.4] as const;
const RADII = [
  { label: "rounded-full", value: "rounded-full" },
  { label: "rounded-xl", value: "rounded-xl" },
  { label: "rounded-md", value: "rounded-md" },
] as const;

const COLOR_TOKEN: Record<HoverBorderColor, string> = {
  primary: "var(--primary)",
  secondary: "var(--secondary-ink)",
  success: "var(--success)",
  warning: "var(--warning)",
  info: "var(--info)",
  destructive: "var(--destructive)",
  rose: "var(--rose)",
  orange: "var(--orange)",
  amber: "var(--amber)",
  gold: "var(--gold)",
  olive: "var(--olive)",
  emerald: "var(--emerald)",
  teal: "var(--teal)",
  cyan: "var(--cyan)",
  indigo: "var(--indigo)",
  violet: "var(--violet)",
  fuchsia: "var(--fuchsia)",
};

const ROLE_INK_CLASS: Record<HoverBorderColor, string> = {
  primary: "text-primary-ink",
  secondary: "text-secondary-ink",
  success: "text-success-ink",
  warning: "text-warning-ink",
  info: "text-info-ink",
  destructive: "text-destructive-ink",
  rose: "text-rose-ink",
  orange: "text-orange-ink",
  amber: "text-amber-ink",
  gold: "text-gold-ink",
  olive: "text-olive-ink",
  emerald: "text-emerald-ink",
  teal: "text-teal-ink",
  cyan: "text-cyan-ink",
  indigo: "text-indigo-ink",
  violet: "text-violet-ink",
  fuchsia: "text-fuchsia-ink",
};

function makeSurfaceBackground(color: HoverBorderColor): string {
  return `color-mix(in oklab, ${COLOR_TOKEN[color]} 14%, var(--card))`;
}

function makeSurfaceGradient(color: HoverBorderColor): string {
  const token = COLOR_TOKEN[color];
  return `linear-gradient(135deg, color-mix(in oklab, ${token} 24%, var(--card)) 0%, color-mix(in oklab, ${token} 8%, var(--card)) 100%)`;
}

const DEFAULT_COLOR: HoverBorderColor = HOVER_BORDER_COLORS[0];

const meta = preview.meta({
  ...title("primitives", "button", "Effects", "hover-border-gradient"),
  component: HoverBorderGradient,
  tags: ["autodocs"],
  args: {
    children: "Explore API",
    color: DEFAULT_COLOR,
    duration: 1.2,
    clockwise: true,
    background: "var(--card)",
    textColor: "var(--foreground-emphasis)",
    borderRadius: "rounded-full",
    size: "md",
    isLoading: false,
    disabled: false,
  },
  argTypes: {
    children: { control: "text" },
    color: {
      control: "select",
      options: HOVER_BORDER_COLORS,
    },
    highlightColor: { control: "text" },
    duration: {
      control: { type: "range", min: 0.3, max: 3, step: 0.1 },
    },
    clockwise: { control: "boolean" },
    background: { control: "text" },
    textColor: { control: "text" },
    borderRadius: {
      control: "select",
      options: RADII.map((r) => r.value),
    },
    size: {
      control: "select",
      options: SIZES,
    },
    isLoading: { control: "boolean" },
    disabled: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="HoverBorderGradient"
      title="Interactive Playground"
      description="Orbiting radial gradient spotlight around a 1px perimeter border. Hover the button to pause rotation and illuminate the entire edge."
      specs={["17 colors", "clockwise", "hover expand"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <HoverBorderGradient
        {...args}
        leftIcon={<Compass aria-hidden="true" className="size-4" />}
      />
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
        subtitle="Rotating spotlight"
        title="Hover to Expand the Perimeter Highlight"
        description="Moves smoothly across TOP, LEFT, BOTTOM, and RIGHT radial anchor points while resting, then floods the full perimeter on hover."
        specs={["blur(2px)", "bg-line base", "interval cleanup"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <HoverBorderGradient
            leftIcon={<Compass aria-hidden="true" className="size-4" />}
          >
            Explore documentation
          </HoverBorderGradient>
          <HoverBorderGradient borderRadius="rounded-xl">
            View pricing
          </HoverBorderGradient>
        </div>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 spotlight colors"
        title="All 17 Spotlight Border Colors"
        description="Every semantic and categorical token illuminates cleanly over the neutral border line."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>17 Color Tokens</CardTitle>
            <CardDescription>
              Use highlightColor to supply any custom CSS color override.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
            {HOVER_BORDER_COLORS.map((color) => (
              <div key={color} className="flex flex-col items-center gap-2">
                <HoverBorderGradient color={color} size="sm">
                  {color}
                </HoverBorderGradient>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {color}
                </Typography>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Motion"
        subtitle="Direction & speed"
        title="Clockwise vs. Counter-Clockwise & Speed Steps"
        description="Control rotation direction with clockwise and step timing via duration."
        specs={["clockwise", "0.6s–2.4s"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardContent className="py-6">
            <Matrix columns={2}>
              <Section
                title="Rotation Direction"
                description="Orbit clockwise or counter-clockwise around the edge."
              >
                <div className="flex flex-wrap items-center gap-3">
                  <HoverBorderGradient color="indigo" clockwise size="sm">
                    Clockwise
                  </HoverBorderGradient>
                  <HoverBorderGradient
                    color="violet"
                    clockwise={false}
                    size="sm"
                  >
                    Counter-clockwise
                  </HoverBorderGradient>
                </div>
              </Section>

              <Section
                title="Step Duration"
                description="Seconds per edge transition while resting."
              >
                <div className="flex flex-wrap items-center gap-3">
                  {SPEEDS.map((duration) => (
                    <HoverBorderGradient
                      key={duration}
                      color="teal"
                      duration={duration}
                      size="sm"
                    >
                      {`${duration}s`}
                    </HoverBorderGradient>
                  ))}
                </div>
              </Section>
            </Matrix>
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Surfaces"
        subtitle="Tinted & gradient interiors"
        title="Tinted & Gradient Interiors + Matching Rim Spotlights"
        description="Pair each role's subtle solid tint or linear-gradient surface fill with its matching orbiting rim highlight."
        specs={["17 roles", "color-mix tint", "gradient background"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto grid w-full max-w-5xl gap-5">
          <Card>
            <CardHeader>
              <CardTitle>Tinted Interiors</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
              {HOVER_BORDER_COLORS.map((color) => (
                <div key={color} className="flex flex-col items-center gap-2">
                  <HoverBorderGradient
                    color={color}
                    background={makeSurfaceBackground(color)}
                    className={ROLE_INK_CLASS[color]}
                    size="sm"
                    leftIcon={
                      <Sparkles aria-hidden="true" className="size-3.5" />
                    }
                  >
                    {color}
                  </HoverBorderGradient>
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs"
                  >
                    {color}
                  </Typography>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Gradient Interiors</CardTitle>
              <CardDescription>
                The background prop uses the CSS background shorthand so
                linear-gradient surfaces apply directly inside the 1px rim.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
              {HOVER_BORDER_COLORS.map((color) => (
                <div key={color} className="flex flex-col items-center gap-2">
                  <HoverBorderGradient
                    color={color}
                    background={makeSurfaceGradient(color)}
                    className={ROLE_INK_CLASS[color]}
                    size="sm"
                    leftIcon={
                      <Sparkles aria-hidden="true" className="size-3.5" />
                    }
                  >
                    {color}
                  </HoverBorderGradient>
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs"
                  >
                    {color}
                  </Typography>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </Stage>

      <Stage
        category="States & Sizes"
        subtitle="Scale, radii & lifecycle"
        title="Sizes, Radii, Loading & Disabled"
        description="Proportional sizing from xs to xl, custom borderRadius classes, loading spinner, and disabled state."
        specs={["xs–xl", "radii", "isLoading", "disabled"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto grid w-full max-w-5xl gap-5">
          <Card>
            <CardHeader>
              <CardTitle>Size Ladder</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap items-end justify-center gap-4 py-5">
              {SIZES.map((size) => (
                <div key={size} className="flex flex-col items-center gap-2">
                  <HoverBorderGradient color="primary" size={size}>
                    Action
                  </HoverBorderGradient>
                  <Typography
                    as="span"
                    className="text-foreground-muted font-mono text-xs uppercase"
                  >
                    {size}
                  </Typography>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Radii & Lifecycle States</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-center gap-4 py-5">
              {RADII.map((item) => (
                <HoverBorderGradient
                  key={item.value}
                  color="cyan"
                  borderRadius={item.value}
                  size="sm"
                >
                  {item.label}
                </HoverBorderGradient>
              ))}
              <HoverBorderGradient
                color="emerald"
                isLoading
                loadingText="Syncing..."
                size="sm"
              />
              <HoverBorderGradient disabled size="sm">
                Disabled
              </HoverBorderGradient>
            </CardContent>
          </Card>
        </div>
      </Stage>
    </div>
  ),
});
