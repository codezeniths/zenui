import { expect, userEvent, within } from "storybook/test";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Section, Stage } from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { TearButton } from "../../widgets/tear-button";

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "tear-button"),
  component: TearButton,
  tags: ["autodocs"],
  args: {
    label: "SUMMER PASS • 20% OFF",
    stubLabel: "TEAR",
    couponCode: "SAVE20-DEMO",
    bodyWidth: 240,
    stubWidth: 72,
  },
  argTypes: {
    label: { control: "text" },
    stubLabel: { control: "text" },
    couponCode: { control: "text" },
    bodyWidth: {
      control: { type: "range", min: 180, max: 320, step: 10 },
    },
    stubWidth: {
      control: { type: "range", min: 60, max: 110, step: 4 },
    },
    background: { control: "text" },
    textColor: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="TearButton"
      title="Interactive Playground"
      description="Drag the perforated stub downward—or focus it and press Enter/Space—to tear along the fibrous edge and reveal the hidden demo code."
      specs={["torn-edge mask", "SAVE20-DEMO", "keyboard safe"]}
      surface="ambient"
      align="center"
      height="medium"
    >
      <div className="flex flex-col items-center gap-3">
        <TearButton {...args} />
        <Typography variant="fineprint" color="subtle">
          Drag the stub down or focus it and press Enter.
        </Typography>
      </div>
    </Stage>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Gestures & Sizing"
      subtitle="Default & custom ticket stubs"
      title="Perforated Ticket Stub Variations"
      description="Uses neutral demo fixture codes with accessible keyboard tearing and reduced-motion angle suppression."
      specs={["pointer drag", "Enter / Space", "custom widths"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Card className="mx-auto w-full max-w-4xl">
        <CardContent className="py-6">
          <Matrix columns={2}>
            <Section
              title="Default ticket"
              description="Focus the stub and press Enter, or drag downward."
            >
              <div
                data-flow="tear-default"
                className="flex justify-center py-2"
              >
                <TearButton />
              </div>
            </Section>
            <Section
              title="Compact voucher"
              description="Custom bodyWidth, stubLabel, and demo code."
            >
              <div className="flex justify-center py-2">
                <TearButton
                  label="WORKSHOP PASS"
                  stubLabel="RIP"
                  couponCode="PASS-15-DEMO"
                  bodyWidth={200}
                  stubWidth={64}
                />
              </div>
            </Section>
          </Matrix>
        </CardContent>
      </Card>
    </Stage>
  ),
  play: async ({ canvasElement }) => {
    const scope = canvasElement.querySelector<HTMLElement>(
      '[data-flow="tear-default"]',
    );
    await expect(scope).not.toBeNull();
    const region = within(scope as HTMLElement);
    const stub = region.getByRole("button", { name: "TEAR stub" });
    stub.focus();
    await userEvent.keyboard("{Enter}");
    await expect(region.getByText("CODE: SAVE20-DEMO")).toBeInTheDocument();
  },
});
