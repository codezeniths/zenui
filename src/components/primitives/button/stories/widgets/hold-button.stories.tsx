import { expect, fireEvent, waitFor, within } from "storybook/test";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Section, Stage } from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { HoldButton, type HoldButtonVariant } from "../../widgets/hold-button";

const VARIANTS: readonly HoldButtonVariant[] = [
  "destructive",
  "primary",
  "secondary",
  "success",
  "warning",
];
const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const RADII = ["rounded-full", "rounded-sm", "rounded-xs"] as const;

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "hold-button"),
  component: HoldButton,
  tags: ["autodocs"],
  args: {
    variant: "destructive",
    holdDuration: 1500,
    size: "md",
    borderRadius: "rounded-full",
    disabled: false,
  },
  argTypes: {
    variant: {
      control: "select",
      options: VARIANTS,
    },
    holdDuration: {
      control: { type: "range", min: 300, max: 3000, step: 100 },
    },
    fillColor: { control: "text" },
    label: { control: "text" },
    completeLabel: { control: "text" },
    size: {
      control: "select",
      options: SIZES,
    },
    borderRadius: {
      control: "select",
      options: RADII,
    },
    disabled: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="HoldButton"
      title="Interactive Playground"
      description="Press and hold with pointer, Space, or Enter to fill the confirmation progress bar. Releasing early smoothly drains back to zero."
      specs={["holdDuration", "drain on cancel", "keyboard safe"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <HoldButton {...args} />
    </Stage>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Variants"
        subtitle="5 semantic roles"
        title="Semantic Hold Confirmation Variants"
        description="Each role pairs a subtle resting surface with a muted draining fill and solid completion state."
        specs={["destructive", "primary", "secondary", "success", "warning"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
            {VARIANTS.map((variant) => (
              <HoldButton key={variant} variant={variant} holdDuration={900} />
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Sizes & States"
        subtitle="Scale, radii & disabled"
        title="Sizes, Border Radii & Disabled State"
        description="Scales across xs–xl and supports optical radii and disabled guards that block pointer and keyboard activation."
        specs={["xs–xl", "radii", "disabled"]}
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
                  <HoldButton
                    variant="primary"
                    size={size}
                    holdDuration={800}
                    label="Hold"
                  />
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
            <CardContent className="py-6">
              <Matrix columns={2}>
                <Section
                  title="Radii"
                  description="Pill, small, and extra-small corner treatments."
                >
                  <div className="flex flex-wrap items-center gap-3">
                    {RADII.map((radius) => (
                      <HoldButton
                        key={radius}
                        variant="success"
                        borderRadius={radius}
                        size="sm"
                        label="Hold"
                      />
                    ))}
                  </div>
                </Section>
                <Section
                  title="Disabled & Fast Hold"
                  description="Disabled blocks input; fast hold commits quickly."
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <HoldButton disabled variant="destructive" size="sm" />
                    <div data-flow="hold-fast">
                      <HoldButton
                        variant="primary"
                        holdDuration={180}
                        label="Quick hold"
                        completeLabel="Done"
                        size="sm"
                      />
                    </div>
                  </div>
                </Section>
              </Matrix>
            </CardContent>
          </Card>
        </div>
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const scope = canvasElement.querySelector<HTMLElement>(
      '[data-flow="hold-fast"]',
    );
    await expect(scope).not.toBeNull();
    const region = within(scope as HTMLElement);
    const button = region.getByRole("button", { name: "Quick hold" });
    await fireEvent.pointerDown(button);
    await waitFor(
      async () => {
        await expect(button).toHaveAttribute("data-completed", "true");
      },
      { timeout: 1000 },
    );
    await fireEvent.pointerUp(button);
    await expect(button).toHaveTextContent("Done");
  },
});
