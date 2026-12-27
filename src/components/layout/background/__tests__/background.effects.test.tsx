import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { type ComponentProps, type ReactNode } from "react";
import { axe } from "vitest-axe";
import { render } from "@testing-library/react";

vi.mock("@react-three/fiber", () => ({
  Canvas: ({
    children,
    className,
  }: {
    children?: ReactNode;
    className?: string;
  }) => (
    <div data-mock-canvas="r3f" className={className}>
      {children}
    </div>
  ),
  useFrame: () => {},
  useThree: () => ({ size: { width: 400, height: 300 } }),
}));

import { GRID_VARIANT_CLASSES, GridPattern } from "../effects/grid-pattern";
import { AnimatedGridPattern } from "../effects/animated-grid-pattern";
import { BackgroundBeams } from "../effects/background-beams";
import { BackgroundPaths } from "../effects/background-paths";
import { BackgroundRippleEffect } from "../effects/background-ripple-effect";
import { CanvasRevealEffect } from "../effects/canvas-reveal-effect";
import { createNoise } from "../effects/_shared/noise";
import { DotField } from "../effects/dot-field";
import { DotPattern } from "../effects/dot-pattern";
import { getPatternFadeStyle } from "../effects/_shared/fade-mask";
import { InkBackground } from "../effects/ink-background";
import { InteractiveGridPattern } from "../effects/interactive-grid";
import { LightRays } from "../effects/light-rays";
import { LiquidGlass } from "../effects/liquid-glass";
import { MaskContainer } from "../effects/mask-container";
import { NoiseTexture } from "../effects/noise-texture";
import { RetroGrid } from "../effects/retro-grid";
import { Ripple } from "../effects/ripple";
import { ShapeHero } from "../effects/shape-hero";
import { Spotlight } from "../effects/spotlight";
import { StripedPattern } from "../effects/striped-pattern";
import { TopoBackground } from "../effects/topo-background";

interface EffectEntry {
  name: string;
  isCanvasOrShader?: boolean;
  render: (className: string) => ReactNode;
}

const EFFECTS: ReadonlyArray<EffectEntry> = [
  {
    name: "animated-grid-pattern",
    render: (className) => <AnimatedGridPattern className={className} />,
  },
  {
    name: "background-beams",
    render: (className) => <BackgroundBeams className={className} />,
  },
  {
    name: "background-paths",
    isCanvasOrShader: true,
    render: (className) => <BackgroundPaths className={className} />,
  },
  {
    name: "background-ripple-effect",
    render: (className) => (
      <BackgroundRippleEffect rows={3} cols={4} className={className} />
    ),
  },
  {
    name: "canvas-reveal-effect",
    isCanvasOrShader: true,
    render: (className) => <CanvasRevealEffect className={className} />,
  },
  {
    name: "dot-field",
    isCanvasOrShader: true,
    render: (className) => <DotField className={className} />,
  },
  {
    name: "dot-pattern",
    render: (className) => <DotPattern className={className} />,
  },
  {
    name: "grid-pattern",
    render: (className) => (
      <GridPattern squares={[[1, 1]]} className={className} />
    ),
  },
  {
    name: "ink-background",
    isCanvasOrShader: true,
    render: (className) => <InkBackground className={className} />,
  },
  {
    name: "interactive-grid",
    render: (className) => (
      <InteractiveGridPattern squares={[4, 3]} className={className} />
    ),
  },
  {
    name: "light-rays",
    render: (className) => <LightRays count={3} className={className} />,
  },
  {
    name: "liquid-glass",
    render: (className) => (
      <LiquidGlass className={className}>Glass content</LiquidGlass>
    ),
  },
  {
    name: "mask-container",
    render: (className) => (
      <MaskContainer revealText="Revealed" className={className}>
        Base copy
      </MaskContainer>
    ),
  },
  {
    name: "noise-texture",
    render: (className) => <NoiseTexture className={className} />,
  },
  {
    name: "retro-grid",
    isCanvasOrShader: true,
    render: (className) => <RetroGrid className={className} />,
  },
  {
    name: "ripple",
    render: (className) => <Ripple numCircles={4} className={className} />,
  },
  {
    name: "shape-hero",
    render: (className) => <ShapeHero className={className} />,
  },
  {
    name: "spotlight",
    render: (className) => <Spotlight className={className} />,
  },
  {
    name: "striped-pattern",
    render: (className) => <StripedPattern className={className} />,
  },
  {
    name: "topo-background",
    isCanvasOrShader: true,
    render: (className) => <TopoBackground className={className} />,
  },
];

function stubMatchMedia(reduced: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reduced && query === "(prefers-reduced-motion: reduce)",
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

describe("background effect shared helpers", () => {
  it("returns undefined for fade='none' and maskImage for directional fades", () => {
    expect(getPatternFadeStyle("none")).toBeUndefined();
    expect(getPatternFadeStyle("radial")?.maskImage).toContain("radial");
    expect(getPatternFadeStyle("vertical")?.maskImage).toContain("linear");
  });

  it("generates deterministic seeded noise", () => {
    const a = createNoise(42);
    const b = createNoise(42);
    expect(a(0.3, 0.7, 0.1)).toBe(b(0.3, 0.7, 0.1));
  });
});

describe("background effects contract (20 effects)", () => {
  const disconnectResize = vi.fn();
  const disconnectIntersection = vi.fn();
  const disconnectMutation = vi.fn();

  beforeEach(() => {
    disconnectResize.mockClear();
    disconnectIntersection.mockClear();
    disconnectMutation.mockClear();

    stubMatchMedia(false);

    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = disconnectResize;
      },
    );
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = disconnectIntersection;
      },
    );
    vi.stubGlobal(
      "MutationObserver",
      class {
        observe = vi.fn();
        disconnect = disconnectMutation;
        takeRecords = () => [];
      },
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  for (const effect of EFFECTS) {
    describe(effect.name, () => {
      it("mounts with data-effect, merges className, and unmounts cleanly", () => {
        const { container, unmount } = render(
          effect.render("custom-bg-effect-class"),
        );
        const root = container.querySelector(`[data-effect="${effect.name}"]`);
        expect(root).toBeInTheDocument();
        expect(root).toHaveClass("custom-bg-effect-class");
        expect(() => unmount()).not.toThrow();
      });

      it("renders cleanly under prefers-reduced-motion", () => {
        stubMatchMedia(true);
        const { container, unmount } = render(effect.render("reduced-class"));
        const root = container.querySelector(`[data-effect="${effect.name}"]`);
        expect(root).toBeInTheDocument();
        expect(() => unmount()).not.toThrow();
      });

      if (!effect.isCanvasOrShader) {
        it("passes vitest-axe accessibility checks", async () => {
          const { container } = render(
            (
              <div className="bg-background text-foreground relative h-64 w-64">
                {effect.render("")}
              </div>
            ) satisfies ComponentProps<"div">["children"],
          );
          const results = await axe(container);
          expect(results.violations).toHaveLength(0);
        });
      }
    });
  }

  it("disconnects observers when interactive effects unmount", () => {
    const { unmount } = render(
      <>
        <RetroGrid />
        <ShapeHero />
        <AnimatedGridPattern />
      </>,
    );
    unmount();
    expect(disconnectResize).toHaveBeenCalled();
    expect(disconnectIntersection).toHaveBeenCalled();
    expect(disconnectMutation).toHaveBeenCalled();
  });

  it("re-exports GRID_VARIANT_CLASSES from grid-pattern for parity", () => {
    expect(GRID_VARIANT_CLASSES.primary).toBe("zen-bg-grid-line-primary");
    expect(GRID_VARIANT_CLASSES.violet).toBe("zen-bg-grid-line-violet");
  });

  it("uses var(--violet) on BackgroundRippleEffect violet variant", () => {
    const { container } = render(
      <BackgroundRippleEffect rows={2} cols={2} variant="violet" />,
    );
    const root = container.querySelector(
      '[data-effect="background-ripple-effect"]',
    );
    expect(root?.getAttribute("style")).toContain("var(--violet)");
    expect(root?.getAttribute("style")).not.toContain("--accent-violet");
  });

  it("renders InkBackground static fallback heading when WebGL2 is unavailable", async () => {
    const { container, findByRole } = render(
      <InkBackground text="Fallback headline" />,
    );
    const heading = await findByRole("heading", { name: "Fallback headline" });
    expect(heading).not.toHaveClass("sr-only");
    expect(
      container.querySelector('[data-effect="ink-background"]'),
    ).toBeInTheDocument();
  });
});
