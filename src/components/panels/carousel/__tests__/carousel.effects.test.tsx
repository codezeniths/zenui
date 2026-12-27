import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { createRef } from "react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { CarouselContent, CarouselItem } from "../index";
import { CardsCarousel } from "../effects/cards-carousel";
import { computeMarqueeVelocityFactor } from "../effects/_shared/plugins/marquee-plugin";
import { CoverflowCarousel } from "../effects/coverflow-carousel";
import { CubeCarousel } from "../effects/cube-carousel";
import { FadeCarousel } from "../effects/fade-carousel";
import { FlipCarousel } from "../effects/flip-carousel";
import { Interactive3DCarousel } from "../effects/interactive-3d-carousel";
import { MarqueeCarousel } from "../effects/marquee-carousel";
import { OpacityCarousel } from "../effects/opacity-carousel";
import { ParallaxCarousel } from "../effects/parallax-carousel";
import { ScaleCarousel } from "../effects/scale-carousel";
import { WheelCarousel } from "../effects/wheel-carousel";

function SlideDeck() {
  return (
    <CarouselContent>
      <CarouselItem>
        <div data-slide-target>Slide 1</div>
      </CarouselItem>
      <CarouselItem>
        <div data-slide-target>Slide 2</div>
      </CarouselItem>
      <CarouselItem>
        <div data-slide-target>Slide 3</div>
      </CarouselItem>
    </CarouselContent>
  );
}

const EFFECTS = [
  {
    name: "cards",
    Component: CardsCarousel,
    extraAssertions: (container: HTMLElement) => {
      expect(container.querySelector('[data-effect="cards"]')).toHaveStyle({
        perspective: "1200px",
      });
    },
  },
  {
    name: "coverflow",
    Component: CoverflowCarousel,
    extraAssertions: (container: HTMLElement) => {
      expect(container.querySelector('[data-effect="coverflow"]')).toHaveStyle({
        perspective: "1200px",
      });
    },
  },
  {
    name: "cube",
    Component: CubeCarousel,
    extraAssertions: (container: HTMLElement) => {
      expect(container.querySelector('[data-effect="cube"]')).toHaveStyle({
        perspective: "1200px",
      });
    },
  },
  {
    name: "fade",
    Component: FadeCarousel,
  },
  {
    name: "flip",
    Component: FlipCarousel,
    extraAssertions: (container: HTMLElement) => {
      expect(container.querySelector('[data-effect="flip"]')).toHaveStyle({
        perspective: "1200px",
      });
    },
  },
  {
    name: "interactive-3d",
    Component: Interactive3DCarousel,
    extraAssertions: (container: HTMLElement) => {
      expect(
        container.querySelector('[data-effect="interactive-3d"]'),
      ).toHaveStyle({
        perspective: "1500px",
      });
    },
  },
  {
    name: "marquee",
    Component: MarqueeCarousel,
  },
  {
    name: "opacity",
    Component: OpacityCarousel,
  },
  {
    name: "parallax",
    Component: ParallaxCarousel,
  },
  {
    name: "scale",
    Component: ScaleCarousel,
  },
  {
    name: "wheel",
    Component: WheelCarousel,
    extraAssertions: (container: HTMLElement) => {
      expect(container.querySelector('[data-effect="wheel"]')).toHaveStyle({
        perspective: "1500px",
      });
    },
  },
] as const;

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

describe("carousel marquee plugin helpers", () => {
  it("computes smooth C1 velocity factor bounds", () => {
    expect(computeMarqueeVelocityFactor(-0.5)).toBeCloseTo(1, 5);
    expect(computeMarqueeVelocityFactor(0)).toBeCloseTo(1, 5);
    expect(computeMarqueeVelocityFactor(0.5)).toBeCloseTo(0.5, 5);
    expect(computeMarqueeVelocityFactor(1)).toBeCloseTo(0, 5);
    expect(computeMarqueeVelocityFactor(2)).toBeCloseTo(0, 5);
  });
});

describe("carousel effects contract", () => {
  beforeEach(() => {
    stubMatchMedia(false);
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  for (const effect of EFFECTS) {
    describe(effect.name, () => {
      it("preserves data-slot, sets data-effect, forwards ref, and merges className", () => {
        const ref = createRef<HTMLDivElement>();
        const { Component } = effect;
        const { container, unmount } = render(
          <Component
            ref={ref}
            aria-label={`${effect.name} carousel`}
            className="custom-carousel-class"
          >
            <SlideDeck />
          </Component>,
        );

        const root = screen.getByRole("region", {
          name: `${effect.name} carousel`,
        });

        expect(root).toHaveAttribute("data-slot", "carousel");
        expect(root).toHaveAttribute("data-effect", effect.name);
        expect(root).toHaveClass("custom-carousel-class");
        expect(ref.current).toBe(root);

        if ("extraAssertions" in effect) {
          effect.extraAssertions(container);
        }

        expect(() => unmount()).not.toThrow();
        expect(
          container.querySelector("[data-cube-floor-shadow]"),
        ).not.toBeInTheDocument();
        expect(
          container.querySelector("[data-flip-floor-shadow]"),
        ).not.toBeInTheDocument();
        expect(
          container.querySelector("[data-flip-glare]"),
        ).not.toBeInTheDocument();
      });

      it("renders statically under prefers-reduced-motion", () => {
        stubMatchMedia(true);
        const { Component } = effect;
        const { container, unmount } = render(
          <Component aria-label={`${effect.name} reduced`}>
            <SlideDeck />
          </Component>,
        );

        const root = container.querySelector(`[data-effect="${effect.name}"]`);
        expect(root).toBeInTheDocument();
        expect(root).not.toHaveStyle({ perspective: "1200px" });
        expect(root).not.toHaveStyle({ perspective: "1500px" });
        expect(
          container.querySelector("[data-cube-floor-shadow]"),
        ).not.toBeInTheDocument();
        expect(
          container.querySelector("[data-flip-floor-shadow]"),
        ).not.toBeInTheDocument();
        expect(() => unmount()).not.toThrow();
      });

      it("has no accessibility violations", async () => {
        const { Component } = effect;
        const { container } = render(
          <Component aria-label={`${effect.name} accessible`}>
            <SlideDeck />
          </Component>,
        );
        expect(await axe(container)).toHaveNoViolations();
      });
    });
  }

  it("cleans up marquee timers safely on unmount", () => {
    vi.useFakeTimers();
    const { unmount } = render(
      <MarqueeCarousel aria-label="marquee timer cleanup" startDelay={250}>
        <SlideDeck />
      </MarqueeCarousel>,
    );
    unmount();
    expect(() => vi.runAllTimers()).not.toThrow();
    vi.useRealTimers();
  });

  it("mounts and cleans up cube floor shadow and flip glare overlays", () => {
    const cube = render(
      <CubeCarousel aria-label="cube shadow check" shadow>
        <SlideDeck />
      </CubeCarousel>,
    );
    expect(
      cube.container.querySelector("[data-cube-floor-shadow]"),
    ).toBeInTheDocument();
    cube.unmount();
    expect(
      cube.container.querySelector("[data-cube-floor-shadow]"),
    ).not.toBeInTheDocument();

    const flip = render(
      <FlipCarousel aria-label="flip glare check" glare shadow>
        <SlideDeck />
      </FlipCarousel>,
    );
    expect(
      flip.container.querySelector("[data-flip-floor-shadow]"),
    ).toBeInTheDocument();
    expect(
      flip.container.querySelectorAll("[data-flip-glare]").length,
    ).toBeGreaterThan(0);
    flip.unmount();
    expect(
      flip.container.querySelector("[data-flip-floor-shadow]"),
    ).not.toBeInTheDocument();
    expect(
      flip.container.querySelector("[data-flip-glare]"),
    ).not.toBeInTheDocument();
  });

  it("ships restored 3D CSS utilities, .zen-* aliases, and reduced-motion rules", () => {
    const css = readFileSync(
      resolve(process.cwd(), "src/components/panels/carousel/carousel.css"),
      "utf8",
    );
    for (const selector of [
      ".zen-carousel-track-vertical",
      '[data-slot="carousel-viewport"]',
      ".carousel-perspective-1200",
      ".zen-carousel-perspective-1200",
      ".carousel-perspective-1500",
      ".zen-carousel-perspective-1500",
      ".carousel-preserve-3d",
      ".zen-carousel-preserve-3d",
      ".carousel-backface-hidden",
      ".zen-carousel-backface-hidden",
      ".carousel-gpu",
      ".zen-carousel-gpu",
      ".interactive-3d-wrapper",
      ".zen-interactive-3d-wrapper",
      "@media (prefers-reduced-motion: reduce)",
    ]) {
      expect(css).toContain(selector);
    }
  });
});
