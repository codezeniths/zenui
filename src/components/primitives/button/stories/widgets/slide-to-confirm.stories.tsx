import { expect, userEvent, within } from "storybook/test";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Section, Stage } from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import { SlideToConfirm } from "../../widgets/slide-to-confirm";

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "slide-to-confirm"),
  component: SlideToConfirm,
  tags: ["autodocs"],
  args: {
    label: "Slide to confirm action",
    confirmingLabel: "Confirming",
    doneLabel: "Confirmed",
    resetAfter: 2600,
    disabled: false,
  },
  argTypes: {
    label: { control: "text" },
    confirmingLabel: { control: "text" },
    doneLabel: { control: "text" },
    resetAfter: {
      control: { type: "number", min: 500, max: 10000, step: 100 },
    },
    disabled: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="SlideToConfirm"
      title="Interactive Playground"
      description="Swipe the handle across the track—or focus it and press Enter—to trigger an async confirmation flow with automatic rollback on failure."
      specs={["overdrag spring", "flick velocity", "keyboard Enter"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <SlideToConfirm {...args} />
    </Stage>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="States & Flows"
      subtitle="Interactive, custom & disabled"
      title="Slide Track Variations"
      description="Test keyboard confirmation with Enter, inspect async settlement with resetAfter={null}, and verify the disabled state."
      specs={["idle", "confirming", "done", "disabled"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Card className="mx-auto w-full max-w-4xl">
        <CardContent className="py-6">
          <Matrix columns={2}>
            <Section
              title="Interactive (stays done)"
              description="Focus the thumb and press Enter or drag across."
            >
              <div data-flow="slide-enter">
                <SlideToConfirm
                  label="Slide to deploy"
                  confirmingLabel="Deploying"
                  doneLabel="Deployed"
                  resetAfter={null}
                  onConfirm={() =>
                    new Promise<void>((resolve) => setTimeout(resolve, 120))
                  }
                />
              </div>
            </Section>
            <Section
              title="Auto-reset track"
              description="Rewinds back to idle after completion."
            >
              <SlideToConfirm
                label="Slide to confirm action"
                resetAfter={2200}
              />
            </Section>
            <Section
              title="Disabled"
              description="Blocks pointer drags and keyboard activation."
            >
              <SlideToConfirm label="Disabled track" disabled />
            </Section>
            <Section
              title="Simulated failure"
              description="A rejected promise snaps the handle back to idle."
            >
              <SlideToConfirm
                label="Slide to retry transfer"
                onConfirm={() => Promise.reject(new Error("Network error"))}
              />
            </Section>
          </Matrix>
        </CardContent>
      </Card>
    </Stage>
  ),
  play: async ({ canvasElement }) => {
    const scope = canvasElement.querySelector<HTMLElement>(
      '[data-flow="slide-enter"]',
    );
    await expect(scope).not.toBeNull();
    const region = within(scope as HTMLElement);
    const thumb = region.getByRole("button", { name: /Slide to deploy/i });
    thumb.focus();
    await userEvent.keyboard("{Enter}");
    await expect(
      scope?.querySelector('[data-slot="slide-to-confirm"]'),
    ).toHaveAttribute("data-phase", "confirming");
  },
});
