import { Bold, Sparkles } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  GLOW_TOGGLE_COLORS,
  GLOW_TOGGLE_INTENSITIES,
  GlowToggle,
  type GlowToggleColor,
} from "../../effects/glow-toggle";
import type { ToggleShape, ToggleSize, ToggleVariant } from "../../types";

const COLOR_LABELS: Readonly<Record<GlowToggleColor, string>> = {
  primary: "Primary",
  secondary: "Secondary",
  success: "Success",
  warning: "Warning",
  info: "Info",
  destructive: "Destructive",
  rose: "Rose",
  orange: "Orange",
  amber: "Amber",
  gold: "Gold",
  olive: "Olive",
  emerald: "Emerald",
  teal: "Teal",
  cyan: "Cyan",
  indigo: "Indigo",
  violet: "Violet",
  fuchsia: "Fuchsia",
};

const VARIANTS: readonly ToggleVariant[] = [
  "default",
  "ghost",
  "outline",
  "subtle",
  "solid",
  "tint",
  "glass",
  "destructive",
];

const TEXT_SIZES: readonly ToggleSize[] = ["sm", "default", "lg"];
const ICON_SIZES: readonly ToggleSize[] = ["icon-sm", "icon", "icon-lg"];
const SHAPES: readonly ToggleShape[] = ["default", "pill", "square"];

const meta = preview.meta({
  ...title("controls", "toggle", "Effects", "glow-toggle"),
  component: GlowToggle,
  tags: ["!autodocs"],
  args: {
    pressed: true,
    variant: "outline",
    size: "default",
    shape: "default",
    glowIntensity: "normal",
    disabled: false,
    children: "Starlight",
  },
  argTypes: {
    pressed: { control: "boolean" },
    color: { control: "select", options: [...GLOW_TOGGLE_COLORS] },
    variant: { control: "select", options: [...VARIANTS] },
    size: { control: "select", options: [...TEXT_SIZES, ...ICON_SIZES] },
    shape: { control: "inline-radio", options: [...SHAPES] },
    glowIntensity: {
      control: "inline-radio",
      options: [...GLOW_TOGGLE_INTENSITIES],
    },
    disabled: { control: "boolean" },
    glowColor: { control: "text" },
    children: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Glow Toggle",
  render: ({ children, ...args }) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="GlowToggle"
        title="Interactive Playground"
        description="Tune pressed state, ambient glow color role, intensity, surface variant, size, shape, and disabled state."
        specs={["data-effect='glow'", "17 colors", "3 intensities", "asChild"]}
        surface="ambient"
        align="center"
        height="medium"
      >
        <GlowToggle {...args}>
          <Sparkles aria-hidden="true" className="size-4" />
          <Typography as="span" color="inherit">
            {children}
          </Typography>
        </GlowToggle>
      </Stage>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Stage
          category="Stage 1"
          subtitle="Default ambient glow & intensity ladder"
          title="Default glowing toggle"
          description="Click to toggle the luminous halo on and off, compare subtle, normal, and strong glow intensities, or compose directly onto an anchor via asChild."
          specs={["off / on", "subtle / normal / strong", "asChild"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div
            data-flow="glow-toggle-default"
            className="border-line bg-section divide-line mx-auto flex w-full max-w-3xl flex-col divide-y rounded-xl border"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
              <div className="flex flex-col gap-0.5">
                <Typography
                  variant="label"
                  className="text-foreground font-medium"
                >
                  Interactive pair
                </Typography>
                <Typography variant="caption" color="muted">
                  Click either toggle to transition the ambient glow halo.
                </Typography>
              </div>
              <div className="flex items-center gap-3">
                <GlowToggle color="emerald">Off</GlowToggle>
                <GlowToggle color="emerald" defaultPressed>
                  On
                </GlowToggle>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
              <div className="flex flex-col gap-0.5">
                <Typography
                  variant="label"
                  className="text-foreground font-medium"
                >
                  Glow intensity
                </Typography>
                <Typography variant="caption" color="muted">
                  Control halo spread and contrast with glowIntensity.
                </Typography>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                {GLOW_TOGGLE_INTENSITIES.map((intensity) => (
                  <GlowToggle
                    key={intensity}
                    color="primary"
                    glowIntensity={intensity}
                    defaultPressed
                  >
                    {intensity}
                  </GlowToggle>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
              <div className="flex flex-col gap-0.5">
                <Typography
                  variant="label"
                  className="text-foreground font-medium"
                >
                  asChild composition
                </Typography>
                <Typography variant="caption" color="muted">
                  Delegates directly to a single anchor element with zero
                  wrapper nodes.
                </Typography>
              </div>
              <GlowToggle asChild color="indigo" defaultPressed>
                <a href="#glow-toggle-demo">Glow link</a>
              </GlowToggle>
            </div>
          </div>
        </Stage>

        <Stage
          category="Stage 2"
          subtitle="Full 17-role semantic & categorical palette"
          title="All 17 glow color roles"
          description="Each palette role drives a layered ambient glow halo using semantic CSS tokens across both light and dark modes."
          specs={["17 palette roles", "glowColor override"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={4}>
            {GLOW_TOGGLE_COLORS.map((color) => (
              <Card key={color} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <div className="flex items-center gap-2">
                    <GlowToggle color={color} defaultPressed size="sm">
                      <Sparkles aria-hidden="true" className="size-3.5" />
                      <Typography as="span" color="inherit">
                        {COLOR_LABELS[color]}
                      </Typography>
                    </GlowToggle>
                    <GlowToggle
                      color={color}
                      size="sm"
                      aria-label={`${COLOR_LABELS[color]} off`}
                    >
                      Off
                    </GlowToggle>
                  </div>
                  <Badge
                    variant="tint"
                    color={color}
                    size="xs"
                    className="font-mono"
                  >
                    {color}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </Stage>

        <Stage
          category="Stage 3"
          subtitle="Text, icon, variant & disabled combinations"
          title="Sizes, variants & disabled states"
          description="Verify ambient glow framing across every Toggle size, surface variant, and disabled suppression state."
          specs={["6 sizes", "8 variants", "disabled"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
            <Card variant="section">
              <CardContent className="flex flex-wrap items-end justify-center gap-8 py-6">
                {TEXT_SIZES.map((size) => (
                  <div key={size} className="flex flex-col items-center gap-2">
                    <GlowToggle size={size} color="violet" defaultPressed>
                      Active
                    </GlowToggle>
                    <Typography variant="fineprint" family="mono" color="muted">
                      {size}
                    </Typography>
                  </div>
                ))}
                {ICON_SIZES.map((size) => (
                  <div key={size} className="flex flex-col items-center gap-2">
                    <GlowToggle
                      size={size}
                      color="cyan"
                      defaultPressed
                      aria-label={`Bold ${size}`}
                    >
                      <Bold aria-hidden="true" />
                    </GlowToggle>
                    <Typography variant="fineprint" family="mono" color="muted">
                      {size}
                    </Typography>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Matrix columns={4}>
              {VARIANTS.map((variant) => (
                <Card key={variant} variant="default" className="h-full">
                  <CardContent className="flex flex-col items-center gap-3 py-6">
                    <GlowToggle
                      variant={variant}
                      color={
                        variant === "destructive" ? "destructive" : "primary"
                      }
                      defaultPressed
                    >
                      {variant}
                    </GlowToggle>
                    <Typography variant="fineprint" family="mono" color="muted">
                      variant=&quot;{variant}&quot;
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Matrix>

            <Card variant="default">
              <CardContent className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                <div className="flex items-center gap-2">
                  <Typography
                    variant="label"
                    className="text-foreground font-medium"
                  >
                    Disabled suppression
                  </Typography>
                  <Badge variant="tint" color="neutral" size="xs">
                    Locked
                  </Badge>
                </div>
                <div className="flex items-center gap-3">
                  <GlowToggle color="rose" disabled>
                    Off
                  </GlowToggle>
                  <GlowToggle color="rose" disabled defaultPressed>
                    On
                  </GlowToggle>
                </div>
              </CardContent>
            </Card>
          </div>
        </Stage>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const flowRoot = canvasElement.querySelector<HTMLElement>(
      '[data-flow="glow-toggle-default"]',
    );
    await expect(flowRoot).toBeTruthy();
    if (!flowRoot) return;

    const canvas = within(flowRoot);
    const offToggle = canvas.getByRole("button", { name: "Off" });
    await expect(offToggle).toHaveAttribute("aria-pressed", "false");
    await expect(offToggle).not.toHaveAttribute("data-glow-active");

    await userEvent.click(offToggle);
    await waitFor(async () => {
      await expect(offToggle).toHaveAttribute("aria-pressed", "true");
      await expect(offToggle).toHaveAttribute("data-glow-active", "true");
    });

    await userEvent.click(offToggle);
    await waitFor(async () => {
      await expect(offToggle).toHaveAttribute("aria-pressed", "false");
      await expect(offToggle).not.toHaveAttribute("data-glow-active");
    });
  },
});
