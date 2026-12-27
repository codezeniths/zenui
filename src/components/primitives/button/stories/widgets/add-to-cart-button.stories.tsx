import { expect, userEvent, within } from "storybook/test";
import { useState } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Section, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { AddToCartButton } from "../../widgets/add-to-cart-button";

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const RADII = ["rounded-full", "rounded-sm", "rounded-xs"] as const;

function ControlledDemo() {
  const [quantity, setQuantity] = useState(2);

  return (
    <div className="flex flex-col items-center gap-4">
      <AddToCartButton
        quantity={quantity}
        max={5}
        label="Add item"
        onQuantityChange={setQuantity}
      />
      <Badge variant="subtle" color="primary" size="sm">
        Controlled qty: {quantity} / 5
      </Badge>
    </div>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "add-to-cart-button"),
  component: AddToCartButton,
  tags: ["autodocs"],
  args: {
    label: "Add to Cart",
    defaultQuantity: 0,
    max: 10,
    size: "md",
    borderRadius: "rounded-full",
  },
  argTypes: {
    label: { control: "text" },
    quantity: { control: { type: "number", min: 0, max: 99, step: 1 } },
    defaultQuantity: { control: { type: "number", min: 0, max: 99, step: 1 } },
    max: { control: { type: "number", min: 1, max: 99, step: 1 } },
    size: {
      control: "select",
      options: SIZES,
    },
    borderRadius: {
      control: "select",
      options: RADII,
    },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="AddToCartButton"
      title="Interactive Playground"
      description="Morphs from a resting primary button into a bounded quantity stepper with decrement/remove and increment controls."
      specs={["controlled & uncontrolled", "max clamp", "xs–xl"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <AddToCartButton {...args} />
    </Stage>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Lifecycle"
        subtitle="Resting, active & max"
        title="Default, Stepper & Max-Clamped States"
        description="Click the resting button to enter stepper mode. When quantity reaches 1, the decrement control becomes a remove trash icon; at max, increment disables."
        specs={["qty = 0", "qty = 2", "qty = max"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="py-6">
            <Matrix columns={3}>
              <Section
                title="Resting"
                description="Click to transition into the stepper."
              >
                <div data-flow="add-to-cart-primary">
                  <AddToCartButton label="Add to Cart" max={3} />
                </div>
              </Section>
              <Section
                title="Active stepper"
                description="Decrement or increment between 1 and max."
              >
                <AddToCartButton defaultQuantity={2} max={5} />
              </Section>
              <Section
                title="At maximum"
                description="Increment button disables cleanly at max."
              >
                <AddToCartButton defaultQuantity={3} max={3} />
              </Section>
            </Matrix>
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Sizes & Radii"
        subtitle="Scale & optical corners"
        title="Size Ladder & Border Radii"
        description="Stepper container height, icon size, and counter width scale proportionally across xs–xl and three border radii."
        specs={["xs–xl", "rounded-full", "rounded-sm", "rounded-xs"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto grid w-full max-w-4xl gap-5">
          <Card>
            <CardHeader>
              <CardTitle>Size Ladder</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap items-end justify-center gap-4 py-6">
              {SIZES.map((size) => (
                <div key={size} className="flex flex-col items-center gap-2">
                  <AddToCartButton size={size} defaultQuantity={1} max={5} />
                  <Typography
                    as="span"
                    color="subtle"
                    className="font-mono text-xs uppercase"
                  >
                    {size}
                  </Typography>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Border Radii & Controlled Mode</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-center gap-6 py-6">
              {RADII.map((radius) => (
                <AddToCartButton
                  key={radius}
                  borderRadius={radius}
                  defaultQuantity={2}
                  max={5}
                />
              ))}
              <ControlledDemo />
            </CardContent>
          </Card>
        </div>
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const scope = canvasElement.querySelector<HTMLElement>(
      '[data-flow="add-to-cart-primary"]',
    );
    await expect(scope).not.toBeNull();
    const region = within(scope as HTMLElement);
    await userEvent.click(region.getByRole("button", { name: "Add to Cart" }));
    const increase = await region.findByRole("button", {
      name: "Increase quantity",
    });
    await userEvent.click(increase);
    await userEvent.click(increase);
    await expect(increase).toBeDisabled();
    const decrease = region.getByRole("button", { name: "Decrease quantity" });
    await userEvent.click(decrease);
    await userEvent.click(decrease);
    await userEvent.click(decrease);
    await expect(
      await region.findByRole("button", { name: "Add to Cart" }),
    ).toBeInTheDocument();
  },
});
