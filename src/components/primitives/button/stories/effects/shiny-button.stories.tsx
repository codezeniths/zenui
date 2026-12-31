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

import type { ButtonSize } from "../../button.variants";
import { ShinyButton } from "../../effects/shiny-button";

type RadiusClass = "rounded-md" | "rounded-xl" | "rounded-full";

const OPACITY_OPTIONS = [
  { value: "0.35", label: "Subtle" },
  { value: "0.6", label: "Balanced" },
  { value: "0.9", label: "Bright" },
] as const;

const DELAY_OPTIONS = [
  { value: "0.4", label: "Fast (0.4s)" },
  { value: "1.2", label: "Balanced (1.2s)" },
  { value: "2.8", label: "Slow (2.8s)" },
] as const;

const SIZE_OPTIONS = [
  { value: "xs", label: "XS" },
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
  { value: "xl", label: "XL" },
] as const satisfies ReadonlyArray<{ value: ButtonSize; label: string }>;

const RADIUS_OPTIONS = [
  { value: "rounded-md", label: "MD" },
  { value: "rounded-xl", label: "XL" },
  { value: "rounded-full", label: "Pill" },
] as const satisfies ReadonlyArray<{ value: RadiusClass; label: string }>;

function ShinyButtonWorkbench() {
  const [role, setRole] = useState<ColorRole>("primary");
  const [opacityChoice, setOpacityChoice] = useState<"0.35" | "0.6" | "0.9">(
    "0.6",
  );
  const [delayChoice, setDelayChoice] = useState<"0.4" | "1.2" | "2.8">("1.2");
  const [size, setSize] = useState<ButtonSize>("md");
  const [borderRadius, setBorderRadius] = useState<RadiusClass>("rounded-xl");
  const [isLoading, setIsLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const shineColor =
    role === "secondary" ? "var(--secondary-ink)" : `var(--${role})`;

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
              label="Sheen opacity"
              value={opacityChoice}
              options={OPACITY_OPTIONS}
              onValueChange={setOpacityChoice}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Repeat delay"
              value={delayChoice}
              options={DELAY_OPTIONS}
              onValueChange={setDelayChoice}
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
            <BackgroundEffectTabs<RadiusClass>
              label="Radius"
              value={borderRadius}
              options={RADIUS_OPTIONS}
              onValueChange={setBorderRadius}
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
      <ShinyButton
        key={`${role}-${delayChoice}-${opacityChoice}`}
        shineColor={shineColor}
        shineOpacity={Number(opacityChoice)}
        repeatDelay={Number(delayChoice)}
        size={size}
        borderRadius={borderRadius}
        isLoading={isLoading}
        disabled={disabled}
      >
        Rotate keys
      </ShinyButton>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Effects", "shiny-button"),
  component: ShinyButton,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Shiny Button",
  render: () => <ShinyButtonWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("button", { name: "Rotate keys" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Bright" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Bright" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
