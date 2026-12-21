import {
  Compass,
  FileCode2,
  FolderOpen,
  MessageSquare,
  Settings,
  Terminal,
} from "lucide-react";
import { useState } from "react";

import { Dock, DockItem } from "../index";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

const DOCK_ITEMS = [
  {
    id: "explorer",
    label: "Explorer",
    summary: "Browse project files and folders.",
    icon: FolderOpen,
    surfaceClass: "bg-section",
  },
  {
    id: "editor",
    label: "Editor",
    summary: "Inspect and edit active documents.",
    icon: FileCode2,
    surfaceClass: "bg-card",
  },
  {
    id: "terminal",
    label: "Terminal",
    summary: "Run local scripts and inspect logs.",
    icon: Terminal,
    surfaceClass: "bg-inset",
  },
  {
    id: "messages",
    label: "Notes",
    summary: "Review pinned comments and threads.",
    icon: MessageSquare,
    surfaceClass: "bg-primary-subtle",
  },
  {
    id: "compass",
    label: "Overview",
    summary: "Navigate between workspace views.",
    icon: Compass,
    surfaceClass: "bg-section-inset",
  },
  {
    id: "settings",
    label: "Settings",
    summary: "Adjust shortcuts and appearance.",
    icon: Settings,
    surfaceClass: "bg-card-inset",
  },
] as const;

function InteractiveDockPanel({
  orientation,
}: {
  orientation: "horizontal" | "vertical";
}) {
  const [activeId, setActiveId] = useState<string>("editor");
  const activeItem =
    DOCK_ITEMS.find((item) => item.id === activeId) ?? DOCK_ITEMS[0];
  const ActiveIcon = activeItem.icon;

  return (
    <div
      className={cn(
        "border-line flex w-full items-center justify-between gap-6 rounded-2xl border p-6 transition-colors duration-300",
        activeItem.surfaceClass,
        orientation === "horizontal"
          ? "min-h-56 flex-col"
          : "min-h-80 flex-row",
      )}
    >
      <div
        className={cn(
          "flex flex-1 flex-col items-center justify-center gap-2 text-center",
          orientation === "vertical" && "px-4",
        )}
      >
        <div className="border-line bg-primary-subtle text-primary-ink flex size-11 items-center justify-center rounded-full border">
          <ActiveIcon aria-hidden="true" className="size-5" />
        </div>
        <Typography variant="label" className="text-foreground-emphasis">
          {activeItem.label}
        </Typography>
        <Typography variant="caption" className="text-foreground-muted">
          {activeItem.summary}
        </Typography>
      </div>

      <Dock orientation={orientation}>
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activeId;
          return (
            <Button
              key={item.id}
              asChild
              variant="unstyled"
              size="unstyled"
              type="button"
              aria-label={item.label}
              aria-pressed={isActive}
              onClick={() => setActiveId(item.id)}
            >
              <DockItem active={isActive}>
                <Icon aria-hidden="true" className="size-5" />
              </DockItem>
            </Button>
          );
        })}
      </Dock>
    </div>
  );
}

const meta = preview.meta({
  ...title("navigation", "dock", "Base"),
  component: Dock,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Swappable active state"
      title="Dock playground"
      description="Compact navigation dock with fully rounded active indicators. Click any icon to swap the active view and shift the subtle canvas state."
      specs={["rounded-full active", "horizontal", "interactive state"]}
      surface="ambient"
      height="medium"
    >
      <div className="w-full max-w-2xl">
        <InteractiveDockPanel orientation="horizontal" />
      </div>
    </Stage>
  ),
});

export const Orientations = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <Stage
        category="Orientations"
        subtitle="Horizontal dock"
        title="Horizontal Dock"
        description="Bottom-aligned horizontal toolbar with its own independent selection state and background preview."
        specs={["orientation='horizontal'", "independent state"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <InteractiveDockPanel orientation="horizontal" />
      </Stage>

      <Stage
        category="Orientations"
        subtitle="Vertical dock"
        title="Vertical Dock"
        description="Sidebar-aligned vertical toolbar with its own independent selection state so changing one never affects the other."
        specs={["orientation='vertical'", "independent state"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <InteractiveDockPanel orientation="vertical" />
      </Stage>
    </div>
  ),
});
