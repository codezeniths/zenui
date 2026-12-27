import { ArrowRight, Sparkles } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import preview from "#.storybook/preview";
import { Stage } from "#storybook/kit";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  GRADIENT_BUTTON_PALETTES,
  GradientButton,
} from "../../effects/gradient-button";

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const RADII = [
  { label: "rounded-full", value: "rounded-full" },
  { label: "rounded-xl", value: "rounded-xl" },
  { label: "rounded-md", value: "rounded-md" },
] as const;

const meta = preview.meta({
  ...title("primitives", "button", "Effects", "gradient-button"),
  component: GradientButton,
  tags: ["autodocs"],
  args: {
    children: "Get started",
    palette: "primary",
    borderRadius: "rounded-full",
    size: "md",
    isLoading: false,
    disabled: false,
  },
  argTypes: {
    children: { control: "text" },
    palette: {
      control: "select",
      options: GRADIENT_BUTTON_PALETTES,
    },
    gradientFrom: { control: "text" },
    gradientTo: { control: "text" },
    glowColor: { control: "text" },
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
      subtitle="GradientButton"
      title="Interactive Playground"
      description="Multi-layered concentric gradient frame, ambient surface wash, and inset glow across all 17 palettes or custom stop overrides."
      specs={["17 palettes", "concentric p-px", "inset glow"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <GradientButton
        {...args}
        leftIcon={<Sparkles aria-hidden="true" className="size-4" />}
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
        subtitle="Concentric layers"
        title="Hero Primary Gradient Frame"
        description="Combines a 1px vertical gradient border, bg-inset interior, soft ambient wash, diagonal accent highlight, and inset glow."
        specs={["primary palette", "ambient wash", "diagonal accent"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <GradientButton
            palette="primary"
            size="lg"
            leftIcon={<Sparkles aria-hidden="true" className="size-4" />}
          >
            Start building
          </GradientButton>
          <GradientButton
            palette="secondary"
            size="lg"
            rightIcon={<ArrowRight aria-hidden="true" className="size-4" />}
          >
            Learn more
          </GradientButton>
        </div>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 palette roles"
        title="All 17 Gradient Button Palettes"
        description="Every semantic and categorical token renders a matched border gradient, wash, accent, glow, and accessible ink."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>Full 17-Palette Matrix</CardTitle>
            <CardDescription>
              Adapts automatically across all themes in light and dark modes.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
            {GRADIENT_BUTTON_PALETTES.map((palette) => (
              <div key={palette} className="flex flex-col items-center gap-2">
                <GradientButton palette={palette} size="sm">
                  {palette}
                </GradientButton>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {palette}
                </Typography>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Customization"
        subtitle="Dual-stop & glow overrides"
        title="Custom Dual-Stop Gradients & Glow Overrides"
        description="Supply gradientFrom, gradientTo, and glowColor to compose cross-palette token frames."
        specs={["gradientFrom", "gradientTo", "glowColor"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <GradientButton
            palette="indigo"
            gradientFrom="var(--cyan)"
            gradientTo="var(--violet)"
            glowColor="color-mix(in oklab, var(--cyan) 30%, transparent)"
          >
            Cyan to Violet
          </GradientButton>
          <GradientButton
            palette="rose"
            gradientFrom="var(--amber)"
            gradientTo="var(--rose)"
            glowColor="color-mix(in oklab, var(--amber) 32%, transparent)"
          >
            Amber to Rose
          </GradientButton>
          <GradientButton
            palette="emerald"
            gradientFrom="var(--emerald)"
            gradientTo="var(--cyan)"
            glowColor="color-mix(in oklab, var(--emerald) 30%, transparent)"
          >
            Emerald to Cyan
          </GradientButton>
        </div>
      </Stage>

      <Stage
        category="States & Sizes"
        subtitle="Scale, radii & lifecycle"
        title="Sizes, Radii, Icons, Loading & Disabled"
        description="Scales proportionally across xs–xl with rounded-full, rounded-xl, or rounded-md frames plus icons, loading, and disabled states."
        specs={["xs–xl", "radii", "isLoading", "disabled"]}
        surface="flat"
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
                  <GradientButton palette="violet" size={size}>
                    Action
                  </GradientButton>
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
              <CardTitle>Radii, Icons & Lifecycle States</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-center gap-4 py-5">
              {RADII.map((item) => (
                <GradientButton
                  key={item.value}
                  palette="teal"
                  borderRadius={item.value}
                  size="sm"
                >
                  {item.label}
                </GradientButton>
              ))}
              <GradientButton
                palette="amber"
                leftIcon={<Sparkles aria-hidden="true" className="size-4" />}
                rightIcon={<ArrowRight aria-hidden="true" className="size-4" />}
                size="sm"
              >
                With icons
              </GradientButton>
              <GradientButton
                palette="emerald"
                isLoading
                loadingText="Saving..."
                size="sm"
              />
              <GradientButton palette="primary" disabled size="sm">
                Disabled
              </GradientButton>
            </CardContent>
          </Card>
        </div>
      </Stage>
    </div>
  ),
});
