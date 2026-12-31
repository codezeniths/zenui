import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import { COLOR_FAMILIES } from "#lib/cn";
import { ThemeProvider } from "#theme/theme-provider";

import {
  FluidLiquidToggle,
  FluidThemeToggle,
} from "../widgets/fluid-theme-toggle";

function mockMatchMedia(reducedMotion: boolean) {
  const original = window.matchMedia.bind(window);
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes("prefers-reduced-motion") ? reducedMotion : false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
  return () => {
    window.matchMedia = original;
  };
}

afterEach(() => {
  document.documentElement.classList.remove("dark");
  document.documentElement.style.colorScheme = "";
});

describe("FluidThemeToggle", () => {
  it("renders standalone without ThemeProvider, passes axe, and unmounts cleanly without WebGL", async () => {
    const user = userEvent.setup();
    const onThemeToggle = vi.fn();
    const { container, unmount } = render(
      <FluidThemeToggle onThemeToggle={onThemeToggle} />,
    );

    const toggle = screen.getByRole("switch", { name: "Toggle theme" });
    expect(toggle).toHaveAttribute("data-slot", "fluid-theme-toggle");
    expect(toggle).toHaveAttribute("aria-checked", "false");
    expect(toggle).toHaveAttribute("data-state", "light");
    expect(
      container.querySelector('[data-slot="fluid-theme-toggle-canvas"]'),
    ).toHaveAttribute("aria-hidden", "true");
    expect(await axe(container)).toHaveNoViolations();

    await user.click(toggle);
    expect(onThemeToggle).toHaveBeenCalledWith(true);
    expect(toggle).toHaveAttribute("aria-checked", "true");
    expect(toggle).toHaveAttribute("data-state", "dark");

    expect(() => unmount()).not.toThrow();
  });

  it("integrates with ThemeProvider context and supports keyboard toggling", async () => {
    const user = userEvent.setup();
    const onThemeToggle = vi.fn();

    render(
      <ThemeProvider defaultMode="light" enableSystem={false}>
        <FluidThemeToggle onThemeToggle={onThemeToggle} />
      </ThemeProvider>,
    );

    const toggle = screen.getByRole("switch", { name: "Toggle theme" });
    expect(toggle).toHaveAttribute("aria-checked", "false");

    toggle.focus();
    expect(toggle).toHaveFocus();

    await user.keyboard("{Enter}");
    expect(toggle).toHaveAttribute("aria-checked", "true");
    expect(onThemeToggle).toHaveBeenLastCalledWith(true);

    await user.keyboard(" ");
    expect(toggle).toHaveAttribute("aria-checked", "false");
    expect(onThemeToggle).toHaveBeenLastCalledWith(false);
  });

  it("honors prefers-reduced-motion with a static fallback and skips WebGL", async () => {
    const restore = mockMatchMedia(true);
    const getContextSpy = vi.spyOn(HTMLCanvasElement.prototype, "getContext");
    try {
      const user = userEvent.setup();
      const onThemeToggle = vi.fn();
      const { container, unmount } = render(
        <FluidThemeToggle onThemeToggle={onThemeToggle} />,
      );

      const toggle = screen.getByRole("switch", { name: "Toggle theme" });
      expect(toggle).toHaveAttribute("data-reduced-motion", "true");
      expect(container.querySelector("animateTransform")).toBeNull();
      expect(getContextSpy).not.toHaveBeenCalledWith(
        "webgl",
        expect.anything(),
      );
      expect(getContextSpy).not.toHaveBeenCalledWith("webgl");
      expect(await axe(container)).toHaveNoViolations();

      await user.click(toggle);
      expect(onThemeToggle).toHaveBeenCalledWith(true);
      expect(toggle).toHaveAttribute("aria-checked", "true");

      expect(() => unmount()).not.toThrow();
    } finally {
      getContextSpy.mockRestore();
      restore();
    }
  });

  it("forwards ref and supports proportional size variants", () => {
    const ref = { current: null as HTMLButtonElement | null };
    render(<FluidThemeToggle ref={ref} size="lg" />);

    const toggle = screen.getByRole("switch", { name: "Toggle theme" });
    expect(ref.current).toBe(toggle);
    expect(toggle.style.fontSize).toBe("18px");
  });
});

describe("FluidLiquidToggle", () => {
  it("renders monochrome and chromatic variants, passes axe, and toggles via keyboard", async () => {
    const user = userEvent.setup();
    const onThemeToggle = vi.fn();

    const { container, unmount } = render(
      <ThemeProvider defaultMode="light" enableSystem={false}>
        <FluidLiquidToggle
          variant="chromatic"
          accent="primary"
          viewTransition={false}
          onThemeToggle={onThemeToggle}
          aria-label="Toggle chromatic liquid theme"
        />
      </ThemeProvider>,
    );

    const toggle = screen.getByRole("switch", {
      name: "Toggle chromatic liquid theme",
    });
    expect(toggle).toHaveAttribute("data-slot", "fluid-liquid-toggle");
    expect(toggle).toHaveAttribute("data-variant", "chromatic");
    expect(toggle).toHaveAttribute("aria-checked", "false");
    expect(await axe(container)).toHaveNoViolations();

    toggle.focus();
    await user.keyboard(" ");
    expect(onThemeToggle).toHaveBeenCalledWith(true);
    expect(toggle).toHaveAttribute("aria-checked", "true");

    expect(() => unmount()).not.toThrow();
  });

  it("omits SVG animate elements when prefers-reduced-motion is enabled", () => {
    const restore = mockMatchMedia(true);
    try {
      const { container, unmount } = render(
        <FluidLiquidToggle variant="monochrome" viewTransition={false} />,
      );
      expect(container.querySelector("animate")).toBeNull();
      expect(() => unmount()).not.toThrow();
    } finally {
      restore();
    }
  });

  it("syncs with document dark class and supports all 17 chromatic color roles", async () => {
    document.documentElement.classList.add("dark");
    const { container, rerender } = render(
      <FluidLiquidToggle
        variant="chromatic"
        accent="primary"
        viewTransition={false}
      />,
    );

    const toggle = screen.getByRole("switch", { name: "Toggle theme" });
    expect(toggle).toHaveAttribute("aria-checked", "true");
    expect(toggle).toHaveAttribute("data-state", "dark");

    await act(async () => {
      document.documentElement.classList.remove("dark");
      await Promise.resolve();
    });
    expect(toggle).toHaveAttribute("aria-checked", "false");
    expect(toggle).toHaveAttribute("data-state", "light");

    // In chromatic light mode both ink and pearl layers render tinted sheen ellipses.
    expect(container.querySelectorAll("ellipse[rx='130']").length).toBe(2);

    for (const role of COLOR_FAMILIES) {
      rerender(
        <FluidLiquidToggle
          variant="chromatic"
          accent={role}
          viewTransition={false}
        />,
      );
      expect(toggle).toHaveAttribute("data-accent", role);
    }
  });
});

describe("FluidThemeToggle document sync", () => {
  it("picks up pre-existing document dark class and reacts to external toggles", async () => {
    document.documentElement.classList.add("dark");
    render(<FluidThemeToggle />);

    const toggle = screen.getByRole("switch", { name: "Toggle theme" });
    expect(toggle).toHaveAttribute("aria-checked", "true");
    expect(toggle).toHaveAttribute("data-state", "dark");

    await act(async () => {
      document.documentElement.classList.remove("dark");
      await Promise.resolve();
    });
    expect(toggle).toHaveAttribute("aria-checked", "false");
    expect(toggle).toHaveAttribute("data-state", "light");
  });
});
