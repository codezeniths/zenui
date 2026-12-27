import { expect, userEvent, within } from "storybook/test";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Section, Stage } from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { UndoButton } from "../../widgets/undo-button";

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "undo-button"),
  component: UndoButton,
  tags: ["autodocs"],
  args: {
    label: "Archive Project",
    doneLabel: "Archived",
    duration: 4000,
    ringColor: "var(--primary)",
    size: "md",
  },
  argTypes: {
    label: { control: "text" },
    doneLabel: { control: "text" },
    duration: {
      control: { type: "range", min: 1000, max: 10000, step: 500 },
    },
    ringColor: { control: "text" },
    size: {
      control: "select",
      options: SIZES,
    },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="UndoButton"
      title="Interactive Playground"
      description="Defers a state-changing action inside a draining radial countdown window with one-click reversal and clean unmount teardown."
      specs={["radial countdown", "cancel / commit", "aria-live"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <UndoButton {...args} />
    </Stage>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Workflow"
        subtitle="Idle, pending & done"
        title="Timed Grace Period & Ring Colors"
        description="Trigger an action to enter the draining countdown pill, click Undo to cancel immediately, or let the ring complete to commit."
        specs={["4s default", "custom ringColor", "clearInterval cleanup"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="py-6">
            <Matrix columns={3}>
              <Section
                title="Default (4s)"
                description="Click to start countdown, Undo to revert."
              >
                <div data-flow="undo-default">
                  <UndoButton />
                </div>
              </Section>
              <Section
                title="Warning ring (3s)"
                description="Custom semantic ring color token."
              >
                <UndoButton
                  label="Remove access"
                  doneLabel="Removed"
                  duration={3000}
                  ringColor="var(--warning)"
                />
              </Section>
              <Section
                title="Destructive ring (5s)"
                description="Longer grace window for higher-impact actions."
              >
                <UndoButton
                  label="Delete draft"
                  doneLabel="Deleted"
                  duration={5000}
                  ringColor="var(--destructive)"
                />
              </Section>
            </Matrix>
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Sizes"
        subtitle="Trigger scale"
        title="Button Size Ladder"
        description="The idle trigger scales cleanly across xs–xl before morphing into the compact countdown pill."
        specs={["xs–xl"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-wrap items-end justify-center gap-4 py-6">
            {SIZES.map((size) => (
              <div key={size} className="flex flex-col items-center gap-2">
                <UndoButton size={size} label="Archive" />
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
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const scope = canvasElement.querySelector<HTMLElement>(
      '[data-flow="undo-default"]',
    );
    await expect(scope).not.toBeNull();
    const region = within(scope as HTMLElement);
    await userEvent.click(
      region.getByRole("button", { name: "Archive Project" }),
    );
    await userEvent.click(await region.findByRole("button", { name: "Undo" }));
    await expect(
      await region.findByRole("button", { name: "Archive Project" }),
    ).toBeVisible();
  },
});
