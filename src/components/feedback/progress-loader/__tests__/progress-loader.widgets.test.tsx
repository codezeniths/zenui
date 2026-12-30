import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { createRef } from "react";

import {
  CIRCULAR_PROGRESS_COLOR_ROLES,
  CircularProgressLoader,
  type CircularProgressLoaderTint,
} from "../widgets/circular-progress-loader";
import { LiquidWaveProgressLoader } from "../widgets/liquid-wave-progress-loader";
import { MultiStepLoader } from "../widgets/multi-step-loader";
import type { ProgressStep } from "../types";

const SAMPLE_STEPS: ProgressStep[] = [
  {
    description: "Checking config files",
    id: "prepare",
    label: "Prepare environment",
  },
  {
    detail: "Bundling runtime modules",
    id: "compile",
    label: "Compile bundle",
  },
  { detail: "Running smoke suite", id: "verify", label: "Verify release" },
  { detail: "Updating edge nodes", id: "publish", label: "Publish artifacts" },
];

const ALL_TINTS: readonly CircularProgressLoaderTint[] = [
  ...CIRCULAR_PROGRESS_COLOR_ROLES,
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

describe("MultiStepLoader (widget)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders list, drawer, stack, and ascending non-overlapping two-zone modes", () => {
    const ref = createRef<HTMLDivElement>();
    const { container, rerender } = render(
      <MultiStepLoader
        ref={ref}
        steps={SAMPLE_STEPS}
        currentStepIndex={1}
        mode="list"
        className="custom-loader"
      />,
    );

    const root = container.querySelector('[data-slot="multi-step-loader"]');
    expect(root).toHaveAttribute("data-mode", "list");
    expect(root).toHaveClass("custom-loader");
    expect(ref.current).toBe(root);
    // description fallback works when detail is omitted
    expect(screen.getByText("Checking config files")).toBeTruthy();

    rerender(
      <MultiStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={2}
        mode="drawer"
      />,
    );
    expect(screen.getByText("2 completed steps")).toBeTruthy();

    rerender(
      <MultiStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={1}
        mode="stack"
      />,
    );
    expect(container.querySelector('[data-mode="stack"]')).toBeTruthy();

    rerender(
      <MultiStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={3}
        mode="ascending"
      />,
    );
    expect(
      container.querySelector('[data-slot="ascending-step-stage"]'),
    ).toBeTruthy();
    expect(container.querySelector('[data-slot="history-deck"]')).toBeTruthy();
    expect(
      container.querySelectorAll('[data-slot="history-step-card"]'),
    ).toHaveLength(3);
    expect(
      container.querySelector('[data-slot="active-step-card"]'),
    ).toBeTruthy();
    expect(screen.getByText("Publish artifacts...")).toBeTruthy();
    expect(screen.getByText("Prepare environment")).toBeTruthy();
    expect(screen.getByText("Compile bundle")).toBeTruthy();
    expect(screen.getByText("Verify release")).toBeTruthy();
  });

  it("supports all 4 interchangeable indicators and optical blur counter", () => {
    const { container, rerender } = render(
      <MultiStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={1}
        indicator="blocks"
        counter="blur"
      />,
    );
    expect(
      container.querySelector('[data-slot="progress-blocks"]'),
    ).toBeTruthy();
    expect(
      container.querySelector('[data-effect="blur-progress-count"]'),
    ).toBeTruthy();

    rerender(
      <MultiStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={1}
        indicator="circular"
      />,
    );
    expect(
      container.querySelector('[data-slot="circular-progress-loader"]'),
    ).toBeTruthy();

    rerender(
      <MultiStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={1}
        indicator="liquid-wave"
      />,
    );
    expect(
      container.querySelector('[data-slot="liquid-wave-progress-loader"]'),
    ).toBeTruthy();
  });

  it("supports inline container and fullscreen modal overlay framing with Escape dismissal", () => {
    const onClose = vi.fn();
    const { rerender } = render(
      <MultiStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={1}
        mode="ascending"
        overlay="container"
      />,
    );
    expect(screen.getByRole("status")).toHaveAttribute(
      "data-scope",
      "container",
    );

    rerender(
      <MultiStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={1}
        mode="drawer"
        overlay="fullscreen"
        onClose={onClose}
      />,
    );
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAttribute("data-scope", "fullscreen");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("keeps all completed steps readable and expandable after completion in drawer and ascending modes", () => {
    const { container, rerender } = render(
      <MultiStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={3}
        mode="drawer"
        status="success"
      />,
    );

    const drawerToggle = screen.getByRole("button", {
      name: "4 completed steps",
    });
    expect(drawerToggle).toBeTruthy();
    fireEvent.click(drawerToggle);
    expect(screen.getByText("Prepare environment")).toBeTruthy();
    expect(screen.getByText("Checking config files")).toBeTruthy();
    expect(screen.getByText("Publish artifacts")).toBeTruthy();

    rerender(
      <MultiStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={3}
        mode="ascending"
        status="success"
      />,
    );
    expect(screen.getByText("Workflow Succeeded")).toBeTruthy();
    expect(
      container.querySelectorAll('[data-slot="history-step-card"]'),
    ).toHaveLength(4);

    const historyToggle = screen.getByRole("button", {
      name: "4 completed steps",
    });
    expect(historyToggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(historyToggle);
    expect(historyToggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Checking config files")).toBeTruthy();
    expect(screen.getByText("Updating edge nodes")).toBeTruthy();
  });

  it("renders terminal success and error states cleanly", () => {
    const { rerender } = render(
      <MultiStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={3}
        mode="ascending"
        status="success"
      />,
    );
    expect(screen.getByText("Process Complete")).toBeTruthy();
    expect(screen.getByText("Workflow Succeeded")).toBeTruthy();
    expect(screen.getByText("100%")).toBeTruthy();

    rerender(
      <MultiStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={1}
        mode="ascending"
        status="error"
        errorMessage="Build failed"
      />,
    );
    expect(screen.getByText("Build failed")).toBeTruthy();
  });

  it("honors prefers-reduced-motion: reduce and passes axe", async () => {
    const restore = mockReducedMotion(true);
    try {
      const { container } = render(
        <MultiStepLoader
          steps={SAMPLE_STEPS}
          currentStepIndex={1}
          mode="ascending"
          stepProgress={45}
        />,
      );
      expect(
        container.querySelector('[data-slot="multi-step-loader"]'),
      ).toHaveAttribute("data-reduced-motion", "true");
      expect(await axe(container)).toHaveNoViolations();
    } finally {
      restore();
    }
  });
});

describe("CircularProgressLoader (widget)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders accessible progressbar with ref forwarding, variants, and sizes", () => {
    const ref = createRef<HTMLDivElement>();
    const { container, rerender } = render(
      <CircularProgressLoader
        ref={ref}
        value={64}
        size="lg"
        tint="violet"
        variant="glass"
        label="Syncing"
        className="custom-ring"
      />,
    );

    const bar = screen.getByRole("progressbar", { name: "Syncing" });
    expect(bar).toHaveAttribute("data-slot", "circular-progress-loader");
    expect(bar).toHaveAttribute("data-variant", "glass");
    expect(bar).toHaveAttribute("data-tint", "violet");
    expect(bar).toHaveAttribute("data-size", "lg");
    expect(bar).toHaveAttribute("aria-valuenow", "64");
    expect(bar).toHaveClass("custom-ring");
    expect(ref.current).toBe(bar);
    expect(container.querySelector(".glass-panel")).toBeTruthy();

    rerender(
      <CircularProgressLoader indeterminate tint="primary" label="Waiting" />,
    );
    expect(
      screen.getByRole("progressbar", { name: "Waiting" }),
    ).not.toHaveAttribute("aria-valuenow");
  });

  it("supports all 17 semantic/categorical tints plus neutral and default", () => {
    const { container } = render(
      <div>
        {ALL_TINTS.map((tint) => (
          <CircularProgressLoader
            key={tint}
            value={70}
            tint={tint}
            label={`${tint} ring`}
          />
        ))}
      </div>,
    );

    for (const tint of ALL_TINTS) {
      expect(
        container.querySelector(
          `[data-slot="circular-progress-loader"][data-tint="${tint}"]`,
        ),
      ).toBeTruthy();
    }
  });

  it("marks completion at 100%, honors reduced motion, and passes axe", async () => {
    const restore = mockReducedMotion(true);
    try {
      const { container } = render(
        <CircularProgressLoader
          value={100}
          variant="glow"
          tint="emerald"
          label="Complete"
        />,
      );
      const bar = screen.getByRole("progressbar", { name: "Complete" });
      expect(bar).toHaveAttribute("data-complete", "true");
      expect(bar).toHaveAttribute("data-reduced-motion", "true");
      expect(await axe(container)).toHaveNoViolations();
    } finally {
      restore();
    }
  });
});

describe("LiquidWaveProgressLoader (widget)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders accessible progressbar with pure-vector glass dome, ref forwarding, and attributes", () => {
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
    expect(bar).toHaveAttribute("data-variant", "liquid-glass");
    expect(bar).toHaveAttribute("data-shape", "rounded");
    expect(bar).toHaveAttribute("data-tint", "teal");
    expect(bar).toHaveAttribute("data-size", "lg");
    expect(bar).toHaveAttribute("aria-valuenow", "58");
    expect(bar).toHaveClass("custom-wave");
    expect(ref.current).toBe(bar);
    // Zero WebGL canvases (prevents context-loss white washout)
    expect(container.querySelector("canvas")).toBeNull();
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
          `[data-slot="liquid-wave-progress-loader"][data-tint="${tint}"]`,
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
