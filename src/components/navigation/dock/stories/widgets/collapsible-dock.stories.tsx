import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import {
  Compass,
  FolderOpen,
  Home,
  MessageSquare,
  Settings,
  Terminal,
} from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { useEffect, useRef, useState } from "react";

import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import {
  CollapsibleDock,
  type CollapsibleDockExpandSide,
  type CollapsibleDockItem,
} from "../../widgets/collapsible-dock";
import type { DockOrientation, DockSpeed } from "../../widgets/floating-dock";

const DOCK_ITEMS: CollapsibleDockItem[] = [
  {
    title: "Home",
    href: "#home",
    icon: <Home aria-hidden="true" className="size-full" />,
  },
  {
    title: "Files",
    href: "#files",
    icon: <FolderOpen aria-hidden="true" className="size-full" />,
  },
  {
    title: "Overview",
    href: "#overview",
    icon: <Compass aria-hidden="true" className="size-full" />,
  },
  {
    title: "Terminal",
    href: "#terminal",
    icon: <Terminal aria-hidden="true" className="size-full" />,
  },
  {
    title: "Notes",
    href: "#notes",
    icon: <MessageSquare aria-hidden="true" className="size-full" />,
  },
  {
    title: "Settings",
    href: "#settings",
    icon: <Settings aria-hidden="true" className="size-full" />,
  },
];

const ORIENTATION_OPTIONS = [
  { value: "vertical", label: "Vertical" },
  { value: "horizontal", label: "Horizontal" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: DockOrientation;
}>;

const EXPAND_OPTIONS = [
  { value: "top", label: "Top" },
  { value: "bottom", label: "Bottom" },
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: CollapsibleDockExpandSide;
}>;

const SPEED_OPTIONS = [
  { value: "fast", label: "Fast" },
  { value: "balanced", label: "Balanced" },
  { value: "slow", label: "Slow" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: DockSpeed;
}>;

function resolveAnchorClasses(expandSide: CollapsibleDockExpandSide): string {
  switch (expandSide) {
    case "bottom":
      return "items-start justify-center";
    case "left":
      return "items-center justify-end";
    case "right":
      return "items-center justify-start";
    default:
      return "items-end justify-center";
  }
}

function CollapsibleDockWorkbench() {
  const [orientation, setOrientation] = useState<DockOrientation>("vertical");
  const [expandSide, setExpandSide] =
    useState<CollapsibleDockExpandSide>("top");
  const [speed, setSpeed] = useState<DockSpeed>("balanced");
  const [open, setOpen] = useState(false);
  const replayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (replayTimerRef.current !== null) clearTimeout(replayTimerRef.current);
    },
    [],
  );

  const handleOrientationChange = (next: DockOrientation) => {
    setOrientation(next);
    setExpandSide(next === "horizontal" ? "right" : "top");
  };

  const handleSpeedChange = (next: DockSpeed) => {
    setSpeed(next);
    if (!open) return;
    if (replayTimerRef.current !== null) clearTimeout(replayTimerRef.current);
    setOpen(false);
    replayTimerRef.current = setTimeout(() => {
      replayTimerRef.current = null;
      setOpen(true);
    }, 260);
  };

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-14"
      controls={
        <>
          <BackgroundEffectTabs
            label="Orientation"
            value={orientation}
            options={ORIENTATION_OPTIONS}
            onValueChange={handleOrientationChange}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Expand side"
            value={expandSide}
            options={EXPAND_OPTIONS}
            onValueChange={setExpandSide}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Speed"
            value={speed}
            options={SPEED_OPTIONS}
            onValueChange={handleSpeedChange}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="State">
            <BackgroundEffectToggle pressed={open} onPressedChange={setOpen}>
              Expanded
            </BackgroundEffectToggle>
          </BackgroundEffectField>
        </>
      }
    >
      <div
        className={cn(
          "flex min-h-96 w-full flex-1",
          resolveAnchorClasses(expandSide),
        )}
      >
        <CollapsibleDock
          items={DOCK_ITEMS}
          orientation={orientation}
          expandSide={expandSide}
          speed={speed}
          open={open}
          onOpenChange={setOpen}
        />
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("navigation", "dock", "Widgets", "collapsible-dock"),
  component: CollapsibleDock,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Collapsible Dock",
  render: () => <CollapsibleDockWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const dock = canvasElement.querySelector('[data-slot="collapsible-dock"]');
    const toggle = canvas.getByRole("button", {
      name: "Toggle Navigation Dock",
    });

    await expect(dock).toHaveAttribute("data-open", "false");
    await userEvent.click(toggle);
    await waitFor(async () => {
      await expect(dock).toHaveAttribute("data-open", "true");
      await expect(
        canvas.getByRole("link", { name: "Terminal" }),
      ).toBeInTheDocument();
    });

    await userEvent.keyboard("{Escape}");
    await waitFor(async () => {
      await expect(dock).toHaveAttribute("data-open", "false");
    });

    await userEvent.click(canvas.getByRole("tab", { name: "Horizontal" }));
    await waitFor(async () => {
      await expect(dock).toHaveAttribute("data-orientation", "horizontal");
      await expect(dock).toHaveAttribute("data-expand-side", "right");
    });
  },
});
