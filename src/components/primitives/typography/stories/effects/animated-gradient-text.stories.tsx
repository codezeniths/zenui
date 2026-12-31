import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import type { ColorRole } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import {
  ANIMATED_GRADIENT_TEXT_NAV_PRESETS,
  AnimatedGradientText,
  type AnimatedGradientTextPreset,
} from "../../effects/animated-gradient-text";
import type { TypographyFamily } from "../../typography.variants";

type NavPresetChoice =
  "role" | (typeof ANIMATED_GRADIENT_TEXT_NAV_PRESETS)[number];
type VariantChoice = "display" | "h1" | "h3" | "lead" | "paragraph";

const NAV_OPTIONS = [
  { value: "role", label: "Single color role" },
  ...ANIMATED_GRADIENT_TEXT_NAV_PRESETS.map((preset) => ({
    value: preset,
    label: preset.charAt(0).toUpperCase() + preset.slice(1),
  })),
] as const satisfies ReadonlyArray<{ value: NavPresetChoice; label: string }>;

const SPEED_OPTIONS = [
  { value: "0.5", label: "Slow (0.5×)" },
  { value: "1", label: "Balanced (1×)" },
  { value: "2.5", label: "Fast (2.5×)" },
] as const;

const VARIANT_OPTIONS = [
  { value: "display", label: "Display" },
  { value: "h1", label: "H1" },
  { value: "h3", label: "H3" },
  { value: "lead", label: "Lead" },
  { value: "paragraph", label: "Body" },
] as const satisfies ReadonlyArray<{ value: VariantChoice; label: string }>;

const FAMILY_OPTIONS = [
  { value: "sans", label: "Sans" },
  { value: "serif", label: "Serif" },
  { value: "mono", label: "Mono" },
] as const satisfies ReadonlyArray<{ value: TypographyFamily; label: string }>;

function AnimatedGradientTextWorkbench() {
  const [role, setRole] = useState<ColorRole>("primary");
  const [navPreset, setNavPreset] = useState<NavPresetChoice>("twilight");
  const [speedChoice, setSpeedChoice] = useState<"0.5" | "1" | "2.5">("1");
  const [variant, setVariant] = useState<VariantChoice>("display");
  const [family, setFamily] = useState<TypographyFamily>("sans");

  const preset: AnimatedGradientTextPreset =
    navPreset === "role" ? role : navPreset;

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectSelect<NavPresetChoice>
              label="Palette"
              value={navPreset}
              options={NAV_OPTIONS}
              onValueChange={setNavPreset}
              triggerClassName="w-44"
            />
            {navPreset === "role" && (
              <>
                <BackgroundEffectDivider />
                <BackgroundEffectRoleSelect<ColorRole>
                  label="Color role"
                  value={role}
                  onValueChange={setRole}
                />
              </>
            )}
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Speed"
              value={speedChoice}
              options={SPEED_OPTIONS}
              onValueChange={setSpeedChoice}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs<VariantChoice>
              label="Scale"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={setVariant}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<TypographyFamily>
              label="Font"
              value={family}
              options={FAMILY_OPTIONS}
              onValueChange={setFamily}
            />
          </div>
        </div>
      }
    >
      <div className="max-w-3xl text-center">
        <AnimatedGradientText
          key={speedChoice}
          preset={preset}
          speed={Number(speedChoice)}
          variant={variant}
          family={family}
          weight="bold"
        >
          Zero-downtime infrastructure
        </AnimatedGradientText>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "typography", "Effects", "animated-gradient-text"),
  component: AnimatedGradientText,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Animated Gradient Text",
  render: () => <AnimatedGradientTextWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByText("Zero-downtime infrastructure"),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Serif" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Serif" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
