import { expect, userEvent, waitFor, within } from "storybook/test";
import { RotateCcw } from "lucide-react";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import { AddToCartButton } from "../../widgets/add-to-cart-button";
import type { ButtonSize } from "../../button.variants";

type WidgetRadius = "rounded-xs" | "rounded-sm" | "rounded-full";

const SIZE_OPTIONS = [
  { value: "xs", label: "XS" },
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
  { value: "xl", label: "XL" },
] as const satisfies ReadonlyArray<{ value: ButtonSize; label: string }>;

const RADIUS_OPTIONS = [
  { value: "rounded-xs", label: "XS" },
  { value: "rounded-sm", label: "SM" },
  { value: "rounded-full", label: "Pill" },
] as const satisfies ReadonlyArray<{ value: WidgetRadius; label: string }>;

const MAX_OPTIONS = [
  { value: "3", label: "Max 3" },
  { value: "10", label: "Max 10" },
  { value: "99", label: "Max 99" },
] as const;

function AddToCartButtonWorkbench() {
  const [size, setSize] = useState<ButtonSize>("md");
  const [borderRadius, setBorderRadius] =
    useState<WidgetRadius>("rounded-full");
  const [maxChoice, setMaxChoice] = useState<"3" | "10" | "99">("3");
  const [quantity, setQuantity] = useState(0);

  const max = Number(maxChoice);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <>
          <BackgroundEffectTabs<ButtonSize>
            label="Size"
            value={size}
            options={SIZE_OPTIONS}
            onValueChange={setSize}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<WidgetRadius>
            label="Radius"
            value={borderRadius}
            options={RADIUS_OPTIONS}
            onValueChange={setBorderRadius}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Limit"
            value={maxChoice}
            options={MAX_OPTIONS}
            onValueChange={(next) => {
              setMaxChoice(next);
              setQuantity((prev) => Math.min(prev, Number(next)));
            }}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Session">
            <Badge variant="tint" color="primary" size="xs">
              qty: {quantity}/{max}
            </Badge>
            <Button
              type="button"
              size="xs"
              variant="outline"
              disabled={quantity === 0}
              onClick={() => setQuantity(0)}
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Reset
            </Button>
          </BackgroundEffectField>
        </>
      }
    >
      <AddToCartButton
        quantity={quantity}
        onQuantityChange={setQuantity}
        max={max}
        size={size}
        borderRadius={borderRadius}
        label="Add replica"
      />
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "add-to-cart-button"),
  component: AddToCartButton,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Add To Cart Button",
  render: () => <AddToCartButtonWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Add replica" }));
    await waitFor(async () => {
      await expect(canvas.getByText("qty: 1/3")).toBeVisible();
    });
    const decBtn = canvas.getByRole("button", { name: /Remove|Decrease/i });
    await userEvent.click(decBtn);
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Add replica" }),
      ).toBeVisible();
    });
  },
});
