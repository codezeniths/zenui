import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { Home, Settings, Terminal } from "lucide-react";
import { axe } from "vitest-axe";
import { MotionGlobalConfig } from "motion/react";
import userEvent from "@testing-library/user-event";

import { FloatingDock, type FloatingDockItem } from "../widgets/floating-dock";
import { ToolDock } from "../widgets/tool-dock";

let prevSkipAnimations: boolean | undefined;

beforeAll(() => {
  prevSkipAnimations = MotionGlobalConfig.skipAnimations;
  MotionGlobalConfig.skipAnimations = true;
});

afterAll(() => {
  if (prevSkipAnimations === undefined) {
    delete MotionGlobalConfig.skipAnimations;
  } else {
    MotionGlobalConfig.skipAnimations = prevSkipAnimations;
  }
});

afterEach(() => {
  cleanup();
  if (typeof document.getAnimations === "function") {
    for (const animation of document.getAnimations()) {
      animation.cancel();
    }
  }
});

const FLOATING_ITEMS: FloatingDockItem[] = [
  {
    title: "Home",
    href: "#home",
    icon: <Home aria-hidden="true" className="size-full" />,
  },
  {
    title: "Terminal",
    href: "#terminal",
    icon: <Terminal aria-hidden="true" className="size-full" />,
  },
  {
    title: "Settings",
    href: "#settings",
    icon: <Settings aria-hidden="true" className="size-full" />,
  },
];

describe("FloatingDock widget", () => {
  it("renders horizontal and vertical orientations with semantic slots", () => {
    const { container, rerender } = render(
      <FloatingDock items={FLOATING_ITEMS} orientation="horizontal" />,
    );

    expect(
      container.querySelector('[data-slot="floating-dock"]'),
    ).toHaveAttribute("data-orientation", "horizontal");
    expect(
      container.querySelector('[data-slot="floating-dock-desktop"]'),
    ).not.toBeNull();
    expect(
      container.querySelector('[data-slot="floating-dock-mobile"]'),
    ).not.toBeNull();

    rerender(<FloatingDock items={FLOATING_ITEMS} orientation="vertical" />);
    expect(
      container.querySelector('[data-slot="floating-dock"]'),
    ).toHaveAttribute("data-orientation", "vertical");
  });

  it("shows tooltip on hover and expands mobile drawer on toggle", async () => {
    const user = userEvent.setup();
    render(<FloatingDock items={FLOATING_ITEMS} />);

    const homeLink = screen.getByRole("link", { name: "Home" });
    await user.hover(homeLink);
    await waitFor(() => {
      expect(screen.getByText("Home")).toBeInTheDocument();
    });
    await user.unhover(homeLink);

    const toggle = screen.getByRole("button", {
      name: "Toggle Navigation Dock",
    });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);
    await waitFor(() => {
      expect(toggle).toHaveAttribute("aria-expanded", "true");
      expect(screen.getAllByRole("link", { name: "Settings" }).length).toBe(2);
    });
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<FloatingDock items={FLOATING_ITEMS} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("ToolDock widget", () => {
  it("renders default tools and updates selection via click and shortcut", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { container } = render(
      <ToolDock onValueChange={onValueChange} shortcuts="global" />,
    );

    const root = container.querySelector('[data-slot="tool-dock"]');
    expect(root).toHaveAttribute("data-tool", "select");

    const penButton = screen.getByRole("button", { name: "Pen" });
    await user.click(penButton);
    expect(onValueChange).toHaveBeenCalledWith("pen");
    expect(root).toHaveAttribute("data-tool", "pen");
    expect(penButton).toHaveAttribute("aria-pressed", "true");

    await user.keyboard("t");
    expect(onValueChange).toHaveBeenCalledWith("text");
    expect(root).toHaveAttribute("data-tool", "text");
  });

  it("opens sub-tool flyout, picks a sub-tool, and closes on Escape", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { container } = render(<ToolDock onValueChange={onValueChange} />);

    await user.click(screen.getByRole("button", { name: "More shapes" }));
    expect(screen.getByRole("menu")).toBeInTheDocument();

    await user.click(screen.getByRole("menuitemradio", { name: /Ellipse/i }));
    await waitFor(() => {
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
      expect(
        container.querySelector('[data-slot="tool-dock"]'),
      ).toHaveAttribute("data-tool", "ellipse");
    });
    expect(onValueChange).toHaveBeenCalledWith("ellipse");

    await user.click(screen.getByRole("button", { name: "More shapes" }));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    });
  });

  it("cycles dock edge when pressing Enter on the grip handle", async () => {
    const user = userEvent.setup();
    const onEdgeChange = vi.fn();
    const { container } = render(
      <ToolDock defaultEdge="bottom" onEdgeChange={onEdgeChange} />,
    );

    const grip = screen.getByRole("button", { name: "Move toolbar" });
    grip.focus();
    await user.keyboard("{Enter}");

    expect(onEdgeChange).toHaveBeenCalledWith("left");
    expect(container.querySelector("[data-edge]")).toHaveAttribute(
      "data-edge",
      "left",
    );
    expect(screen.getByRole("toolbar")).toHaveAttribute(
      "aria-orientation",
      "vertical",
    );
  });

  it("supports roving keyboard focus across toolbar items", async () => {
    const user = userEvent.setup();
    render(<ToolDock defaultEdge="bottom" />);

    const grip = screen.getByRole("button", { name: "Move toolbar" });
    grip.focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("button", { name: "Select" })).toHaveFocus();

    await user.keyboard("{End}");
    expect(screen.getByRole("button", { name: "Comment" })).toHaveFocus();

    await user.keyboard("{Home}");
    expect(grip).toHaveFocus();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<ToolDock />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
