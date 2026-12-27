import {
  Compass,
  FolderOpen,
  Home,
  MessageSquare,
  Settings,
  Terminal,
} from "lucide-react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { FloatingDock, type FloatingDockItem } from "../widgets/floating-dock";
import { ToolDock } from "../widgets/tool-dock";

const GALLERY_ITEMS: FloatingDockItem[] = [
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

const meta = preview.meta({
  ...title("navigation", "dock", "Widgets"),
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Widgets"
      subtitle="Interactive dock compositions"
      title="Dock widgets gallery"
      description="Pointer-magnified navigation dock and draggable four-edge canvas tool dock built with semantic tokens and reduced-motion support."
      specs={["FloatingDock", "ToolDock", "spring physics", "keyboard flow"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Matrix columns={1}>
        <Card variant="elevated">
          <CardContent className="flex flex-col gap-4 py-6">
            <div className="flex w-full items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                FloatingDock
              </Typography>
              <Badge variant="tint" color="primary" size="xs">
                floating-dock
              </Badge>
            </div>
            <div className="border-line bg-section flex min-h-36 w-full items-end justify-center rounded-xl border p-6">
              <FloatingDock items={GALLERY_ITEMS} />
            </div>
            <Typography variant="caption" color="muted">
              Spring-magnified launcher bar with horizontal/vertical layouts,
              tooltip positioning, and mobile collapse drawer.
            </Typography>
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardContent className="flex flex-col gap-4 py-6">
            <div className="flex w-full items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                ToolDock
              </Typography>
              <Badge variant="tint" color="primary" size="xs">
                tool-dock
              </Badge>
            </div>
            <ToolDock className="h-64" />
            <Typography variant="caption" color="muted">
              Draggable 4-edge canvas toolbar with throw velocity docking,
              orientation reflow, sub-tool flyouts, and roving focus.
            </Typography>
          </CardContent>
        </Card>
      </Matrix>
    </Stage>
  ),
});
