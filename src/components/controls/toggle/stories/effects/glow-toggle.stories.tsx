import { expect, userEvent, waitFor, within } from "storybook/test";
import { Radio } from "lucide-react";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectRoleSelect,
  BackgroundEffectSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  GlowToggle,
  type GlowToggleColor,
  type GlowToggleIntensity,
} from "../../effects/glow-toggle";
import type { ToggleShape, ToggleSize, ToggleVariant } from "../../types";

const INTENSITY_OPTIONS = [
  { value: "subtle", label: "Subtle" },
  { value: "normal", label: "Normal" },
  { value: "strong", label: "Strong" },
] as const satisfies ReadonlyArray<{
  value: GlowToggleIntensity;
  label: string;
}>;

const VARIANT_OPTIONS = [
  { value: "outline", label: "Outline" },
  { value: "default", label: "Default" },
  { value: "ghost", label: "Ghost" },
  { value: "subtle", label: "Subtle" },
  { value: "solid", label: "Solid" },
  { value: "tint", label: "Tint" },
  { value: "glass", label: "Glass" },
  { value: "destructive", label: "Destructive" },
] as const satisfies ReadonlyArray<{ value: ToggleVariant; label: string }>;

const SIZE_OPTIONS = [
  { value: "sm", label: "SM" },
  { value: "default", label: "MD" },
  { value: "lg", label: "LG" },
  { value: "icon-sm", label: "Icon SM" },
  { value: "icon", label: "Icon MD" },
  { value: "icon-lg", label: "Icon LG" },
] as const satisfies ReadonlyArray<{ value: ToggleSize; label: string }>;

const SHAPE_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "pill", label: "Pill" },
  { value: "square", label: "Square" },
] as const satisfies ReadonlyArray<{ value: ToggleShape; label: string }>;

function GlowToggleWorkbench() {
  const [color, setColor] = useState<GlowToggleColor>("primary");
  const [glowIntensity, setGlowIntensity] =
    useState<GlowToggleIntensity>("normal");
  const [variant, setVariant] = useState<ToggleVariant>("outline");
  const [size, setSize] = useState<ToggleSize>("default");
  const [shape, setShape] = useState<ToggleShape>("default");
  const [pressed, setPressed] = useState(true);
  const [disabled, setDisabled] = useState(false);

  const isIconSize = size.startsWith("icon");

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<GlowToggleColor>
              label="Color role"
              value={color}
              onValueChange={setColor}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<GlowToggleIntensity>
              label="Intensity"
              value={glowIntensity}
              options={INTENSITY_OPTIONS}
              onValueChange={setGlowIntensity}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectSelect<ToggleVariant>
              label="Variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={setVariant}
              triggerClassName="w-36"
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs<ToggleSize>
              label="Size"
              value={size}
              options={SIZE_OPTIONS}
              onValueChange={setSize}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<ToggleShape>
              label="Shape"
              value={shape}
              options={SHAPE_OPTIONS}
              onValueChange={setShape}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectField label="States">
              <BackgroundEffectToggle
                pressed={pressed}
                onPressedChange={setPressed}
              >
                Pressed
              </BackgroundEffectToggle>
              <BackgroundEffectToggle
                pressed={disabled}
                onPressedChange={setDisabled}
              >
                Disabled
              </BackgroundEffectToggle>
            </BackgroundEffectField>
          </div>
        </div>
      }
    >
      <div className="flex flex-col items-center gap-6">
        <GlowToggle
          color={color}
          glowIntensity={glowIntensity}
          variant={variant}
          size={size}
          shape={shape}
          pressed={pressed}
          disabled={disabled}
          onPressedChange={setPressed}
          aria-label={isIconSize ? "Toggle live tail" : undefined}
        >
          <Radio aria-hidden="true" className="size-4" />
          {!isIconSize && (
            <Typography as="span" color="inherit">
              {pressed ? "Live tail on" : "Live tail off"}
            </Typography>
          )}
        </GlowToggle>

        <div className="flex items-center gap-2">
          <Badge variant="tint" color={color} size="xs">
            {pressed && !disabled ? "glow active" : "glow off"}
          </Badge>
          <Typography as="span" variant="fineprint" color="muted">
            Role tints the ambient glow halo; base surface tracks variant
          </Typography>
        </div>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("controls", "toggle", "Effects", "glow-toggle"),
  component: GlowToggle,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Glow Toggle",
  render: () => <GlowToggleWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("button", { name: "Live tail on" });
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(toggle).toHaveAttribute("data-glow-active", "true");

    await userEvent.click(toggle);
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Live tail off" }),
      ).toHaveAttribute("aria-pressed", "false");
    });

    await userEvent.click(canvas.getByRole("tab", { name: "Strong" }));
    await userEvent.click(
      canvas.getByRole("button", { name: "Live tail off" }),
    );
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Live tail on" }),
      ).toHaveAttribute("data-glow-active", "true");
    });
  },
});
