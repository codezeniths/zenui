import {
  Copy,
  Download,
  ExternalLink,
  Scissors,
  Share2,
  Trash2,
} from "lucide-react";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "../index";
import { Card } from "#components/panels/card";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

function DefaultMenu() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="w-full max-w-xs">
        <Card className="border-line bg-card hover:bg-section cursor-context-menu border-2 border-dashed p-8 text-center transition-colors">
          <Typography
            variant="label"
            className="text-foreground-emphasis block"
          >
            Right-Click Here
          </Typography>
          <Typography
            variant="caption"
            className="text-foreground-muted mt-1 block"
          >
            Opens the default context menu
          </Typography>
        </Card>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-56">
        <ContextMenuItem className="gap-2">
          <Copy aria-hidden="true" className="size-4" />
          <Typography as="span">Copy</Typography>
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem className="gap-2">
          <Scissors aria-hidden="true" className="size-4" />
          <Typography as="span">Cut</Typography>
          <ContextMenuShortcut>⌘X</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem className="gap-2">
          <Download aria-hidden="true" className="size-4" />
          <Typography as="span">Download</Typography>
          <ContextMenuShortcut>⌘S</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem className="text-destructive-ink focus:text-destructive-ink gap-2">
          <Trash2 aria-hidden="true" className="size-4" />
          <Typography as="span">Delete</Typography>
          <ContextMenuShortcut>⌫</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

function SubmenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="w-full max-w-xs">
        <Card className="border-line bg-card hover:bg-section cursor-context-menu border-2 border-dashed p-8 text-center transition-colors">
          <Typography
            variant="label"
            className="text-foreground-emphasis block"
          >
            Right-Click Inside
          </Typography>
          <Typography
            variant="caption"
            className="text-foreground-muted mt-1 block"
          >
            Opens cascading submenu structure
          </Typography>
        </Card>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-56">
        <ContextMenuItem className="gap-2">
          <Copy aria-hidden="true" className="size-4" />
          <Typography as="span">Copy Link</Typography>
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem className="gap-2">
          <Scissors aria-hidden="true" className="size-4" />
          <Typography as="span">Cut Item</Typography>
          <ContextMenuShortcut>⌘X</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuSub>
          <ContextMenuSubTrigger className="gap-2">
            <Share2 aria-hidden="true" className="size-4" />
            <Typography as="span">Share</Typography>
          </ContextMenuSubTrigger>
          <ContextMenuSubContent className="w-48">
            <ContextMenuItem className="gap-2">
              <ExternalLink aria-hidden="true" className="size-4" />
              <Typography as="span">Open in New Tab</Typography>
            </ContextMenuItem>
            <ContextMenuItem>Export Markdown</ContextMenuItem>
            <ContextMenuItem>Copy Permalink</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuItem className="text-destructive-ink focus:text-destructive-ink gap-2">
          <Trash2 aria-hidden="true" className="size-4" />
          <Typography as="span">Delete Item</Typography>
          <ContextMenuShortcut>⌫</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

const meta = preview.meta({
  ...title("navigation", "context-menu", "Base"),
  component: ContextMenu,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Default right-click menu"
      title="ContextMenu playground"
      description="Pointer-anchored contextual menu built on Radix UI ContextMenu with keyboard shortcuts, separators, and submenus."
      specs={["right-click trigger", "shortcuts", "destructive item"]}
      surface="ambient"
      height="medium"
    >
      <DefaultMenu />
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <Stage
        category="Variants"
        subtitle="Default actions"
        title="Default Context Menu"
        description="Single-level right-click menu with icon items, keyboard shortcut hints, and a separated destructive action."
        specs={[
          "ContextMenuItem",
          "ContextMenuShortcut",
          "ContextMenuSeparator",
        ]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex justify-center py-4">
          <DefaultMenu />
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Cascading submenus"
        title="Context Menu with Cascading Submenus"
        description="Right-click the target below and hover or arrow-key over Share to reveal nested submenu actions."
        specs={[
          "ContextMenuSub",
          "ContextMenuSubTrigger",
          "ContextMenuSubContent",
        ]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex justify-center py-4">
          <SubmenuDemo />
        </div>
      </Stage>
    </div>
  ),
});
