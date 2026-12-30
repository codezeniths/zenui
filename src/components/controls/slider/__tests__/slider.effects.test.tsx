import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { createRef } from "react";

import { LIQUID_SLIDER_TONES, LiquidSlider } from "../effects/liquid-slider";

function mockMatchMedia(matches: boolean) {
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  const addEventListener = vi.fn(
    (_type: string, cb: (event: MediaQueryListEvent) => void) => {
      listeners.add(cb);
    },
  );
  const removeEventListener = vi.fn(
    (_type: string, cb: (event: MediaQueryListEvent) => void) => {
      listeners.delete(cb);
    },
  );
  const mql = {
    matches,
    media: "(prefers-reduced-motion: reduce)",
    onchange: null,
    addEventListener,
    removeEventListener,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  } as unknown as MediaQueryList;

  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => mql),
  );

  return {
    mql,
    removeEventListener,
    emit(nextMatches: boolean) {
      (mql as { matches: boolean }).matches = nextMatches;
      for (const cb of listeners) {
        cb({ matches: nextMatches } as MediaQueryListEvent);
      }
    },
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("LiquidSlider effect contract", () => {
  it("renders data-slot='slider', data-effect='liquid', forwards ref, and merges className", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <LiquidSlider
        ref={ref}
        label="Hydration"
        defaultValue={1000}
        className="ring-offset-2"
      />,
    );

    const slider = screen.getByRole("slider", { name: "Hydration" });
    expect(slider).toHaveAttribute("data-slot", "slider");
    expect(slider).toHaveAttribute("data-effect", "liquid");
    expect(slider).toHaveAttribute("data-tone", "info");
    expect(slider).toHaveAttribute("aria-valuenow", "1000");
    expect(slider).toHaveClass("ring-offset-2");
    expect(ref.current).toBe(slider);
  });

  it("supports all 17 semantic and categorical tones", () => {
    expect(LIQUID_SLIDER_TONES).toHaveLength(17);
    const { container } = render(
      <div>
        {LIQUID_SLIDER_TONES.map((tone) => (
          <LiquidSlider key={tone} tone={tone} label={tone} />
        ))}
      </div>,
    );

    const sliders = container.querySelectorAll(
      '[data-slot="slider"][data-effect="liquid"]',
    );
    expect(sliders).toHaveLength(17);

    LIQUID_SLIDER_TONES.forEach((tone) => {
      const el = container.querySelector(`[data-tone="${tone}"]`);
      expect(el).not.toBeNull();
    });
  });

  it("updates value on keyboard navigation and respects disabled and readOnly", () => {
    const onValueChange = vi.fn();
    const { rerender } = render(
      <LiquidSlider
        label="Reserve"
        min={0}
        max={100}
        step={10}
        defaultValue={50}
        onValueChange={onValueChange}
      />,
    );

    const slider = screen.getByRole("slider", { name: "Reserve" });
    fireEvent.keyDown(slider, { key: "ArrowUp" });
    expect(onValueChange).toHaveBeenLastCalledWith(60);
    expect(slider).toHaveAttribute("aria-valuenow", "60");

    fireEvent.keyDown(slider, { key: "Home" });
    expect(onValueChange).toHaveBeenLastCalledWith(0);

    fireEvent.keyDown(slider, { key: "End" });
    expect(onValueChange).toHaveBeenLastCalledWith(100);

    onValueChange.mockClear();
    rerender(
      <LiquidSlider
        label="Reserve"
        min={0}
        max={100}
        step={10}
        defaultValue={50}
        disabled
        onValueChange={onValueChange}
      />,
    );
    expect(slider).toHaveAttribute("aria-disabled", "true");
    expect(slider).toHaveAttribute("tabindex", "-1");
    fireEvent.keyDown(slider, { key: "ArrowUp" });
    expect(onValueChange).not.toHaveBeenCalled();

    rerender(
      <LiquidSlider
        label="Reserve"
        min={0}
        max={100}
        step={10}
        defaultValue={50}
        readOnly
        onValueChange={onValueChange}
      />,
    );
    expect(slider).toHaveAttribute("aria-readonly", "true");
    fireEvent.keyDown(slider, { key: "ArrowUp" });
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("marks error state with data-invalid and aria-invalid", () => {
    render(
      <LiquidSlider label="Pressure" isError defaultValue={90} max={100} />,
    );
    const slider = screen.getByRole("slider", { name: "Pressure" });
    expect(slider).toHaveAttribute("data-invalid", "true");
    expect(slider).toHaveAttribute("aria-invalid", "true");
  });

  it("honors prefers-reduced-motion without scheduling animation frames", () => {
    mockMatchMedia(true);
    const rafSpy = vi
      .spyOn(globalThis, "requestAnimationFrame")
      .mockImplementation(() => 42);

    render(<LiquidSlider label="Coolant" defaultValue={500} />);
    const slider = screen.getByRole("slider", { name: "Coolant" });

    act(() => {
      fireEvent.keyDown(slider, { key: "ArrowUp" });
    });

    expect(slider).toHaveAttribute("aria-valuenow", "550");
    expect(rafSpy).not.toHaveBeenCalled();
  });

  it("cleans up matchMedia listeners, visibility listeners, and pending RAF on unmount", () => {
    const { removeEventListener } = mockMatchMedia(false);
    const docRemoveSpy = vi.spyOn(document, "removeEventListener");
    const rafSpy = vi
      .spyOn(globalThis, "requestAnimationFrame")
      .mockImplementation(() => 99);
    const cancelSpy = vi.spyOn(globalThis, "cancelAnimationFrame");

    const { unmount } = render(
      <LiquidSlider label="Flow" defaultValue={500} />,
    );
    const slider = screen.getByRole("slider", { name: "Flow" });

    fireEvent.keyDown(slider, { key: "ArrowUp" });
    expect(rafSpy).toHaveBeenCalled();

    unmount();

    expect(removeEventListener).toHaveBeenCalledWith(
      "change",
      expect.any(Function),
    );
    expect(docRemoveSpy).toHaveBeenCalledWith(
      "visibilitychange",
      expect.any(Function),
    );
    expect(cancelSpy).toHaveBeenCalledWith(99);
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <LiquidSlider label="Water today" defaultValue={1250} />,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });

  it("supports liquidColor override, formatValue, empty unit, and PageUp/PageDown keys", () => {
    const onValueChange = vi.fn();
    render(
      <LiquidSlider
        label="Capacity"
        min={0}
        max={100}
        step={5}
        defaultValue={50}
        unit=""
        liquidColor="var(--emerald)"
        formatValue={(v) => `${v}%`}
        onValueChange={onValueChange}
      />,
    );

    const slider = screen.getByRole("slider", { name: "Capacity" });
    expect(slider).toHaveAttribute("aria-valuetext", "50%");

    fireEvent.keyDown(slider, { key: "PageUp" });
    expect(onValueChange).toHaveBeenLastCalledWith(60);
    expect(slider).toHaveAttribute("aria-valuetext", "60%");

    fireEvent.keyDown(slider, { key: "PageDown" });
    expect(onValueChange).toHaveBeenLastCalledWith(50);
  });

  it("renders surface, subtle, glass variants and sm, md, lg sizes", () => {
    const { container } = render(
      <div>
        <LiquidSlider label="Default" variant="default" size="sm" />
        <LiquidSlider label="Surface" variant="surface" size="md" />
        <LiquidSlider label="Subtle" variant="subtle" size="lg" />
        <LiquidSlider label="Glass" variant="glass" size="sm" />
      </div>,
    );
    expect(container.querySelectorAll('[data-slot="slider"]')).toHaveLength(4);
    expect(screen.getByRole("slider", { name: "Glass" })).toHaveClass(
      "glass-panel",
    );
  });
});
