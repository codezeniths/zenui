import { expect, userEvent, waitFor, within } from "storybook/test";
import { RotateCcw } from "lucide-react";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  DEFAULT_DOCK_TOOLS,
  type DockEdge,
  ToolDock,
} from "../../widgets/tool-dock";

type ShortcutMode = "scoped" | "global" | "off";

const EDGE_OPTIONS = [
  { value: "bottom", label: "Bottom" },
  { value: "top", label: "Top" },
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
] as const satisfies ReadonlyArray<{ value: DockEdge; label: string }>;

const SHORTCUT_OPTIONS = [
  { value: "scoped", label: "Scoped" },
  { value: "global", label: "Global" },
  { value: "off", label: "Off" },
] as const satisfies ReadonlyArray<{ value: ShortcutMode; label: string }>;

function ToolDockWorkbench() {
  const [edge, setEdge] = useState<DockEdge>("bottom");
  const [tool, setTool] = useState("select");
  const [shortcuts, setShortcuts] = useState<ShortcutMode>("scoped");
  const [round, setRound] = useState(0);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="min-h-96 p-4 sm:p-8"
      controls={
        <>
          <BackgroundEffectTabs<DockEdge>
            label="Edge"
            value={edge}
            options={EDGE_OPTIONS}
            onValueChange={setEdge}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<ShortcutMode>
            label="Shortcuts"
            value={shortcuts}
            options={SHORTCUT_OPTIONS}
            onValueChange={setShortcuts}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Status">
            <Badge variant="tint" color="primary" size="xs">
              tool: {tool}
            </Badge>
            <Badge variant="tint" color="info" size="xs">
              edge: {edge}
            </Badge>
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={() => {
                setEdge("bottom");
                setTool("select");
                setRound((prev) => prev + 1);
              }}
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Reset dock
            </Button>
          </BackgroundEffectField>
        </>
      }
    >
      <div className="flex w-full max-w-5xl flex-col gap-3">
        <ToolDock
          key={round}
          tools={DEFAULT_DOCK_TOOLS}
          value={tool}
          onValueChange={setTool}
          edge={edge}
          onEdgeChange={setEdge}
          shortcuts={shortcuts}
          ariaLabel="Design tools"
          className="h-96 w-full"
        />
        <Typography
          as="span"
          variant="fineprint"
          color="muted"
          className="text-center"
        >
          Drag the grip handle to flick between edges, or focus it and press
          Enter/Space to cycle clockwise.
        </Typography>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("navigation", "dock", "Widgets", "tool-dock"),
  component: ToolDock,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Tool Dock",
  render: () => <ToolDockWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const penButton = canvas.getByRole("button", { name: "Pen" });
    await userEvent.click(penButton);
    await waitFor(async () => {
      await expect(penButton).toHaveAttribute("aria-pressed", "true");
      await expect(
        canvasElement.querySelector('[data-slot="tool-dock"]'),
      ).toHaveAttribute("data-tool", "pen");
    });

    await userEvent.click(canvas.getByRole("tab", { name: "Left" }));
    await waitFor(async () => {
      await expect(canvasElement.querySelector("[data-edge]")).toHaveAttribute(
        "data-edge",
        "left",
      );
    });
  },
});
