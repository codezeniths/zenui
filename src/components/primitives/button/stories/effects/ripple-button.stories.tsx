import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import type { ColorRole } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import type {
  ButtonRadius,
  ButtonSize,
  ButtonVariant,
} from "../../button.variants";
import { RippleButton } from "../../effects/ripple-button";

const DURATION_OPTIONS = [
  { value: "350ms", label: "Fast (350ms)" },
  { value: "600ms", label: "Balanced (600ms)" },
  { value: "1000ms", label: "Slow (1000ms)" },
] as const;

const OPACITY_OPTIONS = [
  { value: "0.25", label: "Subtle" },
  { value: "0.45", label: "Balanced" },
  { value: "0.75", label: "Bright" },
] as const;

const SIZE_OPTIONS = [
  { value: "xs", label: "XS" },
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
  { value: "xl", label: "XL" },
] as const satisfies ReadonlyArray<{ value: ButtonSize; label: string }>;

const RADIUS_OPTIONS = [
  { value: "md", label: "MD" },
  { value: "xl", label: "XL" },
  { value: "full", label: "Pill" },
] as const satisfies ReadonlyArray<{ value: ButtonRadius; label: string }>;

const ROLE_BUTTON_VARIANTS: Partial<Record<ColorRole, ButtonVariant>> = {
  primary: "primary",
  secondary: "secondary",
  success: "success",
  warning: "warning",
  info: "info",
  destructive: "destructive",
};

function RippleButtonWorkbench() {
  const [role, setRole] = useState<ColorRole>("primary");
  const [duration, setDuration] = useState<"350ms" | "600ms" | "1000ms">(
    "600ms",
  );
  const [opacityChoice, setOpacityChoice] = useState<"0.25" | "0.45" | "0.75">(
    "0.45",
  );
  const [size, setSize] = useState<ButtonSize>("lg");
  const [radius, setRadius] = useState<ButtonRadius>("md");
  const [isLoading, setIsLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const buttonVariant: ButtonVariant = ROLE_BUTTON_VARIANTS[role] ?? "outline";
  const rippleColor =
    role in ROLE_BUTTON_VARIANTS
      ? `var(--${role}-foreground)`
      : `var(--${role})`;

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<ColorRole>
              label="Color role"
              value={role}
              onValueChange={setRole}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Duration"
              value={duration}
              options={DURATION_OPTIONS}
              onValueChange={setDuration}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Opacity"
              value={opacityChoice}
              options={OPACITY_OPTIONS}
              onValueChange={setOpacityChoice}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs<ButtonSize>
              label="Size"
              value={size}
              options={SIZE_OPTIONS}
              onValueChange={setSize}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<ButtonRadius>
              label="Radius"
              value={radius}
              options={RADIUS_OPTIONS}
              onValueChange={setRadius}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectField label="States">
              <BackgroundEffectToggle
                pressed={isLoading}
                onPressedChange={setIsLoading}
              >
                Loading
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
      <div className="flex flex-col items-center gap-4">
        <RippleButton
          variant={buttonVariant}
          rippleColor={rippleColor}
          rippleDuration={duration}
          rippleOpacity={Number(opacityChoice)}
          size={size}
          radius={radius}
          isLoading={isLoading}
          disabled={disabled}
        >
          Trigger webhook
        </RippleButton>
        <Typography as="span" variant="fineprint" color="muted">
          Click anywhere on the button to spawn a radial ripple wave
        </Typography>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Effects", "ripple-button"),
  component: RippleButton,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Ripple Button",
  render: () => <RippleButtonWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole("button", { name: "Trigger webhook" });
    await userEvent.click(btn);
    await waitFor(async () => {
      await expect(btn).toHaveAttribute("data-effect", "ripple");
    });
  },
});
