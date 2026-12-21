import { Layers, LayoutGrid, PenTool } from "lucide-react";
import { useState } from "react";

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "../index";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

function DesktopMenubarDemo() {
  const [showSidebar, setShowSidebar] = useState(true);
  const [wordWrap, setWordWrap] = useState(true);
  const [layout, setLayout] = useState("split");
  const [lastAction, setLastAction] = useState("Ready");

  return (
    <div className="flex w-full max-w-3xl flex-col gap-3">
      <div className="flex items-center justify-between px-1">
        <Typography variant="caption" className="text-foreground-muted">
          Desktop application menubar
        </Typography>
        <Typography variant="caption" className="text-primary-ink font-mono">
          {lastAction}
        </Typography>
      </div>
      <div className="border-line bg-section overflow-hidden rounded-2xl border">
        <div className="border-line bg-card flex h-11 items-center gap-3 border-b px-3">
          <Menubar className="h-8 gap-0.5 border-0 bg-transparent p-0 shadow-none">
            <MenubarMenu>
              <MenubarTrigger className="h-7 px-2.5 text-xs">
                File
              </MenubarTrigger>
              <MenubarContent className="w-52">
                <MenubarItem onClick={() => setLastAction("File > New")}>
                  New Document <MenubarShortcut>⌘N</MenubarShortcut>
                </MenubarItem>
                <MenubarItem onClick={() => setLastAction("File > Open")}>
                  Open... <MenubarShortcut>⌘O</MenubarShortcut>
                </MenubarItem>
                <MenubarSub>
                  <MenubarSubTrigger>Open Recent</MenubarSubTrigger>
                  <MenubarSubContent className="w-44">
                    <MenubarItem
                      onClick={() => setLastAction("Recent > notes.md")}
                    >
                      notes.md
                    </MenubarItem>
                    <MenubarItem
                      onClick={() => setLastAction("Recent > roadmap.md")}
                    >
                      roadmap.md
                    </MenubarItem>
                  </MenubarSubContent>
                </MenubarSub>
                <MenubarSeparator />
                <MenubarItem onClick={() => setLastAction("File > Save")}>
                  Save <MenubarShortcut>⌘S</MenubarShortcut>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu>
              <MenubarTrigger className="h-7 px-2.5 text-xs">
                Edit
              </MenubarTrigger>
              <MenubarContent className="w-48">
                <MenubarItem onClick={() => setLastAction("Edit > Undo")}>
                  Undo <MenubarShortcut>⌘Z</MenubarShortcut>
                </MenubarItem>
                <MenubarItem onClick={() => setLastAction("Edit > Redo")}>
                  Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem onClick={() => setLastAction("Edit > Find")}>
                  Find <MenubarShortcut>⌘F</MenubarShortcut>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu>
              <MenubarTrigger className="h-7 px-2.5 text-xs">
                View
              </MenubarTrigger>
              <MenubarContent className="w-52">
                <MenubarLabel>Workspace</MenubarLabel>
                <MenubarCheckboxItem
                  checked={showSidebar}
                  onCheckedChange={setShowSidebar}
                >
                  Show Sidebar <MenubarShortcut>⌘B</MenubarShortcut>
                </MenubarCheckboxItem>
                <MenubarCheckboxItem
                  checked={wordWrap}
                  onCheckedChange={setWordWrap}
                >
                  Word Wrap <MenubarShortcut>⌥Z</MenubarShortcut>
                </MenubarCheckboxItem>
                <MenubarSeparator />
                <MenubarRadioGroup value={layout} onValueChange={setLayout}>
                  <MenubarRadioItem value="single">Single</MenubarRadioItem>
                  <MenubarRadioItem value="split">Split</MenubarRadioItem>
                  <MenubarRadioItem value="grid">Grid</MenubarRadioItem>
                </MenubarRadioGroup>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </div>

        <div className="bg-section flex h-28 items-center justify-center px-6 text-center">
          <Typography variant="caption" className="text-foreground-muted">
            Sidebar: {showSidebar ? "Shown" : "Hidden"} · Wrap:{" "}
            {wordWrap ? "On" : "Off"} · Layout: {layout}
          </Typography>
        </div>
      </div>
    </div>
  );
}

function FloatingToolIsland() {
  const [snapMode, setSnapMode] = useState("snap");

  return (
    <div className="border-line bg-section flex min-h-48 items-center justify-center rounded-xl border p-10">
      <Menubar className="border-line bg-popover shadow-float rounded-2xl border px-2">
        <MenubarMenu>
          <MenubarTrigger className="gap-1.5 font-medium">
            <Layers aria-hidden="true" className="text-primary-ink size-4" />
            <Typography as="span">Layers</Typography>
          </MenubarTrigger>
          <MenubarContent className="min-w-44">
            <MenubarItem>Add Group</MenubarItem>
            <MenubarItem>Bring Forward</MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Lock Selection</MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger className="gap-1.5 font-medium">
            <LayoutGrid
              aria-hidden="true"
              className="text-secondary-ink size-4"
            />
            <Typography as="span">Grid</Typography>
          </MenubarTrigger>
          <MenubarContent className="min-w-48">
            <MenubarRadioGroup value={snapMode} onValueChange={setSnapMode}>
              <MenubarRadioItem value="snap">
                Snap to Grid (8px)
              </MenubarRadioItem>
              <MenubarRadioItem value="free">Free Placement</MenubarRadioItem>
              <MenubarRadioItem value="columns">Column Guides</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger className="gap-1.5 font-medium">
            <PenTool
              aria-hidden="true"
              className="text-foreground-muted size-4"
            />
            <Typography as="span">Tools</Typography>
          </MenubarTrigger>
          <MenubarContent className="min-w-44">
            <MenubarItem>
              Pen <MenubarShortcut>P</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              Frame <MenubarShortcut>F</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Simplify Path</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </div>
  );
}

const meta = preview.meta({
  ...title("navigation", "menubar", "Base"),
  component: Menubar,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Desktop application bar"
      title="Menubar playground"
      description="Persistent horizontal menubar supporting cross-menu keyboard traversal, submenus, checkboxes, radio presets, and shortcuts."
      specs={["MenubarSub", "CheckboxItem", "RadioGroup", "Shortcuts"]}
      surface="ambient"
      height="medium"
    >
      <DesktopMenubarDemo />
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <Stage
        category="Variants"
        subtitle="Floating tool island"
        title="Floating Canvas Menubar"
        description="Detached elevated pill menubar with radio snap presets and layered tool actions on a crisp popover surface."
        specs={["bg-popover", "shadow-float", "MenubarRadioGroup"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <FloatingToolIsland />
      </Stage>
    </div>
  ),
});
