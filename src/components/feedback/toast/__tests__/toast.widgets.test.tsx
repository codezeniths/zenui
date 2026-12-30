import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { createRef } from "react";

import {
  getMorphAccentEdge,
  getMorphExpandEdge,
  getMorphPillAlign,
  MORPH_TOAST_COLORS,
  MorphToast,
  type MorphToastState,
} from "../widgets/morph-toast";

const STATES: readonly MorphToastState[] = [
  "loading",
  "success",
  "error",
  "warning",
  "info",
  "action",
];

afterEach(() => {
  vi.useRealTimers();
});

describe("MorphToast", () => {
  it("resolves pill alignment, expand edge, and accent edge from position", () => {
    expect(getMorphPillAlign("top-left")).toBe("left");
    expect(getMorphPillAlign("top-center")).toBe("center");
    expect(getMorphPillAlign("bottom-right")).toBe("right");
    expect(getMorphExpandEdge("top-right")).toBe("bottom");
    expect(getMorphExpandEdge("bottom-left")).toBe("top");
    expect(getMorphAccentEdge("top-left")).toBe("top");
    expect(getMorphAccentEdge("top-center")).toBe("top");
    expect(getMorphAccentEdge("top-right")).toBe("top");
    expect(getMorphAccentEdge("bottom-left")).toBe("bottom");
    expect(getMorphAccentEdge("bottom-center")).toBe("bottom");
    expect(getMorphAccentEdge("bottom-right")).toBe("bottom");
  });

  it("renders direction-aware horizontal accent bars across all 6 viewport anchors", () => {
    const cases = [
      { position: "top-left", edge: "top", align: "left" },
      { position: "top-center", edge: "top", align: "center" },
      { position: "top-right", edge: "top", align: "right" },
      { position: "bottom-left", edge: "bottom", align: "left" },
      { position: "bottom-center", edge: "bottom", align: "center" },
      { position: "bottom-right", edge: "bottom", align: "right" },
    ] as const;

    const { container, rerender } = render(
      <MorphToast
        id="morph-accent"
        title="Accent geometry"
        description="Checks top/bottom pill-aligned accent placement."
        variant="direction-accent"
        color="amber"
        position="top-left"
        autopilot={false}
      />,
    );

    for (const c of cases) {
      rerender(
        <MorphToast
          id="morph-accent"
          title="Accent geometry"
          description="Checks top/bottom pill-aligned accent placement."
          variant="direction-accent"
          color="amber"
          position={c.position}
          autopilot={false}
        />,
      );
      const accent = container.querySelector("[data-morph-accent]");
      expect(accent).toBeTruthy();
      expect(accent).toHaveAttribute("data-accent-edge", c.edge);
      expect(accent).toHaveAttribute("data-accent-align", c.align);
      expect(container.querySelector("[data-morph-accent-glow]")).toBeTruthy();
    }
  });

  it("forwards ref, merges className, and exposes semantic data attributes", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <MorphToast
        ref={ref}
        id="morph-1"
        title="Deployment live"
        description="Traffic moved to v2.4.0."
        variant="glass"
        color="success"
        position="bottom-center"
        autopilot={false}
        className="custom-morph-toast"
      />,
    );

    const status = screen.getByRole("status");
    expect(ref.current).toBe(status);
    expect(status).toHaveAttribute("data-slot", "morph-toast");
    expect(status).toHaveAttribute("data-variant", "glass");
    expect(status).toHaveAttribute("data-color", "success");
    expect(status).toHaveAttribute("data-position", "center");
    expect(status).toHaveAttribute("data-edge", "top");
    expect(status).toHaveAttribute("data-expanded", "false");
    expect(status).toHaveClass("custom-morph-toast");
    expect(status).toHaveAttribute("aria-live", "polite");
  });

  it("sets assertive aria-live for destructive color and renders all states", () => {
    const { rerender } = render(
      <MorphToast
        id="morph-states"
        title="Critical alert"
        color="destructive"
        state="error"
        autopilot={false}
      />,
    );

    expect(screen.getByRole("status")).toHaveAttribute(
      "aria-live",
      "assertive",
    );

    for (const state of STATES) {
      rerender(
        <MorphToast
          id="morph-states"
          title={`State ${state}`}
          state={state}
          autopilot={false}
        />,
      );
      expect(screen.getByRole("status")).toHaveAttribute("data-state", state);
    }
  });

  it("expands on hover/click, fires action and dismiss callbacks, and stays collapsed when loading", () => {
    const onAction = vi.fn();
    const onDismiss = vi.fn();

    const { rerender } = render(
      <MorphToast
        id="morph-interactive"
        title="Snapshot ready"
        description="Backup verified with SHA-256."
        autopilot={false}
        action={{ label: "Download", onClick: onAction }}
        onDismiss={onDismiss}
      />,
    );

    const status = screen.getByRole("status");
    const toggle = screen.getByRole("button", { name: "Snapshot ready" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);
    expect(status).toHaveAttribute("data-expanded", "true");
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(screen.getByRole("button", { name: "Download" }));
    expect(onAction).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Close notification" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);

    fireEvent.mouseLeave(status);
    expect(status).toHaveAttribute("data-expanded", "false");

    rerender(
      <MorphToast
        id="morph-interactive"
        title="Uploading..."
        description="Please wait."
        state="loading"
        autopilot={false}
      />,
    );
    fireEvent.mouseEnter(status);
    expect(status).toHaveAttribute("data-expanded", "false");
  });

  it("auto-expands and collapses via autopilot and cleans up timers on unmount", () => {
    vi.useFakeTimers();

    const { unmount } = render(
      <MorphToast
        id="morph-auto"
        title="Sync complete"
        description="42 records updated."
        duration={4000}
        autopilot={{ expand: 200, collapse: 1500 }}
      />,
    );

    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("data-expanded", "false");

    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(status).toHaveAttribute("data-expanded", "true");

    act(() => {
      vi.advanceTimersByTime(1400);
    });
    expect(status).toHaveAttribute("data-expanded", "false");

    // Unmount mid-flight to verify no pending timer errors fire.
    unmount();
    expect(() => {
      act(() => {
        vi.advanceTimersByTime(5000);
      });
    }).not.toThrow();
  });

  it("swaps content cleanly when refreshKey updates", () => {
    vi.useFakeTimers();

    const { rerender } = render(
      <MorphToast
        id="morph-refresh"
        refreshKey="step-1"
        title="Checking"
        state="loading"
        color="primary"
        autopilot={false}
      />,
    );

    expect(screen.getByText("Checking")).toBeInTheDocument();

    rerender(
      <MorphToast
        id="morph-refresh"
        refreshKey="step-2"
        title="All green"
        description="Build passed all checks."
        state="success"
        color="success"
        autopilot={false}
      />,
    );

    act(() => {
      vi.advanceTimersByTime(250);
    });

    expect(screen.getByText("All green")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveAttribute("data-state", "success");
    expect(screen.getByRole("status")).toHaveAttribute("data-color", "success");
  });

  it("supports all 18 colors, 5 surface tiers, roundness, and CSS custom properties", () => {
    const { rerender } = render(
      <MorphToast
        id="morph-colors"
        title="Palette check"
        description="Checks custom properties and tier attributes."
        variant="direction-accent"
        color="neutral"
        roundness={24}
        autopilot={false}
      />,
    );

    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("data-variant", "direction-accent");
    expect(status.style.getPropertyValue("--_mh")).toBe("40px");
    expect(status.style.getPropertyValue("--toast-close-bg")).not.toBe("");

    fireEvent.click(screen.getByRole("button", { name: "Palette check" }));
    expect(status.style.getPropertyValue("--_mh")).toBe("90px");

    for (const color of MORPH_TOAST_COLORS) {
      rerender(
        <MorphToast
          id="morph-colors"
          title={`Color ${color}`}
          variant={color === "teal" ? "solid" : "tint"}
          color={color}
          autopilot={false}
        />,
      );
      expect(screen.getByRole("status")).toHaveAttribute("data-color", color);
    }
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <MorphToast
        id="morph-a11y"
        title="Build succeeded"
        description="Zero warnings across 14 packages."
        variant="tint"
        color="success"
        autopilot={false}
        action={{ label: "View logs", onClick: () => {} }}
        onDismiss={() => {}}
      />,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
