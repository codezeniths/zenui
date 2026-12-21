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

import {
  CommandMenu,
  CommandMenuDialog,
  CommandMenuEmpty,
  CommandMenuGroup,
  CommandMenuInput,
  CommandMenuItem,
  CommandMenuList,
  CommandMenuSeparator,
  CommandMenuShortcut,
} from "../index";
import { Button } from "#components/primitives/button";
import { Card } from "#components/panels/card";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

function InlineCommandPanel() {
  return (
    <Card className="border-line bg-card w-full max-w-lg overflow-hidden rounded-2xl border p-0">
      <CommandMenu className="border-0">
        <CommandMenuInput placeholder="Type a command or search..." />
        <CommandMenuList>
          <CommandMenuEmpty>No results found.</CommandMenuEmpty>
          <CommandMenuGroup heading="Suggestions">
            <CommandMenuItem>
              <Terminal
                aria-hidden="true"
                className="text-primary-ink mr-2 size-4"
              />
              <Typography as="span">Open Terminal</Typography>
              <CommandMenuShortcut>⌘`</CommandMenuShortcut>
            </CommandMenuItem>
            <CommandMenuItem>
              <FileText
                aria-hidden="true"
                className="text-secondary-ink mr-2 size-4"
              />
              <Typography as="span">Browse Documentation</Typography>
              <CommandMenuShortcut>⌘D</CommandMenuShortcut>
            </CommandMenuItem>
            <CommandMenuItem>
              <FolderGit2 aria-hidden="true" className="mr-2 size-4" />
              <Typography as="span">Switch Project</Typography>
              <CommandMenuShortcut>⌘P</CommandMenuShortcut>
            </CommandMenuItem>
          </CommandMenuGroup>
          <CommandMenuSeparator />
          <CommandMenuGroup heading="Settings">
            <CommandMenuItem>
              <Settings aria-hidden="true" className="mr-2 size-4" />
              <Typography as="span">Preferences</Typography>
              <CommandMenuShortcut>⌘,</CommandMenuShortcut>
            </CommandMenuItem>
            <CommandMenuItem>
              <User aria-hidden="true" className="mr-2 size-4" />
              <Typography as="span">Account Profile</Typography>
            </CommandMenuItem>
          </CommandMenuGroup>
        </CommandMenuList>
      </CommandMenu>
    </Card>
  );
}

function DialogCommandPreview() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4 py-4">
      <Button
        variant="primary"
        size="lg"
        onClick={() => setOpen(true)}
        className="gap-2"
      >
        <Search aria-hidden="true" className="size-4" />
        Open Command Dialog (⌘K)
      </Button>
      <Typography variant="caption" className="text-foreground-muted">
        Press Escape or click outside to dismiss the dialog overlay.
      </Typography>
      <CommandMenuDialog open={open} onOpenChange={setOpen}>
        <CommandMenuInput placeholder="Search files, actions, or settings..." />
        <CommandMenuList>
          <CommandMenuEmpty>No matching commands.</CommandMenuEmpty>
          <CommandMenuGroup heading="Quick Actions">
            <CommandMenuItem onSelect={() => setOpen(false)}>
              <Plus
                aria-hidden="true"
                className="text-primary-ink mr-2 size-4"
              />
              <Typography as="span">Create New Document</Typography>
              <CommandMenuShortcut>⌘N</CommandMenuShortcut>
            </CommandMenuItem>
            <CommandMenuItem onSelect={() => setOpen(false)}>
              <FolderGit2 aria-hidden="true" className="mr-2 size-4" />
              <Typography as="span">Open Recent Folder</Typography>
              <CommandMenuShortcut>⌘O</CommandMenuShortcut>
            </CommandMenuItem>
          </CommandMenuGroup>
          <CommandMenuSeparator />
          <CommandMenuGroup heading="Workspace">
            <CommandMenuItem onSelect={() => setOpen(false)}>
              <Settings aria-hidden="true" className="mr-2 size-4" />
              <Typography as="span">Preferences</Typography>
              <CommandMenuShortcut>⌘,</CommandMenuShortcut>
            </CommandMenuItem>
          </CommandMenuGroup>
        </CommandMenuList>
      </CommandMenuDialog>
    </div>
  );
}

const meta = preview.meta({
  ...title("navigation", "command-menu", "Base"),
  component: CommandMenu,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Inline command panel"
      title="CommandMenu playground"
      description="Keyboard-driven action and search primitive built on cmdk with grouped suggestions, empty states, and shortcut hints."
      specs={["cmdk", "grouped items", "keyboard navigation"]}
      surface="ambient"
      height="medium"
    >
      <InlineCommandPanel />
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <Stage
        category="Variants"
        subtitle="Inline surface"
        title="Inline CommandMenu Panel"
        description="Embedded command list ideal for sidebars, quick-launchers, or persistent workspace search panels."
        specs={["CommandMenu", "CommandMenuGroup", "CommandMenuShortcut"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex justify-center py-2">
          <InlineCommandPanel />
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Modal dialog"
        title="CommandMenu Dialog Overlay"
        description="Centered spotlight dialog overlay triggered from a button or keyboard shortcut with Escape dismissal."
        specs={["CommandMenuDialog", "Escape dismissal", "focus trap"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <DialogCommandPreview />
      </Stage>
    </div>
  ),
});
