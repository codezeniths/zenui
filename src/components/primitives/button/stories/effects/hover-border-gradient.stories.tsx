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
  type HoverBorderColor,
  HoverBorderGradient,
} from "../../effects/hover-border-gradient";
import type { ButtonSize } from "../../button.variants";

type RadiusClass = "rounded-md" | "rounded-xl" | "rounded-full";

const DURATION_OPTIONS = [
  { value: "0.6", label: "Fast (0.6s)" },
  { value: "1.2", label: "Balanced (1.2s)" },
  { value: "2.4", label: "Slow (2.4s)" },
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

function HoverBorderGradientWorkbench() {
  const [color, setColor] = useState<HoverBorderColor>("primary");
  const [durationChoice, setDurationChoice] = useState<"0.6" | "1.2" | "2.4">(
    "1.2",
  );
  const [size, setSize] = useState<ButtonSize>("md");
  const [borderRadius, setBorderRadius] = useState<RadiusClass>("rounded-full");
  const [clockwise, setClockwise] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<HoverBorderColor>
              label="Color role"
              value={color}
              onValueChange={setColor}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Speed"
              value={durationChoice}
              options={DURATION_OPTIONS}
              onValueChange={setDurationChoice}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<ButtonSize>
              label="Size"
              value={size}
              options={SIZE_OPTIONS}
              onValueChange={setSize}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs<RadiusClass>
              label="Radius"
              value={borderRadius}
              options={RADIUS_OPTIONS}
              onValueChange={setBorderRadius}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Options">
              <BackgroundEffectToggle
                pressed={clockwise}
                onPressedChange={setClockwise}
              >
                Clockwise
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
        <HoverBorderGradient
          key={`${color}-${durationChoice}-${clockwise}`}
          color={color}
          duration={Number(durationChoice)}
          clockwise={clockwise}
          size={size}
          borderRadius={borderRadius}
          isLoading={isLoading}
          disabled={disabled}
        >
          Inspect logs
        </HoverBorderGradient>
        <Typography as="span" variant="fineprint" color="muted">
          Hover to pause rotation and illuminate the full perimeter
        </Typography>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Effects", "hover-border-gradient"),
  component: HoverBorderGradient,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Hover Border Gradient",
  render: () => <HoverBorderGradientWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("button", { name: "Inspect logs" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Clockwise" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Clockwise" }),
      ).toHaveAttribute("aria-pressed", "false");
    });
  },
});
