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
  IsometricLoader,
  IsometricSlidingBlocksLoader,
} from "../effects/isometric-loader";
import { DeployLoader } from "../effects/deploy-loader";
import { DestructiveLoader } from "../effects/destructive-loader";
import type { LoaderEffectColor } from "../effects/_shared/loader-colors";
import { MigrationLoader } from "../effects/migration-loader";

function renderWithMotion(ui: React.ReactElement) {
  return render(<MotionConfig reducedMotion="always">{ui}</MotionConfig>);
}

const EFFECT_CASES = [
  {
    name: "DeployLoader",
    effect: "deploy",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <DeployLoader {...props} />,
  },
  {
    name: "DestructiveLoader",
    effect: "destructive",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <DestructiveLoader {...props} />,
  },
  {
    name: "IsometricLoader",
    effect: "isometric",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <IsometricLoader {...props} />,
  },
  {
    name: "MigrationLoader",
    effect: "migration",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <MigrationLoader {...props} />,
  },
] as const;

const ALL_17_COLORS: readonly LoaderEffectColor[] = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
  "rose",
  "orange",
  "amber",
  "gold",
  "olive",
  "emerald",
  "teal",
  "cyan",
  "indigo",
  "violet",
  "fuchsia",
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
  it("supports inline mode for DeployLoader, DestructiveLoader, and MigrationLoader", async () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = renderWithMotion(
      <div>
        <DeployLoader ref={ref} mode="inline" label="Inline deploy" />
        <DestructiveLoader mode="inline" label="Inline purge" />
        <MigrationLoader mode="inline" label="Inline migration" />
      </div>,
    );

    const deploy = screen.getByRole("status", { name: "Inline deploy" });
    expect(deploy).toHaveAttribute("data-mode", "inline");
    expect(deploy).toHaveAttribute("data-slot", "loader");
    expect(ref.current).toBe(deploy);

    expect(
      screen.getByRole("status", { name: "Inline purge" }),
    ).toHaveAttribute("data-mode", "inline");
    expect(
      screen.getByRole("status", { name: "Inline migration" }),
    ).toHaveAttribute("data-mode", "inline");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("cycles overlay steps and cleans up interval timers on unmount", () => {
    vi.useFakeTimers();

    const deploy = renderWithMotion(
      <DeployLoader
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

    const purge = renderWithMotion(
      <DestructiveLoader
        steps={["Purge step 1", "Purge step 2"]}
        stepInterval={400}
      />,
    );
    expect(screen.getByText("Purge step 1")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(screen.getByText("Purge step 2")).toBeInTheDocument();
    purge.unmount();
    expect(vi.getTimerCount()).toBe(0);

    const migration = renderWithMotion(
      <MigrationLoader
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

  it("exports IsometricSlidingBlocksLoader alias and scales with size/duration", () => {
    expect(IsometricSlidingBlocksLoader).toBe(IsometricLoader);
    renderWithMotion(
      <IsometricLoader size="lg" duration={3.2} label="Scaled iso" />,
    );
    const status = screen.getByRole("status", { name: "Scaled iso" });
    expect(status).toHaveClass("zen-isometric-loader-stage");
    expect(
      status.querySelector(".zen-isometric-loader-box"),
    ).toBeInTheDocument();
    for (let i = 1; i <= 5; i++) {
      expect(status.querySelector(`.zen-iso-square${i}`)).toBeInTheDocument();
    }
    expect(status.style.getPropertyValue("--loader-duration")).toBe("3.2s");
    expect(status.style.getPropertyValue("--loader-square")).toBe("32px");
    expect(status.style.getPropertyValue("--loader-offset")).toBe("49px");
    expect(status.style.getPropertyValue("--loader-depth")).toBe("7px");
    expect(status.style.getPropertyValue("--loader-color-base")).toBe(
      "var(--primary)",
    );
  });

  it("applies CSS animation classes when motion is allowed and omits them under reduced motion", () => {
    mockReducedMotion = false;
    const { container, rerender } = render(
      <DeployLoader label="Active deploy" />,
    );
    expect(container.querySelector(".zen-loader-conic")).toBeInTheDocument();
    expect(
      container.querySelector(".zen-loader-dash-reverse"),
    ).toBeInTheDocument();

    rerender(<MigrationLoader label="Active migration" />);
    expect(container.querySelector(".zen-loader-radar")).toBeInTheDocument();
    expect(container.querySelector(".zen-loader-dash")).toBeInTheDocument();

    rerender(<DestructiveLoader label="Active purge" />);
    expect(container.querySelector(".zen-loader-conic")).toBeInTheDocument();
    expect(
      container.querySelector(".zen-loader-core-pulse"),
    ).toBeInTheDocument();

    mockReducedMotion = true;
    rerender(<MigrationLoader label="Reduced migration" />);
    expect(
      container.querySelector(".zen-loader-radar"),
    ).not.toBeInTheDocument();
    expect(container.querySelector(".zen-loader-dash")).not.toBeInTheDocument();
    expect(
      container.querySelector(".zen-loader-core-pulse"),
    ).not.toBeInTheDocument();
  });

  it("supports all 17 palette roles across all four loader effects", () => {
    const { rerender } = renderWithMotion(
      <IsometricLoader color="primary" label="Color iso" />,
    );

    for (const color of ALL_17_COLORS) {
      rerender(
        <MotionConfig reducedMotion="always">
          <IsometricLoader color={color} label="Color iso" />
        </MotionConfig>,
      );
      expect(screen.getByRole("status", { name: "Color iso" })).toHaveAttribute(
        "data-color",
        color,
      );

      rerender(
        <MotionConfig reducedMotion="always">
          <DeployLoader mode="inline" color={color} label="Color deploy" />
        </MotionConfig>,
      );
      expect(
        screen.getByRole("status", { name: "Color deploy" }),
      ).toHaveAttribute("data-color", color);

      rerender(
        <MotionConfig reducedMotion="always">
          <DestructiveLoader mode="inline" color={color} label="Color purge" />
        </MotionConfig>,
      );
      expect(
        screen.getByRole("status", { name: "Color purge" }),
      ).toHaveAttribute("data-color", color);

      rerender(
        <MotionConfig reducedMotion="always">
          <MigrationLoader mode="inline" color={color} label="Color migrate" />
        </MotionConfig>,
      );
      expect(
        screen.getByRole("status", { name: "Color migrate" }),
      ).toHaveAttribute("data-color", color);
    }
  });
});
