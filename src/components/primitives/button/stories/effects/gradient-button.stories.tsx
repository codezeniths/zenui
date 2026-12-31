import { ArrowUpRight, Sparkles } from "lucide-react";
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
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  GradientButton,
  type GradientButtonPalette,
} from "../../effects/gradient-button";
import type { ButtonSize } from "../../button.variants";

type RadiusClass = "rounded-md" | "rounded-xl" | "rounded-full";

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

function GradientButtonWorkbench() {
  const [palette, setPalette] = useState<GradientButtonPalette>("primary");
  const [size, setSize] = useState<ButtonSize>("md");
  const [borderRadius, setBorderRadius] = useState<RadiusClass>("rounded-full");
  const [showIcon, setShowIcon] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<GradientButtonPalette>
              label="Color role"
              value={palette}
              onValueChange={setPalette}
            />
            <BackgroundEffectDivider />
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
            <BackgroundEffectField label="Options">
              <BackgroundEffectToggle
                pressed={showIcon}
                onPressedChange={setShowIcon}
              >
                Icon
              </BackgroundEffectToggle>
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
        <GradientButton
          palette={palette}
          size={size}
          borderRadius={borderRadius}
          isLoading={isLoading}
          disabled={disabled}
          icon={
            showIcon ? (
              <Sparkles aria-hidden="true" className="size-4" />
            ) : undefined
          }
          rightIcon={
            showIcon ? (
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            ) : undefined
          }
        >
          Deploy cluster
        </GradientButton>
        <Typography as="span" variant="fineprint" color="muted">
          Hover to brighten the layered wash and rim accent
        </Typography>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Effects", "gradient-button"),
  component: GradientButton,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Gradient Button",
  render: () => <GradientButtonWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("button", { name: "Deploy cluster" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "LG" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "LG" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
