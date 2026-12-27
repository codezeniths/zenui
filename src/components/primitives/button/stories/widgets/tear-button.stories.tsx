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
    <div className="flex flex-col gap-6">
      <Stage
        category="Gesture"
        subtitle="Default perforated ticket"
        title="Drag or Keyboard Tear Interaction"
        description="Uses neutral demo fixture copy (`SAVE20-DEMO`) with accessible Enter/Space tearing and reduced-motion rotation suppression."
        specs={["pointer drag", "Enter / Space", "SAVE20-DEMO"]}
        surface="ambient"
        align="center"
        height="medium"
      >
        <div
          data-flow="tear-default"
          className="flex flex-col items-center gap-3"
        >
          <TearButton />
          <Typography variant="fineprint" color="subtle">
            Focus the stub and press Enter, or drag downward to tear.
          </Typography>
        </div>
      </Stage>

      <Stage
        category="Sizing & Copy"
        subtitle="Compact & wide variations"
        title="Custom Ticket Widths & Voucher Copy"
        description="Adjust bodyWidth, stubWidth, stubLabel, and couponCode to match different voucher layouts."
        specs={["bodyWidth", "stubWidth", "custom codes"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="py-6">
            <Matrix columns={2}>
              <Section
                title="Compact voucher"
                description="Narrower body and stub width with custom label."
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
              <Section
                title="Wide bundle pass"
                description="Expanded body for longer promotional labels."
              >
                <div className="flex justify-center py-2">
                  <TearButton
                    label="TEAM BUNDLE • 30% OFF"
                    stubLabel="OPEN"
                    couponCode="BUNDLE-30-DEMO"
                    bodyWidth={270}
                    stubWidth={80}
                  />
                </div>
              </Section>
            </Matrix>
          </CardContent>
        </Card>
      </Stage>
    </div>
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
