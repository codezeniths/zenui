import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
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
  LOADER_COLOR_ROLES,
  type LoaderEffectColor,
} from "../effects/_shared/loader-colors";
import {
  TILE_SHIFT_FINISHES,
  TileShiftLoader,
} from "../effects/tile-shift-loader";
import {
  WORKFLOW_LOADER_VARIANTS,
  WorkflowLoader,
} from "../effects/workflow-loader";
import { GyroLoader } from "../effects/gyro-loader";

function renderWithMotion(ui: React.ReactElement) {
  return render(<MotionConfig reducedMotion="always">{ui}</MotionConfig>);
}

const EFFECT_CASES = [
  {
    name: "WorkflowLoader",
    effect: "workflow",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <WorkflowLoader {...props} />,
  },
  {
    name: "GyroLoader",
    effect: "gyro",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <GyroLoader title="" subtitle="" {...props} />,
  },
  {
    name: "TileShiftLoader",
    effect: "tile-shift",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <TileShiftLoader {...props} />,
  },
] as const;

const ALL_COLORS: readonly LoaderEffectColor[] = [
  ...LOADER_COLOR_ROLES,
  "neutral",
];

afterEach(() => {
  mockReducedMotion = false;
  vi.useRealTimers();
});

describe("Loader effect contract suite", () => {
  it.each(EFFECT_CASES)(
    "$name preserves data-slot, sets data-effect, forwards ref, and merges className",
    ({ effect, renderEl }) => {
      const ref = createRef<HTMLDivElement>();
      renderWithMotion(
        renderEl({
          ref,
          className: "custom-loader-effect",
          label: `Loading ${effect}`,
        }),
      );

      const status = screen.getByRole("status", { name: `Loading ${effect}` });
      expect(status).toBeInTheDocument();
      expect(status).toHaveAttribute("data-slot", "loader");
      expect(status).toHaveAttribute("data-effect", effect);
      expect(status).toHaveClass("custom-loader-effect");
      expect(ref.current).toBe(status);
    },
  );

  it.each(EFFECT_CASES)(
    "$name honors prefers-reduced-motion without starting step timers",
    ({ effect, renderEl }) => {
      vi.useFakeTimers();
      mockReducedMotion = true;
      renderWithMotion(renderEl({ label: `Static ${effect}` }));

      const status = screen.getByRole("status", { name: `Static ${effect}` });
      expect(status).toBeInTheDocument();
      expect(status).toHaveAttribute("data-effect", effect);
      expect(vi.getTimerCount()).toBe(0);
    },
  );

  it.each(EFFECT_CASES)(
    "$name has no axe accessibility violations",
    async ({ effect, renderEl }) => {
      const { container } = renderWithMotion(
        renderEl({ label: `Accessible ${effect}` }),
      );
      expect(await axe(container)).toHaveNoViolations();
    },
  );
});

describe("Loader effect behaviors & cleanup", () => {
  it("renders all 18 WorkflowLoader variants in overlay and inline modes", () => {
    const { rerender } = renderWithMotion(
      <WorkflowLoader variant="primary" label="Workflow test" />,
    );
    for (const variant of WORKFLOW_LOADER_VARIANTS) {
      rerender(
        <MotionConfig reducedMotion="always">
          <WorkflowLoader
            variant={variant}
            mode="overlay"
            label={`OV ${variant}`}
          />
        </MotionConfig>,
      );
      expect(
        screen.getByRole("status", { name: `OV ${variant}` }),
      ).toHaveAttribute("data-variant", variant);

      rerender(
        <MotionConfig reducedMotion="always">
          <WorkflowLoader
            variant={variant}
            mode="inline"
            label={`IN ${variant}`}
          />
        </MotionConfig>,
      );
      const inline = screen.getByRole("status", { name: `IN ${variant}` });
      expect(inline).toHaveAttribute("data-mode", "inline");
      expect(inline).toHaveAttribute("data-variant", variant);
    }
  });

  it("cycles WorkflowLoader steps and cleans up timers on unmount", () => {
    vi.useFakeTimers();

    const deploy = renderWithMotion(
      <WorkflowLoader
        variant="success"
        steps={["Deploy step 1", "Deploy step 2"]}
        stepInterval={500}
      />,
    );
    expect(screen.getByText("Deploy step 1")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.getByText("Deploy step 2")).toBeInTheDocument();
    deploy.unmount();
    expect(vi.getTimerCount()).toBe(0);

    const migration = renderWithMotion(
      <WorkflowLoader
        variant="warning"
        hint="Keep window open"
        steps={["Migrate step 1", "Migrate step 2"]}
        stepInterval={300}
      />,
    );
    expect(screen.getByText("Migrate step 1")).toBeInTheDocument();
    expect(screen.getByText("Keep window open")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.getByText("Migrate step 2")).toBeInTheDocument();
    migration.unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("renders GyroLoader exact 4 conic rings and supports speed override", () => {
    const { container } = renderWithMotion(<GyroLoader size="lg" speed={2} />);
    expect(screen.getByText("Configuring environment...")).toBeInTheDocument();
    const rings = container.querySelectorAll(".rounded-full");
    expect(rings.length).toBe(4);
    expect((rings[0] as HTMLElement).style.animationDuration).toBe("2s");
  });

  it("renders only the 5 active TileShiftLoader tiles and all 3 finishes", () => {
    const { rerender } = renderWithMotion(
      <TileShiftLoader
        size="lg"
        finish="matte"
        duration={3.2}
        label="Tile shift"
      />,
    );
    const status = screen.getByRole("status", { name: "Tile shift" });
    expect(status).toHaveClass("zen-tile-shift-stage");
    expect(status.querySelectorAll(".zen-tile")).toHaveLength(5);
    expect(status.querySelectorAll(".zen-tile-slot")).toHaveLength(0);
    for (let i = 1; i <= 5; i++) {
      expect(status.querySelector(`.zen-tile-square${i}`)).toBeInTheDocument();
    }
    expect(status.style.getPropertyValue("--loader-duration")).toBe("3.2s");

    for (const finish of TILE_SHIFT_FINISHES) {
      rerender(
        <MotionConfig reducedMotion="always">
          <TileShiftLoader finish={finish} label="Tile shift" />
        </MotionConfig>,
      );
      expect(
        screen.getByRole("status", { name: "Tile shift" }),
      ).toHaveAttribute("data-finish", finish);
    }
  });

  it("supports all 17 color roles plus neutral across all three loader effects", () => {
    const { rerender } = renderWithMotion(
      <TileShiftLoader color="primary" label="Color tile" />,
    );
    for (const color of ALL_COLORS) {
      rerender(
        <MotionConfig reducedMotion="always">
          <TileShiftLoader color={color} label="Color tile" />
        </MotionConfig>,
      );
      expect(
        screen.getByRole("status", { name: "Color tile" }),
      ).toHaveAttribute("data-color", color);

      rerender(
        <MotionConfig reducedMotion="always">
          <GyroLoader color={color} title="" subtitle="" label="Color gyro" />
        </MotionConfig>,
      );
      expect(
        screen.getByRole("status", { name: "Color gyro" }),
      ).toHaveAttribute("data-color", color);
    }
  });
});
