import {
  ChevronDown,
  Copy,
  ExternalLink,
  Settings,
  Share2,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useState } from "react";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../index";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

function ActionsDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="md" className="gap-2">
          <Typography as="span">Actions</Typography>
          <ChevronDown
            aria-hidden="true"
            className="text-foreground-muted size-4"
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Project Options</DropdownMenuLabel>
        <DropdownMenuItem className="gap-2">
          <Sparkles aria-hidden="true" className="text-primary-ink size-4" />
          <Typography as="span">Duplicate</Typography>
          <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem className="gap-2">
          <Copy aria-hidden="true" className="text-foreground-muted size-4" />
          <Typography as="span">Copy Link</Typography>
          <DropdownMenuShortcut>⌘L</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem className="gap-2">
          <Settings
            aria-hidden="true"
            className="text-foreground-muted size-4"
          />
          <Typography as="span">Settings</Typography>
          <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive-ink focus:text-destructive-ink gap-2">
          <Trash2 aria-hidden="true" className="size-4" />
          <Typography as="span">Delete Project</Typography>
          <DropdownMenuShortcut>⌫</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SelectionsDropdown() {
  const [showGrid, setShowGrid] = useState(true);
  const [showRulers, setShowRulers] = useState(false);
  const [density, setDensity] = useState("comfortable");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="md" className="gap-2">
          <Typography as="span">View Options</Typography>
          <ChevronDown
            aria-hidden="true"
            className="text-foreground-muted size-4"
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Visibility</DropdownMenuLabel>
        <DropdownMenuCheckboxItem
          checked={showGrid}
          onCheckedChange={setShowGrid}
        >
          Show Grid
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={showRulers}
          onCheckedChange={setShowRulers}
        >
          Show Rulers
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Density</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={density} onValueChange={setDensity}>
          <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="comfortable">
            Comfortable
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="spacious">
            Spacious
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SubmenuDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="md" className="gap-2">
          <Typography as="span">More Options</Typography>
          <ChevronDown
            aria-hidden="true"
            className="text-foreground-muted size-4"
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem className="gap-2">
          <Copy aria-hidden="true" className="size-4" />
          <Typography as="span">Copy URL</Typography>
          <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger className="gap-2">
            <Share2 aria-hidden="true" className="size-4" />
            <Typography as="span">Share</Typography>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-48">
            <DropdownMenuItem className="gap-2">
              <ExternalLink aria-hidden="true" className="size-4" />
              <Typography as="span">Open Preview</Typography>
            </DropdownMenuItem>
            <DropdownMenuItem>Export JSON</DropdownMenuItem>
            <DropdownMenuItem>Export CSV</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive-ink focus:text-destructive-ink gap-2">
          <Trash2 aria-hidden="true" className="size-4" />
          <Typography as="span">Archive</Typography>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const meta = preview.meta({
  ...title("navigation", "dropdown-menu", "Base"),
  component: DropdownMenu,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Default actions menu"
      title="DropdownMenu playground"
      description="Floating action menu built on Radix UI DropdownMenu with keyboard navigation, labels, shortcut hints, checkboxes, radios, and submenus."
      specs={["Radix Primitive", "shortcuts", "checkboxes & radios"]}
      surface="ambient"
      height="medium"
    >
      <ActionsDropdown />
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <Stage
        category="Variants"
        subtitle="Actions"
        title="Standard Actions Menu"
        description="Labeled action list with icons, keyboard shortcuts, separator, and destructive item."
        specs={[
          "DropdownMenuItem",
          "DropdownMenuLabel",
          "DropdownMenuShortcut",
        ]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex justify-center py-6">
          <ActionsDropdown />
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="State toggles"
        title="Checkbox & Radio Items"
        description="Toggle boolean preferences and mutually exclusive options directly inside the menu."
        specs={["DropdownMenuCheckboxItem", "DropdownMenuRadioGroup"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex justify-center py-6">
          <SelectionsDropdown />
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Nested menus"
        title="Cascading Submenus"
        description="Hover or press Right Arrow on Share to open a secondary submenu."
        specs={[
          "DropdownMenuSub",
          "DropdownMenuSubTrigger",
          "DropdownMenuSubContent",
        ]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex justify-center py-6">
          <SubmenuDropdown />
        </div>
      </Stage>
    </div>
  ),
});
