import { FileText, Search, Settings, Terminal } from "lucide-react";
import { useState } from "react";

import { Card, CardContent } from "#components/panels/card";
import { Kbd, Typography } from "#components/primitives/typography";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { fixtures } from "#storybook/fixtures";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import {
  CommandPalette,
  type CommandPaletteItem,
} from "../widgets/command-palette";

const GALLERY_ITEMS: CommandPaletteItem[] = [
  {
    id: "open-report",
    label: fixtures.report.title,
    category: "Documents",
    shortcut: "⌘R",
    icon: <FileText aria-hidden="true" className="size-4" />,
  },
  {
    id: "open-terminal",
    label: "Open terminal",
    category: "Actions",
    shortcut: "⌘`",
    icon: <Terminal aria-hidden="true" className="size-4" />,
  },
  {
    id: "open-settings",
    label: "Workspace preferences",
    category: "Settings",
    shortcut: "⌘,",
    icon: <Settings aria-hidden="true" className="size-4" />,
  },
];

function CommandPaletteGalleryCard() {
  const [open, setOpen] = useState(false);

  return (
    <Card variant="elevated">
      <CardContent className="flex flex-col items-center gap-4 py-6">
        <div className="flex w-full items-center justify-between gap-2">
          <Typography variant="label" color="heading" weight="semibold">
            CommandPalette
          </Typography>
          <Badge variant="tint" color="primary" size="xs">
            command-palette
          </Badge>
        </div>

        <div className="flex flex-col items-center gap-3 py-4">
          <Button variant="primary" onClick={() => setOpen(true)}>
            <Search aria-hidden="true" className="size-4" />
            <Typography as="span">Open Command Palette</Typography>
            <Kbd className="border-line bg-primary-emphasis text-primary-foreground text-kbd rounded border px-1.5 py-0.5 font-mono">
              ⌘K
            </Kbd>
          </Button>
          <Typography variant="caption" color="muted">
            Grouped modal command launcher with live filtering and shortcuts.
          </Typography>
        </div>

        <CommandPalette
          open={open}
          onOpenChange={setOpen}
          items={GALLERY_ITEMS}
        />
      </CardContent>
    </Card>
  );
}

const meta = preview.meta({
  ...title("navigation", "command-menu", "Widgets"),
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Widgets"
      subtitle="Interactive command compositions"
      title="CommandMenu widgets gallery"
      description="Modal command palette built on CommandMenu and Dialog with categorized actions, keyboard shortcut hints, and live filtering."
      specs={["CommandPalette", "cmdk", "grouped items", "keyboard hints"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Matrix columns={1}>
        <CommandPaletteGalleryCard />
      </Matrix>
    </Stage>
  ),
});
