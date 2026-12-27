import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { createRef } from "react";

import {
  CIRCULAR_PROGRESS_COLOR_ROLES,
  CircularProgressLoader,
  type CircularProgressLoaderTint,
} from "../widgets/circular-progress-loader";
import { AscendingStepLoader } from "../widgets/ascending-step-loader";
import { OverlayProgressLoader } from "../widgets/overlay-progress-loader";
import type { ProgressStep } from "../types";

const SAMPLE_STEPS: ProgressStep[] = [
  {
    detail: "Checking config files",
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

describe("AscendingStepLoader (widget)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders active step card, history deck capped at 3, and synchronized header", () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <AscendingStepLoader
        ref={ref}
        steps={SAMPLE_STEPS}
        currentStepIndex={3}
        className="custom-stage"
      />,
    );

    const root = container.querySelector('[data-slot="ascending-step-stage"]');
    expect(root).toBeTruthy();
    expect(root).toHaveClass("custom-stage");
    expect(ref.current).toBe(root);
    expect(screen.getByText("Publish artifacts...")).toBeTruthy();
    expect(screen.getByText("Prepare environment")).toBeTruthy();
    expect(screen.getByText("Compile bundle")).toBeTruthy();
    expect(screen.getByText("Verify release")).toBeTruthy();
  });

  it("renders terminal success and error states cleanly", () => {
    const { rerender } = render(
      <AscendingStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={4}
        status="success"
      />,
    );
    expect(screen.getByText("Process Complete")).toBeTruthy();
    expect(screen.getByText("Workflow Succeeded")).toBeTruthy();
    expect(screen.getByText("100%")).toBeTruthy();

    rerender(
      <AscendingStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={1}
        status="error"
        errorMessage="Build failed"
      />,
    );
    expect(screen.getByText("Build failed")).toBeTruthy();
  });

  it("honors prefers-reduced-motion: reduce and has no accessibility violations", async () => {
    const restore = mockReducedMotion(true);
    try {
      const { container } = render(
        <AscendingStepLoader
          steps={SAMPLE_STEPS}
          currentStepIndex={1}
          stepProgress={45}
        />,
      );
      expect(
        container.querySelector('[data-slot="ascending-step-stage"]'),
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

describe("OverlayProgressLoader (widget)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders status overlay for container scope and dialog for fullscreen scope", () => {
    const ref = createRef<HTMLDivElement>();
    const { rerender } = render(
      <OverlayProgressLoader
        ref={ref}
        scope="container"
        className="custom-overlay"
        contentClassName="custom-panel"
      >
        Loading content
      </OverlayProgressLoader>,
    );

    const status = screen.getByRole("status", { name: "Progress overlay" });
    expect(status).toHaveAttribute("data-slot", "progress-overlay");
    expect(status).toHaveAttribute("data-scope", "container");
    expect(status).toHaveClass("custom-overlay");
    expect(ref.current).toBe(status);
    expect(
      status.querySelector('[data-slot="progress-overlay-content"]'),
    ).toHaveClass("custom-panel");

    rerender(
      <OverlayProgressLoader scope="fullscreen" aria-label="Deployment lock">
        Publishing release
      </OverlayProgressLoader>,
    );
    const dialog = screen.getByRole("dialog", { name: "Deployment lock" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAttribute("data-scope", "fullscreen");
  });

  it("returns null when open is false", () => {
    const { container } = render(
      <OverlayProgressLoader open={false}>Hidden</OverlayProgressLoader>,
    );
    expect(container.firstChild).toBeNull();
  });

  it("honors prefers-reduced-motion: reduce and passes axe", async () => {
    const restore = mockReducedMotion(true);
    try {
      const { container } = render(
        <OverlayProgressLoader scope="fullscreen" aria-label="Syncing">
          Syncing workspace
        </OverlayProgressLoader>,
      );
      expect(
        container.querySelector('[data-slot="progress-overlay"]'),
      ).toHaveAttribute("data-reduced-motion", "true");
      expect(await axe(container)).toHaveNoViolations();
    } finally {
      restore();
    }
  });
});
