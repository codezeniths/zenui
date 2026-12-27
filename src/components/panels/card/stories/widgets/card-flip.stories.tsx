import { expect, userEvent, waitFor, within } from "storybook/test";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { fixtures } from "#storybook/fixtures";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { CardFlip } from "../../widgets/card-flip";

const meta = preview.meta({
  ...title("panels", "card", "Widgets", "card-flip"),
  component: CardFlip,
  tags: ["autodocs"],
  args: {
    axis: "y",
    label: "Workspace access pass",
    defaultFlipped: false,
  },
  argTypes: {
    axis: { control: "inline-radio", options: ["y", "x"] },
    label: { control: "text" },
    defaultFlipped: { control: "boolean" },
  },
});

export default meta;

function PassFront({ titleText, tag }: { titleText: string; tag: string }) {
  return (
    <div className="flex size-full flex-col justify-between p-6">
      <div className="flex items-center justify-between gap-2">
        <Badge variant="tint" color="primary" size="sm">
          {tag}
        </Badge>
        <Typography variant="fineprint" family="mono" color="muted">
          PASS-042
        </Typography>
      </div>
      <div className="space-y-1.5">
        <Typography variant="h5">{titleText}</Typography>
        <Typography variant="subtext" color="muted">
          Updated {fixtures.report.updated}. Drag, click, or press Enter to
          inspect the back side.
        </Typography>
      </div>
    </div>
  );
}

function PassBack({ summary }: { summary: string }) {
  return (
    <div className="bg-card-inset flex size-full flex-col justify-between p-6">
      <div className="flex items-center justify-between gap-2">
        <Badge variant="tint" color="emerald" size="sm">
          Verified
        </Badge>
        <Typography variant="fineprint" family="mono" color="muted">
          BACK
        </Typography>
      </div>
      <div className="space-y-2">
        <Typography variant="h5">Verification summary</Typography>
        <Typography variant="subtext" color="muted">
          {summary}
        </Typography>
      </div>
    </div>
  );
}

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="CardFlip"
      title="Interactive Playground"
      description="Drag, flick, click, or press Enter/Space to turn the card across either the Y (horizontal) or X (vertical) axis."
      specs={["role=button", "Enter / Space", "spring inertia"]}
      surface="ambient"
      align="center"
      height="medium"
    >
      <CardFlip
        axis={args.axis ?? "y"}
        label={args.label ?? "Workspace access pass"}
        defaultFlipped={args.defaultFlipped ?? false}
        front={<PassFront titleText={fixtures.report.title} tag="Front" />}
        back={
          <PassBack
            summary={`${fixtures.report.count} items checked across active environments with zero unresolved alerts.`}
          />
        }
      />
    </Stage>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const flipCard = canvas.getByRole("button", {
      name: "Workspace access pass",
    });
    await expect(flipCard).toHaveAttribute("data-flipped", "false");
    await userEvent.click(flipCard);
    await waitFor(async () => {
      await expect(flipCard).toHaveAttribute("data-flipped", "true");
    });
  },
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Axes"
        subtitle="Horizontal & vertical"
        title="Y-Axis Spin & X-Axis Tumble"
        description="Choose horizontal left-right rotation or vertical top-over-bottom tumbling with stacked 3D edge thickness."
        specs={["axis=y", "axis=x", "7 edge slices"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-4xl">
          <Matrix columns={2}>
            <div className="flex flex-col items-center gap-3">
              <CardFlip
                axis="y"
                label="Horizontal flip card"
                className="h-80 w-full max-w-xs"
                front={<PassFront titleText="Horizontal flip" tag="Axis Y" />}
                back={
                  <PassBack summary="Rotates left and right around the Y axis with click or horizontal flick." />
                }
              />
            </div>

            <div className="flex flex-col items-center gap-3">
              <CardFlip
                axis="x"
                label="Vertical flip card"
                className="h-80 w-full max-w-xs"
                front={<PassFront titleText="Vertical tumble" tag="Axis X" />}
                back={
                  <PassBack summary="Tumbles top over bottom around the X axis with click or vertical flick." />
                }
              />
            </div>
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="States"
        subtitle="Initial side"
        title="Front vs. Back Starting Face"
        description="Supports uncontrolled defaultFlipped and fully controlled flipped + onFlippedChange props."
        specs={["defaultFlipped", "controlled / uncontrolled"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-4xl">
          <Matrix columns={2}>
            <div className="flex flex-col items-center gap-3">
              <CardFlip
                axis="y"
                defaultFlipped={false}
                label="Starts on front"
                className="h-72 w-full max-w-xs"
                front={<PassFront titleText="Starts front" tag="Default" />}
                back={
                  <PassBack summary="Revealed after clicking, dragging, or pressing Enter/Space." />
                }
              />
            </div>

            <div className="flex flex-col items-center gap-3">
              <CardFlip
                axis="y"
                defaultFlipped
                label="Starts on back"
                className="h-72 w-full max-w-xs"
                front={<PassFront titleText="Hidden front" tag="Front" />}
                back={
                  <PassBack summary="Mounted directly on the back face using defaultFlipped." />
                }
              />
            </div>
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const horizontal = canvas.getByRole("button", {
      name: "Horizontal flip card",
    });
    const vertical = canvas.getByRole("button", {
      name: "Vertical flip card",
    });
    horizontal.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(async () => {
      await expect(horizontal).toHaveAttribute("data-flipped", "true");
    });
    await userEvent.click(vertical);
    await waitFor(async () => {
      await expect(vertical).toHaveAttribute("data-flipped", "true");
    });
  },
});
