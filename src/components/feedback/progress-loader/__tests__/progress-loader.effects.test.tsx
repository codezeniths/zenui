import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { createRef } from "react";

import {
  PROGRESS_LOADER_COLOR_ROLES,
  type ProgressLoaderEffectTint,
} from "../effects/_shared/tint-colors";
import { BlurProgressCount } from "../effects/blur-progress-count";
import { LiquidWaveProgressLoader } from "../effects/liquid-wave-progress-loader";

const ALL_TINTS: readonly ProgressLoaderEffectTint[] = [
  ...PROGRESS_LOADER_COLOR_ROLES,
  "neutral",
  "default",
];

function mockReducedMotion(matches: boolean) {
  const spy = vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
    addEventListener: () => {},
    addListener: () => {},
    dispatchEvent: () => false,
    matches: query === "(prefers-reduced-motion: reduce)" ? matches : false,
    media: query,
    onchange: null,
    removeEventListener: () => {},
    removeListener: () => {},
  }));
  return () => {
    spy.mockRestore();
  };
}

describe("BlurProgressCount (effect)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders formatted value with unit, ref forwarding, className merge, and data attributes", () => {
    const ref = createRef<HTMLSpanElement>();
    const { container } = render(
      <BlurProgressCount
        ref={ref}
        value={64}
        unit="%"
        className="custom-counter"
      />,
    );

    const root = container.querySelector('[data-effect="blur-progress-count"]');
    expect(root).toBeTruthy();
    expect(root).toHaveAttribute("data-slot", "blur-progress-count");
    expect(root).toHaveClass("custom-counter");
    expect(ref.current).toBe(root);
    expect(screen.getByText("64%")).toBeTruthy();
  });

  it("supports custom formatters, disabled blur, and decorative mode", () => {
    const { container, rerender } = render(
      <BlurProgressCount
        value={42.4}
        unit=" MB"
        blur={false}
        formatValue={(v) => v.toFixed(0)}
      />,
    );

    const root = container.querySelector('[data-slot="blur-progress-count"]');
    expect(root?.textContent).toBe("42 MB");

    rerender(<BlurProgressCount value={75} decorative />);
    expect(
      container.querySelector('[data-slot="blur-progress-count"]'),
    ).toHaveAttribute("aria-hidden", "true");
  });

  it("supports all 17 semantic/categorical color roles plus neutral and default", () => {
    const { container } = render(
      <div>
        {ALL_TINTS.map((tint) => (
          <BlurProgressCount key={tint} value={50} tint={tint} blur={false} />
        ))}
      </div>,
    );

    for (const tint of ALL_TINTS) {
      expect(container.querySelector(`[data-tint="${tint}"]`)).toBeTruthy();
    }
  });

  it("honors prefers-reduced-motion: reduce", () => {
    const restore = mockReducedMotion(true);
    try {
      const { container } = render(<BlurProgressCount value={88} />);
      const root = container.querySelector(
        '[data-effect="blur-progress-count"]',
      );
      expect(root).toHaveAttribute("data-reduced-motion", "true");
      expect(root?.textContent).toBe("88%");
    } finally {
      restore();
    }
  });

  it("handles non-finite values safely and has no accessibility violations", async () => {
    const { container } = render(<BlurProgressCount value={Number.NaN} />);
    expect(screen.getByText("0%")).toBeTruthy();
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("LiquidWaveProgressLoader (effect)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders accessible progressbar with ref forwarding, className merge, and data attributes", () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <LiquidWaveProgressLoader
        ref={ref}
        value={58}
        size="lg"
        tint="teal"
        shape="rounded"
        variant="liquid-glass"
        label="Hydrating"
        className="custom-wave"
      />,
    );

    const bar = screen.getByRole("progressbar", { name: "Hydrating" });
    expect(bar).toHaveAttribute("data-slot", "liquid-wave-progress-loader");
    expect(bar).toHaveAttribute("data-effect", "liquid-wave-progress-loader");
    expect(bar).toHaveAttribute("data-variant", "liquid-glass");
    expect(bar).toHaveAttribute("data-shape", "rounded");
    expect(bar).toHaveAttribute("data-tint", "teal");
    expect(bar).toHaveAttribute("data-size", "lg");
    expect(bar).toHaveAttribute("aria-valuenow", "58");
    expect(bar).toHaveClass("custom-wave");
    expect(ref.current).toBe(bar);
    expect(
      container.querySelector('[data-slot="liquid-wave-glass-dome"]'),
    ).toBeTruthy();
  });

  it("omits glass dome for default variant and marks completion at 100%", () => {
    const { container } = render(
      <LiquidWaveProgressLoader value={140} variant="default" />,
    );
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuenow", "100");
    expect(bar).toHaveAttribute("data-complete", "true");
    expect(
      container.querySelector('[data-slot="liquid-wave-glass-dome"]'),
    ).toBeNull();
  });

  it("supports all 17 semantic/categorical color roles plus neutral and default", () => {
    const { container } = render(
      <div>
        {ALL_TINTS.map((tint) => (
          <LiquidWaveProgressLoader
            key={tint}
            value={45}
            tint={tint}
            label={`${tint} wave`}
          />
        ))}
      </div>,
    );

    for (const tint of ALL_TINTS) {
      expect(
        container.querySelector(
          `[data-effect="liquid-wave-progress-loader"][data-tint="${tint}"]`,
        ),
      ).toBeTruthy();
    }
  });

  it("cleans up requestAnimationFrame and event listeners on unmount", () => {
    const rafSpy = vi
      .spyOn(window, "requestAnimationFrame")
      .mockReturnValue(42);
    const cancelSpy = vi
      .spyOn(window, "cancelAnimationFrame")
      .mockImplementation(() => {});
    const removeDocListener = vi.spyOn(document, "removeEventListener");

    const { unmount } = render(<LiquidWaveProgressLoader value={50} />);
    expect(rafSpy).toHaveBeenCalled();

    unmount();
    expect(cancelSpy).toHaveBeenCalledWith(42);
    expect(removeDocListener).toHaveBeenCalledWith(
      "visibilitychange",
      expect.any(Function),
    );
  });

  it("honors prefers-reduced-motion: reduce without scheduling animation frames", () => {
    const restore = mockReducedMotion(true);
    const rafSpy = vi.spyOn(window, "requestAnimationFrame");
    try {
      render(<LiquidWaveProgressLoader value={62} label="Reduced wave" />);
      const bar = screen.getByRole("progressbar", { name: "Reduced wave" });
      expect(bar).toHaveAttribute("data-reduced-motion", "true");
      expect(rafSpy).not.toHaveBeenCalled();
    } finally {
      restore();
    }
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <LiquidWaveProgressLoader value={64} label="Upload progress" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
