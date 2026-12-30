import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { MotionConfig, MotionGlobalConfig } from "motion/react";
import { axe } from "vitest-axe";
import type { ReactNode } from "react";
import userEvent from "@testing-library/user-event";

let mockReducedMotion = false;

vi.mock("motion/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("motion/react")>();
  return {
    ...actual,
    AnimatePresence: ({ children }: { children: ReactNode }) => children,
    useReducedMotion: () => mockReducedMotion,
  };
});

function renderNav(ui: ReactNode) {
  return render(<MotionConfig reducedMotion="always">{ui}</MotionConfig>);
}

import { MorphicNav } from "../widgets/morphic-nav";
import { SplitNav } from "../widgets/split-nav";

const ITEMS = [
  { name: "Overview", href: "#overview" },
  { name: "Docs", href: "/docs" },
  { name: "Pricing", href: "#pricing" },
];

const originalScrollY = window.scrollY;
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

function setScrollY(value: number) {
  Object.defineProperty(window, "scrollY", {
    configurable: true,
    value,
    writable: true,
  });
}

afterEach(() => {
  cleanup();
  if (typeof document.getAnimations === "function") {
    for (const animation of document.getAnimations()) {
      animation.cancel();
    }
  }
  mockReducedMotion = false;
  setScrollY(originalScrollY);
  vi.restoreAllMocks();
});

describe("MorphicNav widget", () => {
  it("renders navigation items, tracks active state, and supports controlled updates", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const onSelect = vi.fn();

    const { rerender } = renderNav(
      <MorphicNav
        items={ITEMS}
        defaultPath="#overview"
        onValueChange={onValueChange}
        onSelect={onSelect}
        ariaLabel="Primary morphic navigation"
      />,
    );

    const header = document.querySelector('[data-slot="morphic-nav"]');
    expect(header).not.toBeNull();
    expect(
      screen.getByRole("navigation", { name: "Primary morphic navigation" }),
    ).toBeInTheDocument();

    const overview = screen.getByRole("button", { name: "Overview" });
    const pricing = screen.getByRole("button", { name: "Pricing" });
    expect(overview).toHaveAttribute("aria-current", "page");

    await user.click(pricing);
    expect(onValueChange).toHaveBeenCalledWith("#pricing");
    expect(onSelect).toHaveBeenCalledWith("#pricing");
    expect(pricing).toHaveAttribute("aria-current", "page");

    rerender(
      <MotionConfig reducedMotion="always">
        <MorphicNav
          items={ITEMS}
          value="/docs"
          onValueChange={onValueChange}
          ariaLabel="Primary morphic navigation"
        />
      </MotionConfig>,
    );
    expect(screen.getByRole("button", { name: "Docs" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("supports keyboard arrow, Home, and End navigation", async () => {
    const user = userEvent.setup();
    renderNav(<MorphicNav items={ITEMS} defaultPath="#overview" />);

    const overview = screen.getByRole("button", { name: "Overview" });
    const docs = screen.getByRole("button", { name: "Docs" });
    const pricing = screen.getByRole("button", { name: "Pricing" });

    overview.focus();
    await user.keyboard("{ArrowRight}");
    expect(docs).toHaveFocus();

    await user.keyboard("{End}");
    expect(pricing).toHaveFocus();

    await user.keyboard("{ArrowLeft}");
    expect(docs).toHaveFocus();

    await user.keyboard("{Home}");
    expect(overview).toHaveFocus();
  });

  it("collapses on scroll when compact and cleans up scroll listeners on unmount", async () => {
    const removeSpy = vi.spyOn(window, "removeEventListener");
    const { unmount } = renderNav(
      <MorphicNav items={ITEMS} compact defaultPath="#overview" />,
    );

    const header = document.querySelector('[data-slot="morphic-nav"]');
    expect(header).not.toHaveAttribute("data-collapsed");

    act(() => {
      setScrollY(120);
      fireEvent.scroll(window);
    });

    expect(header).toHaveAttribute("data-collapsed", "true");
    const expandButton = await screen.findByRole("button", {
      name: /Expand navigation/i,
    });
    expect(expandButton).toHaveAttribute("aria-expanded", "false");
    const compactLabel = expandButton.querySelector("span");
    expect(compactLabel).toHaveClass("font-sans");
    expect(compactLabel).not.toHaveClass("text-p");

    fireEvent.click(expandButton);
    expect(header).not.toHaveAttribute("data-collapsed");

    unmount();
    expect(removeSpy).toHaveBeenCalledWith("scroll", expect.any(Function));
  });

  it("honors prefers-reduced-motion", () => {
    mockReducedMotion = true;
    renderNav(<MorphicNav items={ITEMS} defaultPath="#overview" />);

    const header = document.querySelector('[data-slot="morphic-nav"]');
    expect(header).toHaveClass("transition-none");
    expect(header?.querySelector(".animate-pulse")).toBeNull();
  });

  it("passes axe accessibility checks", async () => {
    const { container } = renderNav(
      <MorphicNav items={ITEMS} defaultPath="#overview" />,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});

describe("SplitNav widget", () => {
  it("renders links, matches nested paths, and handles uncontrolled/controlled selection", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const onSelect = vi.fn();

    const { rerender } = render(
      <SplitNav
        items={ITEMS}
        defaultPath="/docs/getting-started"
        onValueChange={onValueChange}
        onSelect={onSelect}
        ariaLabel="Primary split navigation"
      />,
    );

    const nav = screen.getByRole("navigation", {
      name: "Primary split navigation",
    });
    expect(nav).toHaveAttribute("data-slot", "split-nav");

    const docs = screen.getByRole("link", { name: "Docs" });
    expect(docs).toHaveAttribute("aria-current", "page");

    const pricing = screen.getByRole("link", { name: "Pricing" });
    await user.click(pricing);
    expect(onValueChange).toHaveBeenCalledWith("#pricing");
    expect(onSelect).toHaveBeenCalledWith("#pricing");
    expect(pricing).toHaveAttribute("aria-current", "page");

    rerender(
      <SplitNav
        items={ITEMS}
        value="#overview"
        onValueChange={onValueChange}
        ariaLabel="Primary split navigation"
      />,
    );
    expect(screen.getByRole("link", { name: "Overview" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("supports keyboard arrow, Home, and End navigation", async () => {
    const user = userEvent.setup();
    render(<SplitNav items={ITEMS} defaultPath="#overview" />);

    const overview = screen.getByRole("link", { name: "Overview" });
    const docs = screen.getByRole("link", { name: "Docs" });
    const pricing = screen.getByRole("link", { name: "Pricing" });

    overview.focus();
    await user.keyboard("{ArrowRight}");
    expect(docs).toHaveFocus();

    await user.keyboard("{End}");
    expect(pricing).toHaveFocus();

    await user.keyboard("{ArrowLeft}");
    expect(docs).toHaveFocus();

    await user.keyboard("{Home}");
    expect(overview).toHaveFocus();
  });

  it("supports compact scroll folding and chevron expand", () => {
    const rafSpy = vi
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation((cb) => {
        cb(0);
        return 1;
      });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(
      () => undefined,
    );

    render(<SplitNav items={ITEMS} compact defaultPath="#overview" />);
    const nav = screen.getByRole("navigation", { name: "Split Navigation" });
    expect(nav).not.toHaveAttribute("data-folded");

    act(() => {
      setScrollY(150);
      fireEvent.scroll(window);
    });

    expect(nav).toHaveAttribute("data-folded", "true");
    const chevron = screen.getByRole("button", { name: "Show all links" });
    expect(chevron).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(chevron);
    expect(nav).not.toHaveAttribute("data-folded");
    expect(rafSpy).toHaveBeenCalled();
  });

  it("uses text Typography variant on segment labels and honors prefers-reduced-motion", () => {
    mockReducedMotion = true;
    const { container } = render(
      <SplitNav items={ITEMS} defaultPath="#overview" compact />,
    );

    const overview = screen.getByRole("link", { name: "Overview" });
    expect(overview).toHaveClass("transition-none");
    const label = overview.querySelector("span");
    expect(label).toHaveClass("font-sans");
    expect(label).not.toHaveClass("text-p");

    const chevron = container.querySelector("[data-chevron]");
    expect(chevron).not.toBeNull();
    expect(chevron).toHaveClass("transition-none");
    expect(chevron?.querySelector("svg")).not.toBeNull();
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <SplitNav items={ITEMS} defaultPath="#overview" compact />,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
