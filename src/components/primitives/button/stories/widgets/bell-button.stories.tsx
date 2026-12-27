import { expect, userEvent, within } from "storybook/test";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Section, Stage } from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import { BellButton } from "../../widgets/bell-button";

const DISPLAY_VARIANTS = ["default", "compact", "icon"] as const;

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "bell-button"),
  component: BellButton,
  tags: ["autodocs"],
  args: {
    displayVariant: "default",
    defaultSubscribed: false,
    count: 1284,
    label: "Notify me",
    subscribedLabel: "Subscribed",
  },
  argTypes: {
    displayVariant: {
      control: "select",
      options: DISPLAY_VARIANTS,
    },
    subscribed: { control: "boolean" },
    defaultSubscribed: { control: "boolean" },
    count: { control: { type: "number", min: 0, max: 999999, step: 1 } },
    label: { control: "text" },
    subscribedLabel: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="BellButton"
      title="Interactive Playground"
      description="Double-pendulum bell physics toggle with mute slash animation, wave flares, and rolling digit odometer counter."
      specs={["default", "compact", "icon", "aria-pressed"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <BellButton {...args} />
    </Stage>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Variants"
        subtitle="Display modes"
        title="Default, Compact & Icon Variants"
        description="Toggle any bell to trigger the damped double-pendulum ring, mute slash stroke animation, and rolling subscriber odometer."
        specs={["default", "compact", "icon"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="py-6">
            <Matrix columns={3}>
              <Section
                title="Default"
                description="Icon, label, and rolling subscriber count."
              >
                <div data-flow="bell-default">
                  <BellButton displayVariant="default" count={1284} />
                </div>
              </Section>
              <Section
                title="Compact"
                description="Icon and label without counter badge."
              >
                <BellButton
                  displayVariant="compact"
                  label="Release alerts"
                  subscribedLabel="Watching"
                />
              </Section>
              <Section
                title="Icon only"
                description="Square accessible toggle with aria-label."
              >
                <BellButton displayVariant="icon" label="Toggle alerts" />
              </Section>
            </Matrix>
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="States"
        subtitle="Resting vs. subscribed"
        title="Subscribed & Unsubscribed Pairs"
        description="Verify contrast across primary-filled subscribed pills, emphasis counter wells, and neutral resting cards."
        specs={["aria-pressed=false", "aria-pressed=true"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
            <BellButton displayVariant="default" count={99} />
            <BellButton displayVariant="default" defaultSubscribed count={99} />
            <BellButton
              displayVariant="compact"
              defaultSubscribed
              label="Follow"
              subscribedLabel="Following"
            />
            <BellButton
              displayVariant="icon"
              defaultSubscribed
              label="Mute alerts"
            />
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const scope = canvasElement.querySelector<HTMLElement>(
      '[data-flow="bell-default"]',
    );
    await expect(scope).not.toBeNull();
    const region = within(scope as HTMLElement);
    const bell = region.getByRole("button", { name: /Notify me/i });
    await expect(bell).toHaveAttribute("aria-pressed", "false");
    await expect(bell).toHaveTextContent("1,284 subscribers");
    await userEvent.click(bell);
    await expect(bell).toHaveAttribute("aria-pressed", "true");
    await expect(bell).toHaveTextContent("1,285 subscribers");
    await userEvent.click(bell);
    await expect(bell).toHaveAttribute("aria-pressed", "false");
  },
});
