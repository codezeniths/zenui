import { ArrowRight, Sparkles, Zap } from "lucide-react";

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
  type ButtonEffectColor,
  SHIMMER_BUTTON_COLORS,
  ShimmerButton,
} from "../../effects/shimmer-button";

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const SPEEDS = ["1.5s", "3s", "5s"] as const;
const SPREADS = ["45deg", "90deg", "150deg"] as const;
const RADII = [
  { label: "9999px", value: "9999px" },
  { label: "12px", value: "12px" },
  { label: "6px", value: "6px" },
] as const;

const ROLE_TOKEN: Record<ButtonEffectColor, string> = {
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

const ROLE_INK_CLASS: Record<ButtonEffectColor, string> = {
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

function makeSurfaceGradient(role: ButtonEffectColor): string {
  const token = ROLE_TOKEN[role];
  return `linear-gradient(135deg, color-mix(in oklab, ${token} 26%, var(--card)) 0%, color-mix(in oklab, ${token} 10%, var(--card)) 100%)`;
}

const meta = preview.meta({
  ...title("primitives", "button", "Effects", "shimmer-button"),
  component: ShimmerButton,
  tags: ["autodocs"],
  args: {
    children: "Deploy now",
    direction: "forward",
    shimmerDuration: "3s",
    shimmerSize: "0.05em",
    spread: "90deg",
    borderRadius: "9999px",
    background: "var(--card)",
    textColor: "var(--foreground-emphasis)",
    size: "md",
    isLoading: false,
    loadingText: "",
    disabled: false,
  },
  argTypes: {
    children: { control: "text" },
    shimmerColor: { control: "text" },
    tone: {
      control: "select",
      options: [undefined, ...SHIMMER_BUTTON_COLORS],
    },
    direction: {
      control: "inline-radio",
      options: ["forward", "reverse"],
    },
    shimmerDuration: { control: "text" },
    shimmerSize: { control: "text" },
    spread: { control: "text" },
    borderRadius: { control: "text" },
    background: { control: "text" },
    highlightColor: { control: "text" },
    textColor: { control: "text" },
    size: {
      control: "select",
      options: SIZES,
    },
    isLoading: { control: "boolean" },
    loadingText: { control: "text" },
    disabled: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="ShimmerButton"
      title="Interactive Playground"
      description="Tune the orbiting conic beam color, tone, direction, speed, cut width, angular spread, surface fill, radius, and loading state."
      specs={["conic-gradient", "direction", "17 tones"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <ShimmerButton
        {...args}
        loadingText={args.loadingText || undefined}
        leftIcon={<Zap aria-hidden="true" className="size-4" />}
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
        subtitle="Default appearance"
        title="Primary Shimmer Border"
        description="Clean card interior framed by a travelling primary conic beam and soft inset bottom highlight."
        specs={["var(--primary)", "3s cycle", "90deg spread"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <ShimmerButton
            leftIcon={<Zap aria-hidden="true" className="size-4" />}
          >
            Deploy production
          </ShimmerButton>
          <ShimmerButton
            rightIcon={<ArrowRight aria-hidden="true" className="size-4" />}
          >
            Get started
          </ShimmerButton>
        </div>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="Colored Shimmer Borders on Clean Interior"
        description="Every semantic and categorical role tints the orbiting conic light beam and inset highlight while keeping the card surface crisp."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>All 17 Tones</CardTitle>
            <CardDescription>
              Pass tone=&quot;&lt;role&gt;&quot; for automatic token pairing, or
              override with explicit shimmerColor and highlightColor props.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
            {SHIMMER_BUTTON_COLORS.map((tone) => (
              <div key={tone} className="flex flex-col items-center gap-2">
                <ShimmerButton tone={tone} size="sm">
                  {tone}
                </ShimmerButton>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {tone}
                </Typography>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Motion"
        subtitle="Direction, speed & spread"
        title="Forward vs. Reverse Orbit & Beam Tuning"
        description="Reverse the beam orbit with direction='reverse', adjust cycle cadence via shimmerDuration, and widen or tighten the conic beam with spread."
        specs={["direction='reverse'", "1.5s–5s", "45deg–150deg"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto grid w-full max-w-5xl gap-5">
          <Card>
            <CardContent className="py-6">
              <Matrix columns={3}>
                <Section
                  title="Direction"
                  description="Compare forward and reverse beam orbits."
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <ShimmerButton tone="indigo" direction="forward" size="sm">
                      Forward
                    </ShimmerButton>
                    <ShimmerButton tone="indigo" direction="reverse" size="sm">
                      Reverse
                    </ShimmerButton>
                  </div>
                </Section>

                <Section
                  title="Cycle Speed"
                  description="1.5s brisk, 3s balanced, 5s ambient."
                >
                  <div className="flex flex-wrap items-center gap-3">
                    {SPEEDS.map((speed) => (
                      <ShimmerButton
                        key={speed}
                        tone="emerald"
                        shimmerDuration={speed}
                        size="sm"
                      >
                        {speed}
                      </ShimmerButton>
                    ))}
                  </div>
                </Section>

                <Section
                  title="Beam Spread"
                  description="Angular width of the conic light beam."
                >
                  <div className="flex flex-wrap items-center gap-3">
                    {SPREADS.map((spread) => (
                      <ShimmerButton
                        key={spread}
                        tone="violet"
                        spread={spread}
                        size="sm"
                      >
                        {spread}
                      </ShimmerButton>
                    ))}
                  </div>
                </Section>
              </Matrix>
            </CardContent>
          </Card>
        </div>
      </Stage>

      <Stage
        category="Surfaces"
        subtitle="Gradient interiors"
        title="17 Roles with Color-Matched Gradient Surface"
        description="Pair each tone's conic border with a subtle role-tinted gradient interior surface and matching semantic ink."
        specs={["17 roles", "surface gradient", "matching ink"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>Gradient Surface + Matching Shimmer Border</CardTitle>
            <CardDescription>
              Blends each role token with var(--card) using color-mix in oklab
              so every surface stays crisp across light and dark modes.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
            {SHIMMER_BUTTON_COLORS.map((tone) => (
              <div key={tone} className="flex flex-col items-center gap-2">
                <ShimmerButton
                  tone={tone}
                  background={makeSurfaceGradient(tone)}
                  className={ROLE_INK_CLASS[tone]}
                  size="sm"
                  leftIcon={
                    <Sparkles aria-hidden="true" className="size-3.5" />
                  }
                >
                  {tone}
                </ShimmerButton>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {tone}
                </Typography>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="States & Sizes"
        subtitle="Scale, radii & lifecycle"
        title="Sizes, Radii, Icons, Loading & Disabled"
        description="Scales proportionally from xs to xl, supports custom borderRadius values, keeps the orbiting beam alive during isLoading, and dims cleanly when disabled."
        specs={["xs–xl", "9999px / 12px / 6px", "isLoading", "disabled"]}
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
                  <ShimmerButton tone="primary" size={size}>
                    Action
                  </ShimmerButton>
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
                <ShimmerButton
                  key={item.value}
                  tone="cyan"
                  borderRadius={item.value}
                  size="sm"
                >
                  {item.label}
                </ShimmerButton>
              ))}
              <ShimmerButton
                tone="amber"
                leftIcon={<Zap aria-hidden="true" className="size-4" />}
                rightIcon={<ArrowRight aria-hidden="true" className="size-4" />}
                size="sm"
              >
                With icons
              </ShimmerButton>
              <ShimmerButton
                tone="emerald"
                isLoading
                loadingText="Deploying..."
                size="sm"
              />
              <ShimmerButton tone="primary" disabled size="sm">
                Disabled
              </ShimmerButton>
            </CardContent>
          </Card>
        </div>
      </Stage>
    </div>
  ),
});
