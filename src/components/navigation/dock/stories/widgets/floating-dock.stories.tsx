import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectStage,
  BackgroundEffectTabs,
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
import { useState } from "react";

import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import {
  type DockAlignment,
  type DockOrientation,
  type DockSpeed,
  type DockTooltipSide,
  FloatingDock,
  type FloatingDockItem,
} from "../../widgets/floating-dock";

const DOCK_ITEMS: FloatingDockItem[] = [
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
  { value: "horizontal", label: "Horizontal" },
  { value: "vertical", label: "Vertical" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: DockOrientation;
}>;

const HORIZONTAL_ALIGN_OPTIONS = [
  { value: "start", label: "Top" },
  { value: "center", label: "Center" },
  { value: "end", label: "Bottom" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: DockAlignment;
}>;

const VERTICAL_ALIGN_OPTIONS = [
  { value: "start", label: "Left" },
  { value: "center", label: "Center" },
  { value: "end", label: "Right" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: DockAlignment;
}>;

const TOOLTIP_OPTIONS = [
  { value: "top", label: "Top" },
  { value: "bottom", label: "Bottom" },
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: DockTooltipSide;
}>;

const SPEED_OPTIONS = [
  { value: "fast", label: "Fast" },
  { value: "balanced", label: "Balanced" },
  { value: "slow", label: "Slow" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: DockSpeed;
}>;

function resolveAnchorClasses(
  orientation: DockOrientation,
  align: DockAlignment,
): string {
  if (orientation === "vertical") {
    if (align === "start") return "items-center justify-start";
    if (align === "end") return "items-center justify-end";
    return "items-center justify-center";
  }
  if (align === "start") return "items-start justify-center";
  if (align === "end") return "items-end justify-center";
  return "items-center justify-center";
}

function FloatingDockWorkbench() {
  const [orientation, setOrientation] = useState<DockOrientation>("horizontal");
  const [align, setAlign] = useState<DockAlignment>("end");
  const [tooltipSide, setTooltipSide] = useState<DockTooltipSide>("top");
  const [speed, setSpeed] = useState<DockSpeed>("balanced");

  const handleOrientationChange = (next: DockOrientation) => {
    setOrientation(next);
    if (next === "vertical") {
      setAlign("start");
      setTooltipSide("right");
    } else {
      setAlign("end");
      setTooltipSide("top");
    }
  };

  const handleAlignChange = (next: DockAlignment) => {
    setAlign(next);
    if (orientation === "vertical") {
      setTooltipSide(next === "end" ? "left" : "right");
    } else {
      setTooltipSide(next === "start" ? "bottom" : "top");
    }
  };

  const alignOptions =
    orientation === "vertical"
      ? VERTICAL_ALIGN_OPTIONS
      : HORIZONTAL_ALIGN_OPTIONS;

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-12"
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
            label="Align"
            value={align}
            options={alignOptions}
            onValueChange={handleAlignChange}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Tooltip side"
            value={tooltipSide}
            options={TOOLTIP_OPTIONS}
            onValueChange={setTooltipSide}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Speed"
            value={speed}
            options={SPEED_OPTIONS}
            onValueChange={setSpeed}
          />
        </>
      }
    >
      <div
        className={cn(
          "flex min-h-96 w-full flex-1",
          resolveAnchorClasses(orientation, align),
        )}
      >
        <FloatingDock
          items={DOCK_ITEMS}
          orientation={orientation}
          align={align}
          tooltipSide={tooltipSide}
          speed={speed}
        />
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("navigation", "dock", "Widgets", "floating-dock"),
  component: FloatingDock,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Floating Dock",
  render: () => <FloatingDockWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const dock = canvasElement.querySelector('[data-slot="floating-dock"]');
    await expect(dock).toHaveAttribute("data-orientation", "horizontal");
    await expect(dock).toHaveAttribute("data-speed", "balanced");

    const homeLink = canvas.getByRole("link", { name: "Home" });
    await userEvent.hover(homeLink);
    await waitFor(async () => {
      await expect(canvas.getByText("Home")).toBeInTheDocument();
    });
    await userEvent.unhover(homeLink);

    await userEvent.click(canvas.getByRole("tab", { name: "Vertical" }));
    await waitFor(async () => {
      await expect(dock).toHaveAttribute("data-orientation", "vertical");
      await expect(dock).toHaveAttribute("data-align", "start");
    });

    await userEvent.click(canvas.getByRole("tab", { name: "Slow" }));
    await waitFor(async () => {
      await expect(dock).toHaveAttribute("data-speed", "slow");
    });
  },
});
