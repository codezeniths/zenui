import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { createRef } from "react";

import { BlurProgressCount } from "../effects/blur-progress-count";
import { PROGRESS_LOADER_COLOR_ROLES } from "../_shared/tint-colors";
import { ProgressBar } from "../progress-bar";
import type { ProgressLoaderTint } from "../types";

const ALL_TINTS: readonly ProgressLoaderTint[] = [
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

  it("composes cleanly inside both linear and blocks ProgressBar variants via renderValue", async () => {
    const { container } = render(
      <div className="flex flex-col gap-4">
        <ProgressBar
          value={72}
          variant="linear"
          showValue
          aria-label="Linear upload progress"
          renderValue={(v) => <BlurProgressCount value={v} blur={false} />}
        />
        <ProgressBar
          value={50}
          variant="blocks"
          appearance="gradient"
          tint="teal"
          showValue
          aria-label="Blocks upload progress"
          renderValue={(v) => (
            <BlurProgressCount
              value={v}
              tint="teal"
              unit=" MB"
              blur={false}
              formatValue={(n) => String(n * 2)}
            />
          )}
        />
      </div>,
    );

    const counters = container.querySelectorAll(
      '[data-effect="blur-progress-count"]',
    );
    expect(counters).toHaveLength(2);
    expect(counters[0]?.textContent).toBe("72%");
    expect(counters[1]?.textContent).toBe("100 MB");
    expect(await axe(container)).toHaveNoViolations();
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
