import {
  Compass,
  FolderOpen,
  Home,
  MessageSquare,
  Settings,
  Terminal,
} from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Stage } from "#storybook/kit";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  type DockAlignment,
  type DockOrientation,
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

interface PlaygroundArgs {
  orientation: DockOrientation;
  tooltipSide: DockTooltipSide;
  align: DockAlignment;
}

const meta = preview.meta({
  ...title("navigation", "dock", "Widgets", "floating-dock"),
  component: FloatingDock,
  tags: ["autodocs"],
  args: {
    orientation: "horizontal",
    tooltipSide: "top",
    align: "end",
  } satisfies PlaygroundArgs,
  argTypes: {
    orientation: {
      control: "inline-radio",
      options: ["horizontal", "vertical"],
    },
    tooltipSide: {
      control: "select",
      options: ["top", "bottom", "left", "right"],
    },
    align: {
      control: "inline-radio",
      options: ["start", "center", "end"],
    },
  },
});

export default meta;

export const Playground = meta.story({
  args: {
    items: DOCK_ITEMS,
  },
  parameters: { controls: { exclude: ["items"] } },
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="Interactive preview"
      title="FloatingDock playground"
      description="Spring-driven magnification dock honoring prefers-reduced-motion. Move the pointer across icons to scale neighbors smoothly or toggle controls to inspect orientation and tooltip placement."
      specs={["data-slot=floating-dock", "spring magnification", "responsive"]}
      surface="ambient"
      height="medium"
    >
      <div className="flex min-h-48 w-full items-center justify-center p-6">
        <FloatingDock
          items={args.items}
          orientation={args.orientation}
          tooltipSide={args.tooltipSide}
          align={args.align}
        />
      </div>
    </Stage>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <Stage
        category="Showcase"
        subtitle="Horizontal & vertical layouts"
        title="Orientation modes"
        description="Compare the horizontal bottom-anchored bar and the vertical sidebar rail. Each instance isolates its own motion value and spring physics."
        specs={["orientation='horizontal'", "orientation='vertical'"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div
          data-testid="dock-orientations"
          className="border-line bg-section grid w-full grid-cols-1 gap-6 rounded-xl border p-6 md:grid-cols-2"
        >
          <div className="flex min-h-56 flex-col items-center justify-between gap-4">
            <Badge variant="tint" color="primary" size="xs">
              Horizontal (align=end)
            </Badge>
            <FloatingDock
              items={DOCK_ITEMS}
              orientation="horizontal"
              align="end"
              tooltipSide="top"
              desktopClassName="flex md:flex"
              mobileClassName="hidden md:hidden"
            />
          </div>

          <div className="flex min-h-80 flex-col items-center justify-between gap-4">
            <Badge variant="tint" color="info" size="xs">
              Vertical (align=center)
            </Badge>
            <FloatingDock
              items={DOCK_ITEMS.slice(0, 4)}
              orientation="vertical"
              align="center"
              tooltipSide="right"
              desktopClassName="flex md:flex"
              mobileClassName="hidden md:hidden"
            />
          </div>
        </div>
      </Stage>

      <Stage
        category="Showcase"
        subtitle="Cross-axis alignment & tooltip side"
        title="Top and center tooltip placements"
        description="Align icons to start or center and project tooltips away from surrounding chrome using semantic popover surfaces."
        specs={["align='start'", "tooltipSide='bottom'", "z-tooltip"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="border-line bg-section flex min-h-44 w-full flex-col items-center justify-center gap-6 rounded-xl border p-8">
          <FloatingDock
            items={DOCK_ITEMS.slice(0, 5)}
            orientation="horizontal"
            align="start"
            tooltipSide="bottom"
            desktopClassName="flex md:flex"
            mobileClassName="hidden md:hidden"
          />
          <Typography variant="caption" color="muted">
            Hover or tab onto an icon to preview the bottom-anchored tooltip.
          </Typography>
        </div>
      </Stage>

      <Stage
        category="Showcase"
        subtitle="Mobile collapse drawer"
        title="Responsive compact trigger"
        description="On compact viewports, FloatingDock collapses into a single trigger button that expands an animated vertical stack of navigation links."
        specs={["aria-expanded", "unique layoutId", "mobile collapse"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div
          data-testid="dock-mobile-stage"
          className="border-line bg-section flex min-h-72 w-full flex-col items-center justify-end gap-4 rounded-xl border p-8"
        >
          <FloatingDock
            items={DOCK_ITEMS.slice(0, 4)}
            orientation="horizontal"
            desktopClassName="hidden md:hidden"
            mobileClassName="block md:block"
          />
          <Typography variant="caption" color="muted">
            Click the circular dock toggle to expand or collapse navigation
            items.
          </Typography>
        </div>
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const orientations = within(canvas.getByTestId("dock-orientations"));
    const homeLink = orientations.getAllByRole("link", { name: "Home" })[0];
    if (!homeLink) {
      throw new Error("Expected Home link in orientation showcase");
    }

    await userEvent.hover(homeLink);
    await waitFor(async () => {
      await expect(orientations.getByText("Home")).toBeInTheDocument();
    });
    await userEvent.unhover(homeLink);

    const mobileStage = within(canvas.getByTestId("dock-mobile-stage"));
    const toggle = mobileStage.getByRole("button", {
      name: "Toggle Navigation Dock",
    });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(toggle);
    await waitFor(async () => {
      await expect(toggle).toHaveAttribute("aria-expanded", "true");
      await expect(
        mobileStage.getByRole("link", { name: "Terminal" }),
      ).toBeInTheDocument();
    });
  },
});
