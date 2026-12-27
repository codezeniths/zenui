import { expect, userEvent, within } from "storybook/test";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Section, Stage } from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import { MorphPopover } from "../../widgets/morph-popover";

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "morph-popover"),
  component: MorphPopover,
  tags: ["autodocs"],
  args: {
    label: "Feedback",
    placeholder: "What would make this better?",
    sentLabel: "Thanks!",
    align: "start",
    width: 340,
  },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    sentLabel: { control: "text" },
    align: {
      control: "select",
      options: ["start", "end"],
    },
    width: {
      control: { type: "range", min: 260, max: 460, step: 20 },
    },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="MorphPopover"
      title="Interactive Playground"
      description="Expands from a pill trigger into an inline feedback composer with shared layoutId motion, Ctrl/⌘ + Enter submission, and Escape focus restoration."
      specs={["layoutId morph", "Escape restore", "async submit"]}
      surface="ambient"
      align="center"
      height="medium"
    >
      <div className="flex min-h-40 items-start justify-center pt-4">
        <MorphPopover {...args} />
      </div>
    </Stage>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Workflow"
        subtitle="Trigger → composer → sent pill"
        title="Interactive Morphing Composer"
        description="Click the pill trigger to expand the inline dialog composer, submit feedback with Send or Ctrl/⌘ + Enter, and watch the async spinner transition to a status pill."
        specs={["layoutId morph", "sending spinner", "status pill"]}
        surface="ambient"
        align="center"
        height="medium"
      >
        <div
          data-flow="morph-start"
          className="flex min-h-44 items-start justify-center pt-4"
        >
          <MorphPopover
            label="Feedback"
            sentLabel="Received"
            align="start"
            onSubmit={() =>
              new Promise<void>((resolve) => setTimeout(resolve, 120))
            }
          />
        </div>
      </Stage>

      <Stage
        category="Alignment & Sizing"
        subtitle="start / end & custom copy"
        title="Anchor Edge & Panel Width Comparison"
        description="Anchor the expanded panel to the start or end edge, customize panel width, and override placeholder and sent-pill labels."
        specs={["align start / end", "width prop", "custom labels"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="py-8">
            <Matrix columns={2}>
              <Section
                title="Start-aligned (default width)"
                description="Expands rightward from the leading edge."
              >
                <div className="flex min-h-40 items-start justify-start pt-2">
                  <MorphPopover label="Share note" sentLabel="Shared" />
                </div>
              </Section>
              <Section
                title="End-aligned issue report"
                description="Grows leftward from the right edge of its container."
              >
                <div className="flex min-h-40 items-start justify-end pt-2">
                  <MorphPopover
                    label="Report issue"
                    placeholder="Describe what happened..."
                    sentLabel="Logged"
                    align="end"
                    width={300}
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
      '[data-flow="morph-start"]',
    );
    await expect(scope).not.toBeNull();
    const region = within(scope as HTMLElement);
    await userEvent.click(region.getByRole("button", { name: "Feedback" }));
    const textbox = await region.findByRole("textbox");
    await userEvent.type(textbox, "Clean interaction flow");
    await userEvent.click(region.getByRole("button", { name: "Send" }));
    await expect(await region.findByRole("status")).toHaveTextContent(
      "Received",
    );
  },
});
