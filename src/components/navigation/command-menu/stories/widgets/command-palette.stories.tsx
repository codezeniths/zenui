import { expect, userEvent, waitFor, within } from "storybook/test";
import {
  FileText,
  FolderGit2,
  Plus,
  Search,
  Settings,
  Terminal,
  User,
} from "lucide-react";
import { useState } from "react";

import { Kbd, Typography } from "#components/primitives/typography";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { fixtures } from "#storybook/fixtures";
import preview from "#.storybook/preview";
import { Stage } from "#storybook/kit";
import { title } from "#storybook/title";

import {
  CommandMenuGroup,
  CommandMenuItem,
  CommandMenuSeparator,
  CommandMenuShortcut,
} from "../../index";
import {
  CommandPalette,
  type CommandPaletteItem,
} from "../../widgets/command-palette";

const PALETTE_ITEMS: CommandPaletteItem[] = [
  {
    id: "save-changes",
    label: fixtures.actions.save,
    category: "Actions",
    shortcut: "⌘S",
    keywords: ["persist", "store"],
    icon: <Plus aria-hidden="true" className="size-4" />,
  },
  {
    id: "open-report",
    label: fixtures.report.title,
    category: "Documents",
    shortcut: "⌘R",
    keywords: ["summary", "review"],
    icon: <FileText aria-hidden="true" className="size-4" />,
  },
  {
    id: "switch-project",
    label: "Switch project",
    category: "Navigation",
    shortcut: "⌘P",
    keywords: ["workspace", "folder"],
    icon: <FolderGit2 aria-hidden="true" className="size-4" />,
  },
  {
    id: "open-terminal",
    label: "Open terminal",
    category: "Navigation",
    shortcut: "⌘`",
    keywords: ["shell", "console"],
    icon: <Terminal aria-hidden="true" className="size-4" />,
  },
  {
    id: "view-profile",
    label: `Profile (${fixtures.person.name})`,
    category: "Workspace",
    shortcut: "⌘U",
    keywords: ["account", "member"],
    icon: <User aria-hidden="true" className="size-4" />,
  },
  {
    id: "open-settings",
    label: "Workspace preferences",
    category: "Workspace",
    shortcut: "⌘,",
    keywords: ["config", "options"],
    icon: <Settings aria-hidden="true" className="size-4" />,
  },
  {
    id: "locked-action",
    label: "Export audit archive",
    category: "Actions",
    disabled: true,
    icon: <FileText aria-hidden="true" className="size-4" />,
  },
];

interface PlaygroundArgs {
  placeholder: string;
  emptyMessage: string;
  title: string;
  description: string;
  showShortcuts: boolean;
  showIcons: boolean;
}

function PlaygroundPreview(args: PlaygroundArgs) {
  const [open, setOpen] = useState(false);
  const [lastAction, setLastAction] = useState("None");

  const items = PALETTE_ITEMS.map((item) => ({
    ...item,
    shortcut: args.showShortcuts ? item.shortcut : undefined,
    icon: args.showIcons ? item.icon : undefined,
    onSelect: () => setLastAction(item.label),
  }));

  return (
    <div className="flex flex-col items-center gap-4 py-6">
      <Button variant="primary" size="lg" onClick={() => setOpen(true)}>
        <Search aria-hidden="true" className="size-4" />
        <Typography as="span">Launch Command Palette</Typography>
        <Kbd className="border-line bg-primary-emphasis text-primary-foreground text-kbd rounded border px-1.5 py-0.5 font-mono">
          ⌘K
        </Kbd>
      </Button>
      <div className="flex items-center gap-2">
        <Typography variant="caption" color="muted">
          Last executed:
        </Typography>
        <Badge variant="tint" color="info" size="xs">
          {lastAction}
        </Badge>
      </div>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        items={items}
        placeholder={args.placeholder}
        emptyMessage={args.emptyMessage}
        title={args.title}
        description={args.description}
      />
    </div>
  );
}

function QuickLaunchShowcase() {
  const [open, setOpen] = useState(false);
  const [lastAction, setLastAction] = useState("Ready");

  const items = PALETTE_ITEMS.slice(0, 4).map((item) => ({
    ...item,
    onSelect: () => setLastAction(item.label),
  }));

  return (
    <div className="border-line bg-section flex w-full flex-col items-center justify-center gap-4 rounded-xl border p-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="primary" onClick={() => setOpen(true)}>
          <Search aria-hidden="true" className="size-4" />
          <Typography as="span">Open Palette</Typography>
        </Button>
        <Badge variant="tint" color="success" size="sm">
          Last: {lastAction}
        </Badge>
      </div>
      <Typography variant="caption" color="muted">
        Trigger the modal palette to search grouped commands or press Escape to
        close.
      </Typography>
      <CommandPalette open={open} onOpenChange={setOpen} items={items} />
    </div>
  );
}

function EmptyAndCustomChildrenShowcase() {
  const [openEmpty, setOpenEmpty] = useState(false);
  const [openCustom, setOpenCustom] = useState(false);
  const [selected, setSelected] = useState("None");

  return (
    <div className="border-line bg-section flex w-full flex-wrap items-center justify-center gap-4 rounded-xl border p-6">
      <Button variant="outline" onClick={() => setOpenEmpty(true)}>
        <Typography as="span">Inspect Empty State</Typography>
      </Button>
      <Button variant="outline" onClick={() => setOpenCustom(true)}>
        <Typography as="span">Custom Group Children</Typography>
      </Button>
      <Badge variant="tint" color="primary" size="sm">
        Selected: {selected}
      </Badge>

      <CommandPalette
        open={openEmpty}
        onOpenChange={setOpenEmpty}
        items={[]}
        emptyMessage="No commands match your search."
        placeholder="Type anything to verify empty state..."
      />

      <CommandPalette
        open={openCustom}
        onOpenChange={setOpenCustom}
        title="Custom Command Groups"
        description="Compose CommandMenu primitives inside CommandPalette."
      >
        <CommandMenuGroup heading="Primary">
          <CommandMenuItem
            onSelect={() => {
              setSelected(fixtures.actions.confirm);
              setOpenCustom(false);
            }}
          >
            <Plus aria-hidden="true" className="size-4" />
            <Typography as="span">{fixtures.actions.confirm}</Typography>
            <CommandMenuShortcut>⌘↵</CommandMenuShortcut>
          </CommandMenuItem>
        </CommandMenuGroup>
        <CommandMenuSeparator />
        <CommandMenuGroup heading="Account">
          <CommandMenuItem
            onSelect={() => {
              setSelected(fixtures.person.name);
              setOpenCustom(false);
            }}
          >
            <User aria-hidden="true" className="size-4" />
            <Typography as="span">{fixtures.person.name}</Typography>
          </CommandMenuItem>
        </CommandMenuGroup>
      </CommandPalette>
    </div>
  );
}

const meta = preview.type<{ args: PlaygroundArgs }>().meta({
  ...title("navigation", "command-menu", "Widgets", "command-palette"),
  component: CommandPalette,
  tags: ["!autodocs"],
  args: {
    placeholder: "Search commands, actions, or jump to route...",
    emptyMessage: "No matching actions found.",
    title: "Command Palette",
    description: "Search through commands and shortcuts.",
    showShortcuts: true,
    showIcons: true,
  } satisfies PlaygroundArgs,
  argTypes: {
    placeholder: { control: "text" },
    emptyMessage: { control: "text" },
    title: { control: "text" },
    description: { control: "text" },
    showShortcuts: { control: "boolean" },
    showIcons: { control: "boolean" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Command Palette",
  args: {
    open: false,
    onOpenChange: () => {},
  },
  parameters: { controls: { exclude: ["open", "onOpenChange", "items"] } },
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Widgets"
        subtitle="Interactive preview"
        title="CommandPalette playground"
        description="Modal command launcher composing Dialog and CommandMenu with category grouping, keyboard shortcuts, and screen-reader labels."
        specs={["data-slot=command-palette", "grouped items", "shortcuts"]}
        surface="ambient"
        height="medium"
      >
        <PlaygroundPreview {...args} />
      </Stage>

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <Stage
          category="Showcase"
          subtitle="Open, filter, and execute"
          title="Grouped search palette"
          description="Opens a modal command palette with category headings, shortcut hints, and disabled items. Search filters live and selection closes the dialog."
          specs={["open/closed", "search filtering", "shortcuts"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <QuickLaunchShowcase />
        </Stage>

        <Stage
          category="Showcase"
          subtitle="Empty & custom composition"
          title="Empty state and nested command groups"
          description="When items are omitted, CommandPalette renders custom CommandMenuGroup and CommandMenuSeparator children and falls back cleanly to emptyMessage."
          specs={["emptyMessage", "children", "CommandMenuSeparator"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <EmptyAndCustomChildrenShowcase />
        </Stage>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole("button", { name: /Open Palette/i }),
    );
    await waitFor(async () => {
      await expect(canvas.getByRole("dialog")).toBeInTheDocument();
    });

    const input = canvas.getByPlaceholderText(
      "Search commands, actions, or jump to route...",
    );
    await userEvent.type(input, "terminal");
    await waitFor(async () => {
      await expect(canvas.getByText("Open terminal")).toBeInTheDocument();
      await expect(
        canvas.queryByText(fixtures.report.title),
      ).not.toBeInTheDocument();
    });

    await userEvent.click(canvas.getByText("Open terminal"));
    await waitFor(async () => {
      await expect(canvas.queryByRole("dialog")).not.toBeInTheDocument();
      await expect(canvas.getByText("Last: Open terminal")).toBeInTheDocument();
    });
  },
});
