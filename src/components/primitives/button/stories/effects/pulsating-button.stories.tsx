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

import type {
  ButtonRadius,
  ButtonSize,
  ButtonVariant,
} from "../../button.variants";
import { PulsatingButton } from "../../effects/pulsating-button";

type PulseVariant = "pulse" | "ripple";

const PULSE_VARIANT_OPTIONS = [
  { value: "pulse", label: "Pulse" },
  { value: "ripple", label: "Ripple" },
] as const satisfies ReadonlyArray<{ value: PulseVariant; label: string }>;

const DURATION_OPTIONS = [
  { value: "0.8s", label: "Fast (0.8s)" },
  { value: "1.5s", label: "Balanced (1.5s)" },
  { value: "2.6s", label: "Slow (2.6s)" },
] as const;

const DISTANCE_OPTIONS = [
  { value: "6px", label: "6px" },
  { value: "10px", label: "10px" },
  { value: "16px", label: "16px" },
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

function PulsatingButtonWorkbench() {
  const [role, setRole] = useState<ColorRole>("primary");
  const [pulseVariant, setPulseVariant] = useState<PulseVariant>("pulse");
  const [pulseDuration, setPulseDuration] = useState<"0.8s" | "1.5s" | "2.6s">(
    "1.5s",
  );
  const [pulseDistance, setPulseDistance] = useState<"6px" | "10px" | "16px">(
    "10px",
  );
  const [size, setSize] = useState<ButtonSize>("md");
  const [radius, setRadius] = useState<ButtonRadius>("md");
  const [isLoading, setIsLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const pulseColor =
    role === "secondary" ? "var(--secondary-ink)" : `var(--${role})`;
  const buttonVariant: ButtonVariant = ROLE_BUTTON_VARIANTS[role] ?? "outline";

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-12 sm:p-20"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<ColorRole>
              label="Color role"
              value={role}
              onValueChange={setRole}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<PulseVariant>
              label="Mode"
              value={pulseVariant}
              options={PULSE_VARIANT_OPTIONS}
              onValueChange={setPulseVariant}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Duration"
              value={pulseDuration}
              options={DURATION_OPTIONS}
              onValueChange={setPulseDuration}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Distance"
              value={pulseDistance}
              options={DISTANCE_OPTIONS}
              onValueChange={setPulseDistance}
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
      <PulsatingButton
        key={pulseDuration}
        variant={buttonVariant}
        pulseColor={pulseColor}
        pulseVariant={pulseVariant}
        pulseDuration={pulseDuration}
        pulseDistance={pulseDistance}
        size={size}
        radius={radius}
        isLoading={isLoading}
        disabled={disabled}
      >
        Run failover
      </PulsatingButton>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Effects", "pulsating-button"),
  component: PulsatingButton,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Pulsating Button",
  render: () => <PulsatingButtonWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("button", { name: "Run failover" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Ripple" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Ripple" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
