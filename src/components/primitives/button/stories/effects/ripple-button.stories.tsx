import { MousePointerClick } from "lucide-react";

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

import { RippleButton } from "../../effects/ripple-button";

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

const SEMANTIC_VARIANTS = [
  "primary",
  "secondary",
  "outline",
  "subtle",
  "ghost",
  "success",
  "warning",
  "info",
  "destructive",
] as const;

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const DURATIONS = ["300ms", "600ms", "1200ms"] as const;
const OPACITIES = [0.2, 0.45, 0.75] as const;

const meta = preview.meta({
  ...title("primitives", "button", "Effects", "ripple-button"),
  component: RippleButton,
  tags: ["autodocs"],
  args: {
    children: "Click anywhere",
    variant: "primary",
    rippleDuration: "600ms",
    rippleOpacity: 0.45,
    size: "md",
    isLoading: false,
    disabled: false,
  },
  argTypes: {
    children: { control: "text" },
    variant: {
      control: "select",
      options: SEMANTIC_VARIANTS,
    },
    rippleColor: { control: "text" },
    rippleDuration: { control: "text" },
    rippleOpacity: {
      control: { type: "range", min: 0.05, max: 1, step: 0.05 },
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
      subtitle="RippleButton"
      title="Interactive Playground"
      description="Click anywhere on the button surface to emit a radial wave originating from the pointer coordinates with automatic timeout cleanup on unmount."
      specs={["click-origin", "--zen-button-duration", "timer cleanup"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <RippleButton
        {...args}
        leftIcon={<MousePointerClick aria-hidden="true" className="size-4" />}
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
        subtitle="Tactile click origin"
        title="Default Click-Origin Ripple"
        description="Click near the left, center, or right edge to see the wave expand radially from your exact pointer coordinates."
        specs={["600ms default", "0.45 opacity", "reduced motion safe"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <RippleButton
            leftIcon={
              <MousePointerClick aria-hidden="true" className="size-4" />
            }
          >
            Tap left, center, or right
          </RippleButton>
          <RippleButton variant="outline">Outline ripple</RippleButton>
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="All semantic variants"
        title="Semantic Button Variants"
        description="Default ripple color automatically adapts via color-mix from each variant's paired foreground or primary token."
        specs={["solid", "outline", "subtle", "ghost"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
            {SEMANTIC_VARIANTS.map((variant) => (
              <RippleButton key={variant} variant={variant} size="sm">
                {variant}
              </RippleButton>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 custom ripple colors"
        title="All 17 Custom Ripple Color Roles"
        description="Click any outline or ghost button to trigger a custom role-tinted ripple wave."
        specs={["17 roles", "rippleColor prop"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>Custom Ripple Colors on Outline & Ghost</CardTitle>
            <CardDescription>
              Even-indexed buttons use outline; odd-indexed use ghost so both
              resting surfaces can be sampled quickly.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
            {COLOR_ROLES.map((role, index) => (
              <div key={role} className="flex flex-col items-center gap-2">
                <RippleButton
                  variant={index % 2 === 0 ? "outline" : "ghost"}
                  rippleColor={ROLE_TOKEN[role]}
                  size="sm"
                >
                  {role}
                </RippleButton>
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
        subtitle="Duration & opacity feel"
        title="Ripple Duration & Opacity Comparison"
        description="Inline --zen-button-duration and --zen-button-ripple-opacity now propagate cleanly without CSS class overrides."
        specs={["300ms–1200ms", "0.2–0.75 opacity"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardContent className="py-6">
            <Matrix columns={2}>
              <Section
                title="Duration"
                description="Fast tactile tap vs. lingering liquid wave."
              >
                <div className="flex flex-wrap items-center gap-3">
                  {DURATIONS.map((duration) => (
                    <RippleButton
                      key={duration}
                      variant="info"
                      rippleDuration={duration}
                      size="sm"
                    >
                      {duration}
                    </RippleButton>
                  ))}
                </div>
              </Section>

              <Section
                title="Peak Opacity"
                description="Subtle surface hint vs. pronounced splash."
              >
                <div className="flex flex-wrap items-center gap-3">
                  {OPACITIES.map((opacity) => (
                    <RippleButton
                      key={opacity}
                      variant="outline"
                      rippleColor="var(--primary)"
                      rippleOpacity={opacity}
                      size="sm"
                    >
                      {`${Math.round(opacity * 100)}%`}
                    </RippleButton>
                  ))}
                </div>
              </Section>
            </Matrix>
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="States & Sizes"
        subtitle="Scale & lifecycle"
        title="Sizes, Loading & Disabled"
        description="Scales proportionally from xs to xl and ignores clicks while loading or disabled."
        specs={["xs–xl", "isLoading", "disabled"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
            {SIZES.map((size) => (
              <RippleButton key={size} size={size}>
                {size.toUpperCase()}
              </RippleButton>
            ))}
            <RippleButton isLoading loadingText="Running..." size="sm" />
            <RippleButton disabled size="sm">
              Disabled
            </RippleButton>
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
});
