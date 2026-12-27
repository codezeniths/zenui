import { expect, userEvent, within } from "storybook/test";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Section, Stage } from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import { SaveButton } from "../../widgets/save-button";

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "save-button"),
  component: SaveButton,
  tags: ["autodocs"],
  args: {
    label: "Save",
    savedLabel: "Saved",
    defaultSaved: false,
    defaultCollection: "favorites",
  },
  argTypes: {
    label: { control: "text" },
    savedLabel: { control: "text" },
    defaultSaved: { control: "boolean" },
    defaultCollection: {
      control: "select",
      options: ["favorites", "projects", "reading", "archive"],
    },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="SaveButton"
      title="Interactive Playground"
      description="Bookmark button with spring-driven ribbon ink and an inline collection switcher that lets users move items or create new collections."
      specs={["create collection", "aria-live updates", "Escape close"]}
      surface="ambient"
      align="center"
      height="medium"
    >
      <div className="flex min-h-48 items-start justify-center pt-4">
        <SaveButton {...args} />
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
        subtitle="Resting, saved & picker"
        title="Bookmark & Collection Switcher"
        description="Click Save to fill the ribbon and reveal the status strip. Use Change to move between collections or add a new collection inline."
        specs={["aria-pressed", "move collection", "create collection"]}
        surface="ambient"
        align="center"
        height="medium"
      >
        <div
          data-flow="save-interactive"
          className="flex min-h-60 items-start justify-center pt-4"
        >
          <SaveButton />
        </div>
      </Stage>

      <Stage
        category="States & Copy"
        subtitle="Initially saved & custom labels"
        title="Pre-Selected Collections & Custom Copy"
        description="Initialize the widget in a saved state inside any collection ID and customize the resting and saved button labels."
        specs={["defaultSaved", "defaultCollection", "custom labels"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="py-8">
            <Matrix columns={2}>
              <Section
                title="Initially saved (Reading List)"
                description="Starts bookmarked with custom bookmark wording."
              >
                <div className="flex min-h-44 items-start justify-center pt-2">
                  <SaveButton
                    defaultSaved
                    defaultCollection="reading"
                    label="Bookmark"
                    savedLabel="Bookmarked"
                  />
                </div>
              </Section>
              <Section
                title="Custom action wording"
                description="Targets the Architecture collection by default."
              >
                <div className="flex min-h-44 items-start justify-center pt-2">
                  <SaveButton
                    defaultCollection="archive"
                    label="Pin item"
                    savedLabel="Pinned"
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
      '[data-flow="save-interactive"]',
    );
    await expect(scope).not.toBeNull();
    const region = within(scope as HTMLElement);
    const toggle = region.getByRole("button", { name: "Save" });
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(
      await region.findByRole("button", { name: "Change" }),
    );
    await userEvent.click(
      await region.findByRole("button", { name: /Reading List/i }),
    );
    await expect(region.getByText(/Reading List/i)).toBeInTheDocument();
  },
});
