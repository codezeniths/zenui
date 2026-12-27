import { ArrowRight, Sparkles } from "lucide-react";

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

import { ShinyButton } from "../../effects/shiny-button";

const COLOR_ROLES = [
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
] as const;

type ColorRole = (typeof COLOR_ROLES)[number];

const ROLE_TOKEN: Record<ColorRole, string> = {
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

const ROLE_INK_CLASS: Record<ColorRole, string> = {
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

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const OPACITIES = [0.25, 0.6, 1] as const;
const DELAYS = [0.4, 1.2, 2.5] as const;
const RADII = [
  { label: "rounded-full", value: "rounded-full" },
  { label: "rounded-xl", value: "rounded-xl" },
  { label: "rounded-xs", value: "rounded-xs" },
] as const;

function makeSurfaceGradient(role: ColorRole): string {
  const token = ROLE_TOKEN[role];
  return `linear-gradient(135deg, color-mix(in oklab, ${token} 24%, var(--card)) 0%, color-mix(in oklab, ${token} 8%, var(--card)) 100%)`;
}

const meta = preview.meta({
  ...title("primitives", "button", "Effects", "shiny-button"),
  component: ShinyButton,
  tags: ["autodocs"],
  args: {
    children: "Release notes",
    shineColor: "var(--primary)",
    shineOpacity: 0.6,
    repeatDelay: 1.2,
    background: "var(--card)",
    textColor: "var(--foreground-emphasis)",
    size: "md",
    borderRadius: "rounded-xl",
    isLoading: false,
    loadingText: "",
    disabled: false,
  },
  argTypes: {
    children: { control: "text" },
    shineColor: { control: "text" },
    shineOpacity: {
      control: { type: "range", min: 0, max: 1, step: 0.05 },
    },
    repeatDelay: {
      control: { type: "range", min: 0, max: 4, step: 0.1 },
    },
    background: { control: "text" },
    textColor: { control: "text" },
    size: {
      control: "select",
      options: SIZES,
    },
    borderRadius: {
      control: "select",
      options: RADII.map((r) => r.value),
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
      subtitle="ShinyButton"
      title="Interactive Playground"
      description="Tune the spring-driven --x specular sheen color, opacity, repeat delay, background fill, text color, radius, and loading state."
      specs={["motion.create(Button)", "spring --x", "text + border sheen"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <ShinyButton
        {...args}
        loadingText={args.loadingText || undefined}
        rightIcon={<ArrowRight aria-hidden="true" className="size-4" />}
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
        subtitle="Synchronized spring sheen"
        title="Spring --x Text & Border Sheen"
        description="A single spring-animated --x custom property drives both the masked text sweep and the travelling border highlight with Button as the root element."
        specs={["--x: 100% -> -100%", "whileTap scale", "reduced motion"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <ShinyButton>Explore release</ShinyButton>
          <ShinyButton
            borderRadius="rounded-full"
            rightIcon={<ArrowRight aria-hidden="true" className="size-4" />}
          >
            Open changelog
          </ShinyButton>
        </div>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 shine colors"
        title="All 17 Specular Sheen Colors"
        description="Every semantic and categorical color token drives the border sheen and text mask cleanly across light and dark modes."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>17 Sheen Tokens</CardTitle>
            <CardDescription>
              Clean neutral card interior paired with each token&apos;s specular
              perimeter sweep.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
            {COLOR_ROLES.map((role) => (
              <div key={role} className="flex flex-col items-center gap-2">
                <ShinyButton shineColor={ROLE_TOKEN[role]} size="sm">
                  {role}
                </ShinyButton>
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
        category="Motion"
        subtitle="Opacity & cadence"
        title="Sheen Opacity & Repeat Delay"
        description="Dial down opacity for subtle glass highlights or tighten repeatDelay for higher-urgency callouts."
        specs={["shineOpacity 0–1", "repeatDelay"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardContent className="py-6">
            <Matrix columns={2}>
              <Section
                title="Peak Opacity"
                description="Border sheen intensity from whisper-light to vivid."
              >
                <div className="flex flex-wrap items-center gap-3">
                  {OPACITIES.map((opacity) => (
                    <ShinyButton
                      key={opacity}
                      shineColor="var(--violet)"
                      shineOpacity={opacity}
                      size="sm"
                    >
                      {`${Math.round(opacity * 100)}%`}
                    </ShinyButton>
                  ))}
                </div>
              </Section>

              <Section
                title="Repeat Delay"
                description="Pause duration between spring sweep cycles."
              >
                <div className="flex flex-wrap items-center gap-3">
                  {DELAYS.map((delay) => (
                    <ShinyButton
                      key={delay}
                      shineColor="var(--emerald)"
                      repeatDelay={delay}
                      size="sm"
                    >
                      {`${delay}s`}
                    </ShinyButton>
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
        title="Gradient Interiors + Matching Border Sheen"
        description="Combine tinted gradient backgrounds with matching shineColor tokens for high-emphasis hero actions."
        specs={["17 roles", "color-mix surface", "matching sheen"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>Tinted Gradient Surfaces</CardTitle>
            <CardDescription>
              Background accepts any token or CSS gradient string while keeping
              foreground ink role-matched.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
            {COLOR_ROLES.map((role) => (
              <div key={role} className="flex flex-col items-center gap-2">
                <ShinyButton
                  shineColor={ROLE_TOKEN[role]}
                  shineOpacity={0.85}
                  background={makeSurfaceGradient(role)}
                  className={ROLE_INK_CLASS[role]}
                  size="sm"
                  leftIcon={
                    <Sparkles aria-hidden="true" className="size-3.5" />
                  }
                >
                  {role}
                </ShinyButton>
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
        category="States & Sizes"
        subtitle="Scale, radii & lifecycle"
        title="Sizes, Radii, Icons, Loading & Disabled"
        description="Full support for xs–xl size tiers, optical radius classes, leading/trailing icons, loading spinners, and disabled states."
        specs={["xs–xl", "rounded-full / xl / xs", "isLoading", "disabled"]}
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
                  <ShinyButton size={size}>Action</ShinyButton>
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
                <ShinyButton
                  key={item.value}
                  borderRadius={item.value}
                  shineColor="var(--cyan)"
                  size="sm"
                >
                  {item.label}
                </ShinyButton>
              ))}
              <ShinyButton
                leftIcon={<Sparkles aria-hidden="true" className="size-4" />}
                rightIcon={<ArrowRight aria-hidden="true" className="size-4" />}
                shineColor="var(--amber)"
                size="sm"
              >
                With icons
              </ShinyButton>
              <ShinyButton
                shineColor="var(--emerald)"
                isLoading
                loadingText="Building..."
                size="sm"
              />
              <ShinyButton disabled size="sm">
                Disabled
              </ShinyButton>
            </CardContent>
          </Card>
        </div>
      </Stage>
    </div>
  ),
});
