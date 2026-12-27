import { expect, userEvent, waitFor, within } from "storybook/test";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "../../typography";

import { Spoiler, SpoilerText } from "../../widgets/spoiler-text";

const meta = preview.meta({
  ...title("primitives", "typography", "Widgets", "spoiler-text"),
  component: Spoiler,
  tags: ["autodocs"],
  args: {
    children: "ephemeral cipher key rotates hourly",
    defaultRevealed: false,
    label: "Hidden text. Activate to reveal.",
    speckColor: "",
  },
  argTypes: {
    children: { control: "text" },
    defaultRevealed: { control: "boolean" },
    revealed: { control: "boolean" },
    label: { control: "text" },
    speckColor: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="SpoilerText"
      title="Interactive Playground"
      description="Click or press Enter/Space to trigger the radial particle reveal wave. Customize accessible label and speck color token."
      specs={["click + keyboard", "canvas particles", "reduced-motion safe"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <Typography variant="lead" color="base">
        Rotation policy:{" "}
        <Spoiler {...args} speckColor={args.speckColor || undefined} />.
      </Typography>
    </Stage>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Conversation"
        subtitle="Batch hide/reveal"
        title="SpoilerText Specimen"
        description="Inline concealed phrases inside a chat card with individual reveal triggers and a batch reset control."
        specs={["SpoilerText", "batch hide", "keyboard accessible"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <SpoilerText />
      </Stage>

      <Stage
        category="States"
        subtitle="Hidden vs. revealed & tinted specks"
        title="Reveal Modes & Tokenized Particles"
        description="Compare hidden, pre-revealed, and custom speckColor states side by side."
        specs={["defaultRevealed", "speckColor"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-4xl">
          <Matrix columns={3}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Concealed</CardTitle>
                <CardDescription>Default interactive state.</CardDescription>
              </CardHeader>
              <CardContent className="py-4">
                <Typography variant="subtext" color="base">
                  Code: <Spoiler>ZEN-4092</Spoiler>
                </Typography>
              </CardContent>
            </Card>

            <Card className="h-full">
              <CardHeader>
                <CardTitle>Revealed</CardTitle>
                <CardDescription>
                  Starts visible via defaultRevealed.
                </CardDescription>
              </CardHeader>
              <CardContent className="py-4">
                <Typography variant="subtext" color="base">
                  Code: <Spoiler defaultRevealed>ZEN-4092</Spoiler>
                </Typography>
              </CardContent>
            </Card>

            <Card className="h-full">
              <CardHeader>
                <CardTitle>Tinted Specks</CardTitle>
                <CardDescription>
                  Uses var(--primary) particles.
                </CardDescription>
              </CardHeader>
              <CardContent className="py-4">
                <Typography variant="subtext" color="base">
                  Key: <Spoiler speckColor="var(--primary)">pk_live_01</Spoiler>
                </Typography>
              </CardContent>
            </Card>
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const hiddenItems = canvas.getAllByRole("button", {
      name: /Hidden text/i,
    });
    await expect(hiddenItems.length).toBeGreaterThanOrEqual(2);
    await userEvent.click(hiddenItems[0]!);
    const hideAll = canvas.getByRole("button", { name: /Hide all \(1\)/i });
    await waitFor(() => expect(hideAll).toBeVisible());
    await userEvent.click(hideAll);
    await expect(
      canvas.getAllByRole("button", { name: /Hidden text/i }),
    ).toHaveLength(hiddenItems.length);
  },
});
