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

import {
  type ButtonEffectColor,
  ShimmerButton,
} from "../../effects/shimmer-button";
import type { ButtonSize } from "../../button.variants";

type Direction = "forward" | "reverse";
type RadiusCss = "6px" | "12px" | "9999px";

const DIRECTION_OPTIONS = [
  { value: "forward", label: "Forward" },
  { value: "reverse", label: "Reverse" },
] as const satisfies ReadonlyArray<{ value: Direction; label: string }>;

const DURATION_OPTIONS = [
  { value: "1.5s", label: "Fast (1.5s)" },
  { value: "3s", label: "Balanced (3s)" },
  { value: "5s", label: "Slow (5s)" },
] as const;

const WIDTH_OPTIONS = [
  { value: "0.03em", label: "Thin" },
  { value: "0.05em", label: "Balanced" },
  { value: "0.1em", label: "Bold" },
] as const;

const SPREAD_OPTIONS = [
  { value: "45deg", label: "45°" },
  { value: "90deg", label: "90°" },
  { value: "140deg", label: "140°" },
] as const;

const SIZE_OPTIONS = [
  { value: "xs", label: "XS" },
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
  { value: "xl", label: "XL" },
] as const satisfies ReadonlyArray<{ value: ButtonSize; label: string }>;

const RADIUS_OPTIONS = [
  { value: "6px", label: "MD" },
  { value: "12px", label: "XL" },
  { value: "9999px", label: "Pill" },
] as const satisfies ReadonlyArray<{ value: RadiusCss; label: string }>;

function ShimmerButtonWorkbench() {
  const [tone, setTone] = useState<ButtonEffectColor>("primary");
  const [direction, setDirection] = useState<Direction>("forward");
  const [shimmerDuration, setShimmerDuration] = useState<"1.5s" | "3s" | "5s">(
    "3s",
  );
  const [shimmerSize, setShimmerSize] = useState<"0.03em" | "0.05em" | "0.1em">(
    "0.05em",
  );
  const [spread, setSpread] = useState<"45deg" | "90deg" | "140deg">("90deg");
  const [size, setSize] = useState<ButtonSize>("md");
  const [borderRadius, setBorderRadius] = useState<RadiusCss>("9999px");
  const [isLoading, setIsLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<ButtonEffectColor>
              label="Color role"
              value={tone}
              onValueChange={setTone}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<Direction>
              label="Direction"
              value={direction}
              options={DIRECTION_OPTIONS}
              onValueChange={setDirection}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Speed"
              value={shimmerDuration}
              options={DURATION_OPTIONS}
              onValueChange={setShimmerDuration}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Stroke"
              value={shimmerSize}
              options={WIDTH_OPTIONS}
              onValueChange={setShimmerSize}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs
              label="Spread"
              value={spread}
              options={SPREAD_OPTIONS}
              onValueChange={setSpread}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<ButtonSize>
              label="Size"
              value={size}
              options={SIZE_OPTIONS}
              onValueChange={setSize}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<RadiusCss>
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
      <ShimmerButton
        key={`${shimmerDuration}-${direction}`}
        tone={tone}
        direction={direction}
        shimmerDuration={shimmerDuration}
        shimmerSize={shimmerSize}
        spread={spread}
        size={size}
        borderRadius={borderRadius}
        isLoading={isLoading}
        disabled={disabled}
      >
        Promote release
      </ShimmerButton>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Effects", "shimmer-button"),
  component: ShimmerButton,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Shimmer Button",
  render: () => <ShimmerButtonWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("button", { name: "Promote release" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Reverse" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("tab", { name: "Reverse" }),
      ).toHaveAttribute("aria-selected", "true");
    });
  },
});
