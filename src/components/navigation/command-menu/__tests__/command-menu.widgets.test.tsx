import { describe, expect, it, vi } from "vitest";
import { FileText, Settings } from "lucide-react";
import { render, screen, waitFor } from "@testing-library/react";
import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import { CommandMenuGroup, CommandMenuItem } from "../index";
import {
  CommandPalette,
  type CommandPaletteItem,
} from "../widgets/command-palette";

const ITEMS: CommandPaletteItem[] = [
  {
    id: "docs",
    label: "Browse docs",
    category: "Navigation",
    shortcut: "⌘D",
    icon: <FileText aria-hidden="true" className="size-4" />,
  },
  {
    id: "settings",
    label: "Workspace settings",
    category: "Settings",
    shortcut: "⌘,",
    keywords: ["preferences"],
    icon: <Settings aria-hidden="true" className="size-4" />,
  },
  {
    id: "archived",
    label: "Export archive",
    category: "Settings",
    disabled: true,
  },
];

describe("CommandPalette widget", () => {
  it("renders nothing when closed", () => {
    render(
      <CommandPalette open={false} onOpenChange={vi.fn()} items={ITEMS} />,
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders grouped items, shortcuts, and footer hints when open", () => {
    render(
      <CommandPalette
        open
        onOpenChange={vi.fn()}
        items={ITEMS}
        placeholder="Search commands..."
      />,
    );

    expect(
      document.querySelector('[data-slot="command-palette"]'),
    ).not.toBeNull();
    expect(
      screen.getByPlaceholderText("Search commands..."),
    ).toBeInTheDocument();
    expect(screen.getByText("Navigation")).toBeInTheDocument();
    expect(screen.getByText("Settings")).toBeInTheDocument();
    expect(screen.getByText("Browse docs")).toBeInTheDocument();
    expect(screen.getByText("⌘D")).toBeInTheDocument();
    expect(screen.getByText("to navigate")).toBeInTheDocument();
    expect(screen.getByText("to execute")).toBeInTheDocument();
  });

  it("filters items on search and shows empty message when unmatched", async () => {
    const user = userEvent.setup();
    render(
      <CommandPalette
        open
        onOpenChange={vi.fn()}
        items={ITEMS}
        emptyMessage="No commands found."
      />,
    );

    const input = screen.getByPlaceholderText(
      "Search commands, actions, or jump to route...",
    );
    await user.type(input, "preferences");

    await waitFor(() => {
      expect(screen.getByText("Workspace settings")).toBeInTheDocument();
      expect(screen.queryByText("Browse docs")).not.toBeInTheDocument();
    });

    await user.clear(input);
    await user.type(input, "zzzz-missing");

    await waitFor(() => {
      expect(screen.getByText("No commands found.")).toBeInTheDocument();
    });
  });

  it("invokes item onSelect and closes palette", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const onOpenChange = vi.fn();
    const items: CommandPaletteItem[] = [
      { id: "run", label: "Run check", onSelect },
    ];

    render(<CommandPalette open onOpenChange={onOpenChange} items={items} />);

    await user.click(screen.getByText("Run check"));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("renders custom children when items are empty", () => {
    render(
      <CommandPalette open onOpenChange={vi.fn()}>
        <CommandMenuGroup heading="Custom">
          <CommandMenuItem>Manual item</CommandMenuItem>
        </CommandMenuGroup>
      </CommandPalette>,
    );

    expect(screen.getByText("Custom")).toBeInTheDocument();
    expect(screen.getByText("Manual item")).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <CommandPalette open onOpenChange={vi.fn()} items={ITEMS} />,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
