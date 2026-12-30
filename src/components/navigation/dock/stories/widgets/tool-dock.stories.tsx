import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Stage } from "#storybook/kit";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  DEFAULT_DOCK_TOOLS,
  type DockEdge,
  ToolDock,
} from "../../widgets/tool-dock";

interface PlaygroundArgs {
  defaultEdge: DockEdge;
  shortcuts: "scoped" | "global" | "off";
  ariaLabel: string;
}

function EdgeAwareToolDock({
  initialEdge = "bottom",
}: {
  initialEdge?: DockEdge;
}) {
  const [tool, setTool] = useState("select");
  const [edge, setEdge] = useState<DockEdge>(initialEdge);

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Typography variant="caption" color="muted">
            Active tool:
          </Typography>
          <Badge variant="tint" color="primary" size="xs">
            {tool}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Typography variant="caption" color="muted">
            Docked edge:
          </Typography>
          <Badge variant="tint" color="info" size="xs">
            {edge}
          </Badge>
        </div>
      </div>
      <ToolDock
        tools={DEFAULT_DOCK_TOOLS}
        defaultValue={tool}
        onValueChange={setTool}
        defaultEdge={initialEdge}
        onEdgeChange={setEdge}
      />
    </div>
  );
}

function VerticalEdgeShowcase() {
  const [tool, setTool] = useState("pen");
  const [edge, setEdge] = useState<DockEdge>("left");

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Typography variant="caption" color="muted">
          Focus the grip handle and press Enter to cycle edges, or use arrow
          keys to rove tools.
        </Typography>
        <div className="flex items-center gap-2">
          <Badge variant="tint" color="success" size="xs">
            {tool}
          </Badge>
          <Badge variant="outline" color="primary" size="xs">
            {edge}
          </Badge>
        </div>
      </div>
      <ToolDock
        tools={DEFAULT_DOCK_TOOLS}
        defaultValue={tool}
        onValueChange={setTool}
        defaultEdge="left"
        onEdgeChange={setEdge}
        ariaLabel="Vertical design tools"
        className="h-80"
      />
    </div>
  );
}

const meta = preview.meta({
  ...title("navigation", "dock", "Widgets", "tool-dock"),
  component: ToolDock,
  tags: ["!autodocs"],
  args: {
    defaultEdge: "bottom",
    shortcuts: "scoped",
    ariaLabel: "Tools",
  } satisfies PlaygroundArgs,
  argTypes: {
    defaultEdge: {
      control: "inline-radio",
      options: ["bottom", "top", "left", "right"],
    },
    shortcuts: {
      control: "inline-radio",
      options: ["scoped", "global", "off"],
    },
    ariaLabel: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Tool Dock",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Widgets"
        subtitle="Interactive preview"
        title="ToolDock playground"
        description="Draggable 4-edge canvas toolbar with throw velocity snapping, sub-tool flyouts, scoped single-key shortcuts, and roving focus."
        specs={["data-slot=tool-dock", "4-edge docking", "sub-tool flyouts"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <ToolDock
          key={args.defaultEdge}
          defaultEdge={args.defaultEdge}
          shortcuts={args.shortcuts}
          ariaLabel={args.ariaLabel}
        />
      </Stage>

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <Stage
          category="Showcase"
          subtitle="Selection & sub-tool flyouts"
          title="Horizontal toolbar with Shapes flyout"
          description="Click tools to transition the shared active plate. Open the Shapes submenu to pick Rectangle, Ellipse, or Line and inspect the reported callbacks."
          specs={["onValueChange", "onEdgeChange", "menuitemradio"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <div data-testid="tool-dock-horizontal" className="w-full">
            <EdgeAwareToolDock initialEdge="bottom" />
          </div>
        </Stage>

        <Stage
          category="Showcase"
          subtitle="Vertical edge reflow"
          title="Side-docked toolbar with edge cycling"
          description="Starts on the left edge in vertical orientation. Press Enter or Space on the grip handle to cycle clockwise through all four canvas edges."
          specs={[
            "defaultEdge='left'",
            "aria-orientation='vertical'",
            "roving focus",
          ]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <div data-testid="tool-dock-vertical" className="w-full">
            <VerticalEdgeShowcase />
          </div>
        </Stage>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const horizontalContainer = canvas.getByTestId("tool-dock-horizontal");
    const hCanvas = within(horizontalContainer);

    const penButton = hCanvas.getByRole("button", { name: "Pen" });
    await userEvent.click(penButton);
    await waitFor(async () => {
      await expect(penButton).toHaveAttribute("aria-pressed", "true");
      await expect(
        horizontalContainer.querySelector('[data-slot="tool-dock"]'),
      ).toHaveAttribute("data-tool", "pen");
    });

    const moreShapes = hCanvas.getByRole("button", { name: "More shapes" });
    await userEvent.click(moreShapes);
    await waitFor(async () => {
      await expect(hCanvas.getByRole("menu")).toBeInTheDocument();
    });

    await userEvent.click(
      hCanvas.getByRole("menuitemradio", { name: /Ellipse/i }),
    );
    await waitFor(async () => {
      await expect(hCanvas.queryByRole("menu")).not.toBeInTheDocument();
      await expect(
        horizontalContainer.querySelector('[data-slot="tool-dock"]'),
      ).toHaveAttribute("data-tool", "ellipse");
    });
  },
});
