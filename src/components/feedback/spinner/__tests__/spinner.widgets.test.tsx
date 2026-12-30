import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { createRef } from "react";
import { MotionConfig } from "motion/react";

let mockReducedMotion = false;

vi.mock("motion/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("motion/react")>();
  return {
    ...actual,
    useReducedMotion: () => mockReducedMotion,
  };
});

import {
  StatusSpinner,
  type StatusSpinnerState,
  type StatusSpinnerVariant,
} from "../widgets/status-spinner";

const STATES: readonly StatusSpinnerState[] = [
  "loading",
  "success",
  "error",
  "warning",
];

const VARIANTS: readonly StatusSpinnerVariant[] = [
  "morph",
  "pathDraw",
  "elasticPop",
  "flipStamp",
];

function renderWithMotion(ui: React.ReactElement) {
  return render(<MotionConfig reducedMotion="always">{ui}</MotionConfig>);
}

afterEach(() => {
  mockReducedMotion = false;
});

describe("StatusSpinner", () => {
  it("forwards ref, merges className, and sets data-slot/status/variant", () => {
    const ref = createRef<HTMLDivElement>();
    renderWithMotion(
      <StatusSpinner
        ref={ref}
        status="loading"
        variant="morph"
        className="custom-status-spinner"
        label="Saving changes"
      />,
    );

    const status = screen.getByRole("status", { name: "Saving changes" });
    expect(status).toBeInTheDocument();
    expect(status).toHaveAttribute("data-slot", "status-spinner");
    expect(status).toHaveAttribute("data-status", "loading");
    expect(status).toHaveAttribute("data-variant", "morph");
    expect(status).toHaveClass("custom-status-spinner");
    expect(ref.current).toBe(status);
  });

  it("transitions cleanly across loading, success, error, and warning", () => {
    const { rerender } = renderWithMotion(<StatusSpinner status="loading" />);
    for (const state of STATES) {
      rerender(
        <MotionConfig reducedMotion="always">
          <StatusSpinner status={state} label={`State ${state}`} />
        </MotionConfig>,
      );
      const status = screen.getByRole("status", { name: `State ${state}` });
      expect(status).toHaveAttribute("data-status", state);
    }
  });

  it("supports all 4 motion variants", () => {
    const { rerender } = renderWithMotion(<StatusSpinner variant="morph" />);
    for (const variant of VARIANTS) {
      rerender(
        <MotionConfig reducedMotion="always">
          <StatusSpinner
            status="success"
            variant={variant}
            label={`Variant ${variant}`}
          />
        </MotionConfig>,
      );
      expect(
        screen.getByRole("status", { name: `Variant ${variant}` }),
      ).toHaveAttribute("data-variant", variant);
    }
  });

  it("drains perimeter ring when countdownProgress is supplied", () => {
    const { container } = renderWithMotion(
      <StatusSpinner status="success" countdownProgress={0.5} />,
    );
    const ring = container.querySelector('[data-slot="status-spinner-ring"]');
    expect(ring).toBeInTheDocument();
    expect(ring).toHaveAttribute("stroke-dashoffset", String(56.55 * 0.5));
  });

  it("honors prefers-reduced-motion", () => {
    mockReducedMotion = true;
    renderWithMotion(<StatusSpinner status="success" label="Static success" />);
    expect(
      screen.getByRole("status", { name: "Static success" }),
    ).toHaveAttribute("data-status", "success");
  });

  it("has no accessibility violations across all states", async () => {
    for (const state of STATES) {
      const { container, unmount } = renderWithMotion(
        <StatusSpinner status={state} label={`Accessible ${state}`} />,
      );
      expect(await axe(container)).toHaveNoViolations();
      unmount();
    }
  });
});
