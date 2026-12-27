import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { createRef } from "react";
import { MotionConfig } from "motion/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

let mockReducedMotion = false;

vi.mock("motion/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("motion/react")>();
  return {
    ...actual,
    useReducedMotion: () => mockReducedMotion,
  };
});

import {
  MotionLoader,
  type MotionLoaderVariant,
} from "../effects/motion-loader";
import { ConcentricSpinner } from "../effects/concentric-spinner";
import { DestructiveSpinner } from "../effects/destructive-spinner";
import { DotsRingSpinner } from "../effects/dots-ring-spinner";
import { LiquidWaveSpinner } from "../effects/liquid-wave-spinner";
import { OrbitalSpinner } from "../effects/orbital-spinner";
import { SparkSpinner } from "../effects/spark-spinner";
import type { SpinnerEffectColor } from "../effects/_shared/spinner-colors";
import { SuccessSpinner } from "../effects/success-spinner";
import { WarningSpinner } from "../effects/warning-spinner";

function renderWithMotion(ui: React.ReactElement) {
  return render(<MotionConfig reducedMotion="always">{ui}</MotionConfig>);
}

const EFFECT_CASES = [
  {
    name: "ConcentricSpinner",
    effect: "concentric",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <ConcentricSpinner {...props} />,
  },
  {
    name: "DestructiveSpinner",
    effect: "destructive",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <DestructiveSpinner {...props} />,
  },
  {
    name: "DotsRingSpinner",
    effect: "dots-ring",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <DotsRingSpinner {...props} />,
  },
  {
    name: "LiquidWaveSpinner",
    effect: "liquid-wave",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <LiquidWaveSpinner {...props} />,
  },
  {
    name: "MotionLoader",
    effect: "motion-loader",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <MotionLoader {...props} />,
  },
  {
    name: "OrbitalSpinner",
    effect: "orbital",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <OrbitalSpinner {...props} />,
  },
  {
    name: "SparkSpinner",
    effect: "spark",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <SparkSpinner {...props} />,
  },
  {
    name: "SuccessSpinner",
    effect: "success",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <SuccessSpinner {...props} />,
  },
  {
    name: "WarningSpinner",
    effect: "warning",
    renderEl: (props: {
      ref?: React.Ref<HTMLDivElement>;
      className?: string;
      label?: string;
    }) => <WarningSpinner {...props} />,
  },
] as const;

const ALL_17_COLORS: readonly SpinnerEffectColor[] = [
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

const MOTION_VARIANTS: readonly MotionLoaderVariant[] = [
  "spinner",
  "dots",
  "bars",
  "dot-matrix",
  "dither",
  "ascii",
  "ascii-line",
  "ascii-braille",
  "ascii-blocks",
  "ascii-bounce",
  "morph",
  "comet",
  "scramble",
  "metaballs",
  "newton",
  "helix",
  "percent",
];

afterEach(() => {
  mockReducedMotion = false;
  vi.useRealTimers();
});

describe("Spinner effect contract suite", () => {
  it.each(EFFECT_CASES)(
    "$name preserves data-slot, sets data-effect, forwards ref, and merges className",
    ({ effect, renderEl }) => {
      const ref = createRef<HTMLDivElement>();
      renderWithMotion(
        renderEl({
          ref,
          className: "custom-effect-class",
          label: `Loading ${effect}`,
        }),
      );

      const status = screen.getByRole("status", { name: `Loading ${effect}` });
      expect(status).toBeInTheDocument();
      expect(status).toHaveAttribute("data-slot", "spinner");
      expect(status).toHaveAttribute("data-effect", effect);
      expect(status).toHaveClass("custom-effect-class");
      expect(ref.current).toBe(status);
    },
  );

  it.each(EFFECT_CASES)(
    "$name honors prefers-reduced-motion without crashing",
    ({ effect, renderEl }) => {
      mockReducedMotion = true;
      renderWithMotion(renderEl({ label: `Static ${effect}` }));

      const status = screen.getByRole("status", { name: `Static ${effect}` });
      expect(status).toBeInTheDocument();
      expect(status).toHaveAttribute("data-effect", effect);
      if (effect === "spark") {
        expect(status.style.getPropertyValue("--spinner-play-state")).toBe(
          "paused",
        );
      }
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

describe("spinner.css custom property inheritance", () => {
  it("does not re-declare inherited spinner CSS variables inside .zen-spinner-* class blocks", () => {
    const cssPath = resolve(
      process.cwd(),
      "src/components/feedback/spinner/spinner.css",
    );
    const css = readFileSync(cssPath, "utf8");
    const classBlocks = [
      ...css.matchAll(/(\.zen-spinner-[a-z0-9-]+)\s*\{([^}]*)\}/g),
    ];

    expect(classBlocks.length).toBeGreaterThan(0);

    const forbiddenDeclarations =
      /--(?:spinner-speed|spinner-size|spinner-play-state|arm-index|length)\s*:/;

    for (const [, selector, body] of classBlocks) {
      expect(
        forbiddenDeclarations.test(body ?? ""),
        `${selector} must not re-declare inherited CSS custom properties`,
      ).toBe(false);
    }

    expect(css).toContain("var(--spinner-speed,");
    expect(css).toContain("var(--spinner-size,");
    expect(css).toContain("var(--spinner-play-state,");
    expect(css).toContain("var(--arm-index,");
    expect(css).toContain("var(--length,");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
  });
});

describe("Spinner effect behaviors & cleanup", () => {
  it("DestructiveSpinner overlay cycles steps and clears interval on unmount", () => {
    vi.useFakeTimers();
    const { unmount } = renderWithMotion(
      <DestructiveSpinner
        mode="overlay"
        icon="trash"
        steps={["Step one", "Step two"]}
        stepInterval={500}
      />,
    );

    expect(screen.getByText("Step one")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.getByText("Step two")).toBeInTheDocument();

    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("LiquidWaveSpinner cycles phrases and clears interval on unmount", () => {
    vi.useFakeTimers();
    const { unmount } = renderWithMotion(
      <LiquidWaveSpinner words={["Alpha", "Beta"]} interval={400} />,
    );

    act(() => {
      vi.advanceTimersByTime(400);
    });
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("MotionLoader renders all 17 variants and clears timers on unmount", () => {
    vi.useFakeTimers();
    for (const variant of MOTION_VARIANTS) {
      const { unmount } = renderWithMotion(
        <MotionLoader variant={variant} label={`Loader ${variant}`} />,
      );
      const status = screen.getByRole("status", { name: `Loader ${variant}` });
      expect(status).toHaveAttribute("data-variant", variant);
      unmount();
      expect(vi.getTimerCount()).toBe(0);
    }
  });

  it("OrbitalSpinner renders message across all placements", () => {
    const placements = ["top", "bottom", "left", "right"] as const;
    const { rerender } = renderWithMotion(
      <OrbitalSpinner message="Syncing" messagePlacement="top" />,
    );
    for (const placement of placements) {
      rerender(
        <MotionConfig reducedMotion="always">
          <OrbitalSpinner message="Syncing" messagePlacement={placement} />
        </MotionConfig>,
      );
      expect(screen.getByText("Syncing")).toBeInTheDocument();
    }
  });

  it("color-accepting spinners support all 17 palette roles", () => {
    const { rerender } = renderWithMotion(
      <DotsRingSpinner color="primary" label="Color check" />,
    );
    for (const color of ALL_17_COLORS) {
      rerender(
        <MotionConfig reducedMotion="always">
          <DotsRingSpinner color={color} label="Dots color" />
        </MotionConfig>,
      );
      expect(
        screen.getByRole("status", { name: "Dots color" }),
      ).toHaveAttribute("data-effect", "dots-ring");

      rerender(
        <MotionConfig reducedMotion="always">
          <SparkSpinner color={color} label="Spark color" />
        </MotionConfig>,
      );
      expect(
        screen.getByRole("status", { name: "Spark color" }),
      ).toHaveAttribute("data-effect", "spark");

      rerender(
        <MotionConfig reducedMotion="always">
          <ConcentricSpinner color={color} label="Concentric color" />
        </MotionConfig>,
      );
      expect(
        screen.getByRole("status", { name: "Concentric color" }),
      ).toHaveAttribute("data-effect", "concentric");

      rerender(
        <MotionConfig reducedMotion="always">
          <OrbitalSpinner color={color} label="Orbital color" />
        </MotionConfig>,
      );
      expect(
        screen.getByRole("status", { name: "Orbital color" }),
      ).toHaveAttribute("data-effect", "orbital");

      rerender(
        <MotionConfig reducedMotion="always">
          <LiquidWaveSpinner color={color} hideText label="Liquid color" />
        </MotionConfig>,
      );
      expect(
        screen.getByRole("status", { name: "Liquid color" }),
      ).toHaveAttribute("data-effect", "liquid-wave");

      rerender(
        <MotionConfig reducedMotion="always">
          <MotionLoader color={color} label="Motion color" />
        </MotionConfig>,
      );
      expect(
        screen.getByRole("status", { name: "Motion color" }),
      ).toHaveAttribute("data-effect", "motion-loader");
    }
  });
});
