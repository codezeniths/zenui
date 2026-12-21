import { act, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import {
  completeNavigationProgress,
  NavigationProgressBar,
  navigationProgressBarInnerVariants,
  navigationProgressBarVariants,
  resetNavigationProgress,
  setNavigationProgress,
  startNavigationProgress,
} from "../index";

describe("NavigationProgressBar base component", () => {
  it("renders forced visible bar and updates progress via emitter helpers", () => {
    const { container } = render(
      <NavigationProgressBar
        forceVisible
        initialProgress={40}
        variant="horizon"
      />,
    );

    const root = container.querySelector(
      "[data-slot='navigation-progress-bar']",
    );
    const inner = container.querySelector(
      "[data-slot='navigation-progress-bar-inner']",
    );
    expect(root).toHaveClass("z-top-loader");
    expect(root).toHaveAttribute("data-glow", "false");
    expect(inner).toHaveClass("zen-nav-progress-horizon");
    expect(inner).not.toHaveClass("zen-nav-progress-glow");

    act(() => {
      startNavigationProgress();
      setNavigationProgress(75);
      completeNavigationProgress();
      resetNavigationProgress();
    });
  });

  it("renders subtle glow class and leading tip when glow is enabled", () => {
    const { container } = render(
      <NavigationProgressBar
        forceVisible
        initialProgress={60}
        variant="twilight"
        glow
      />,
    );

    const root = container.querySelector(
      "[data-slot='navigation-progress-bar']",
    );
    const inner = container.querySelector(
      "[data-slot='navigation-progress-bar-inner']",
    );
    expect(root).toHaveAttribute("data-glow", "true");
    expect(inner).toHaveClass("zen-nav-progress-glow");
    expect(container.querySelector(".zen-nav-progress-tip")).not.toBeNull();
  });

  it("updates width live when setNavigationProgress is called even with forceVisible", () => {
    const { container } = render(
      <NavigationProgressBar
        forceVisible
        initialProgress={30}
        variant="breeze"
      />,
    );
    const inner = container.querySelector(
      "[data-slot='navigation-progress-bar-inner']",
    );
    expect(inner).toHaveStyle({ width: "30%" });

    act(() => {
      setNavigationProgress(82);
    });
    expect(inner).toHaveStyle({ width: "82%" });
  });

  it("disables CSS width transition while trickling continuously via requestAnimationFrame", () => {
    const { container } = render(
      <NavigationProgressBar forceVisible initialProgress={0} />,
    );
    const root = container.querySelector(
      "[data-slot='navigation-progress-bar']",
    );
    const inner = container.querySelector(
      "[data-slot='navigation-progress-bar-inner']",
    );

    act(() => {
      startNavigationProgress();
    });
    expect(root).toHaveAttribute("data-trickling", "true");
    expect(inner).toHaveStyle({ transition: "none" });

    act(() => {
      resetNavigationProgress();
    });
    expect(root).toHaveAttribute("data-trickling", "false");
  });

  it("isolates programmatic events by channel", () => {
    const { container } = render(
      <>
        <NavigationProgressBar
          forceVisible
          initialProgress={20}
          channel="global"
        />
        <NavigationProgressBar
          forceVisible
          initialProgress={20}
          channel="scoped"
        />
      </>,
    );
    const bars = container.querySelectorAll(
      "[data-slot='navigation-progress-bar-inner']",
    );

    act(() => {
      setNavigationProgress(85, "scoped");
    });
    expect(bars[0]).toHaveStyle({ width: "20%" });
    expect(bars[1]).toHaveStyle({ width: "85%" });
  });

  it("exposes height, variant, and glow variants cleanly", () => {
    expect(navigationProgressBarVariants({ height: "thin" })).toContain(
      "h-0.5",
    );
    expect(
      navigationProgressBarInnerVariants({ variant: "prism", glow: true }),
    ).toContain("zen-nav-progress-prism");
    expect(
      navigationProgressBarInnerVariants({ variant: "orchard", glow: true }),
    ).toContain("zen-nav-progress-glow");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <NavigationProgressBar forceVisible initialProgress={60} glow />,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
