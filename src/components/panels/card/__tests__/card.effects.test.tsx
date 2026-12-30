import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { axe } from "vitest-axe";
import { createRef } from "react";

import {
  CARD_EFFECT_TONES,
  resolveCardToneColor,
  toneAlpha,
} from "../effects/_shared/tone-utils";
import { CardBody, PerspectiveCard } from "../effects/perspective-card";
import { AmbientGlowCard } from "../effects/ambient-glow";
import { BorderBeamCard } from "../effects/border-beam";
import { CardSpotlight } from "../effects/card-spotlight";
import { CometCard } from "../effects/comet-card";
import { GradientHoverCard } from "../effects/gradient-hover-border";
import { GradientWashCard } from "../effects/gradient-wash";
import { Interactive3DCard } from "../effects/interactive-3d-card";
import { LiquidGlassCard } from "../effects/liquid-glass";
import { MagicCard } from "../effects/magic-card";
import { ShineBorderCard } from "../effects/shine-border";

const EFFECTS = [
  {
    name: "ambient-glow",
    render: (props: Record<string, unknown>) => (
      <AmbientGlowCard {...props}>Content</AmbientGlowCard>
    ),
    renderAsChild: () => (
      <AmbientGlowCard asChild>
        <a href="#ambient">Ambient link</a>
      </AmbientGlowCard>
    ),
  },
  {
    name: "border-beam",
    render: (props: Record<string, unknown>) => (
      <BorderBeamCard {...props}>Content</BorderBeamCard>
    ),
    renderAsChild: () => (
      <BorderBeamCard asChild>
        <a href="#beam">Beam link</a>
      </BorderBeamCard>
    ),
  },
  {
    name: "card-spotlight",
    render: (props: Record<string, unknown>) => (
      <CardSpotlight {...props}>Content</CardSpotlight>
    ),
    renderAsChild: () => (
      <CardSpotlight asChild>
        <a href="#spotlight">Spotlight link</a>
      </CardSpotlight>
    ),
  },
  {
    name: "comet-card",
    render: (props: Record<string, unknown>) => (
      <CometCard {...props}>Content</CometCard>
    ),
    renderAsChild: () => (
      <CometCard asChild>
        <a href="#comet">Comet link</a>
      </CometCard>
    ),
  },
  {
    name: "gradient-hover-border",
    render: (props: Record<string, unknown>) => (
      <GradientHoverCard {...props}>Content</GradientHoverCard>
    ),
    renderAsChild: () => (
      <GradientHoverCard asChild>
        <a href="#hover-border">Hover border link</a>
      </GradientHoverCard>
    ),
  },
  {
    name: "gradient-wash",
    render: (props: Record<string, unknown>) => (
      <GradientWashCard {...props}>Content</GradientWashCard>
    ),
    renderAsChild: () => (
      <GradientWashCard asChild>
        <a href="#wash">Wash link</a>
      </GradientWashCard>
    ),
  },
  {
    name: "interactive-3d-card",
    render: (props: Record<string, unknown>) => (
      <Interactive3DCard {...props}>Content</Interactive3DCard>
    ),
    renderAsChild: () => (
      <Interactive3DCard asChild>
        <a href="#tilt">Tilt link</a>
      </Interactive3DCard>
    ),
  },
  {
    name: "liquid-glass",
    render: (props: Record<string, unknown>) => (
      <LiquidGlassCard {...props}>Content</LiquidGlassCard>
    ),
    renderAsChild: () => (
      <LiquidGlassCard asChild>
        <a href="#glass">Glass link</a>
      </LiquidGlassCard>
    ),
  },
  {
    name: "magic-card",
    render: (props: Record<string, unknown>) => (
      <MagicCard {...props}>Content</MagicCard>
    ),
    renderAsChild: () => (
      <MagicCard asChild>
        <a href="#magic">Magic link</a>
      </MagicCard>
    ),
  },
  {
    name: "perspective-card",
    render: (props: Record<string, unknown>) => (
      <PerspectiveCard {...props}>
        <CardBody>Content</CardBody>
      </PerspectiveCard>
    ),
    renderAsChild: () => (
      <PerspectiveCard asChild>
        <a href="#perspective">Perspective link</a>
      </PerspectiveCard>
    ),
  },
  {
    name: "shine-border",
    render: (props: Record<string, unknown>) => (
      <ShineBorderCard {...props}>Content</ShineBorderCard>
    ),
    renderAsChild: () => (
      <ShineBorderCard asChild>
        <a href="#shine">Shine link</a>
      </ShineBorderCard>
    ),
  },
] as const;

describe("card tone-utils", () => {
  it("resolves all 17 semantic and categorical tone tokens", () => {
    expect(CARD_EFFECT_TONES).toHaveLength(17);
    for (const tone of CARD_EFFECT_TONES) {
      expect(resolveCardToneColor(tone)).toBe(`var(--${tone})`);
    }
    expect(resolveCardToneColor(undefined)).toBe("var(--primary)");
    expect(toneAlpha("var(--primary)", 150)).toBe(
      "color-mix(in oklab, var(--primary) 100%, transparent)",
    );
    expect(toneAlpha("var(--violet)", -5)).toBe(
      "color-mix(in oklab, var(--violet) 0%, transparent)",
    );
  });
});

describe("card effects contract", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  for (const effect of EFFECTS) {
    describe(effect.name, () => {
      it("preserves data-slot, sets data-effect, forwards ref, and merges className", () => {
        const ref = createRef<HTMLDivElement>();
        const { container, unmount } = render(
          effect.render({ ref, className: "custom-card-class" }),
        );
        const root = container.querySelector('[data-slot="card"]');

        expect(root).toBeInTheDocument();
        expect(root).toHaveAttribute("data-effect", effect.name);
        if (effect.name !== "perspective-card") {
          expect(root).toHaveClass("custom-card-class");
        }
        expect(ref.current).toBe(root);
        expect(() => unmount()).not.toThrow();
      });

      it("preserves single-child boundary with asChild", () => {
        render(effect.renderAsChild());
        const link = screen.getByRole("link");
        expect(link).toHaveAttribute("data-slot", "card");
        expect(link).toHaveAttribute("data-effect", effect.name);
      });

      it("renders cleanly under prefers-reduced-motion", () => {
        vi.stubGlobal("matchMedia", (query: string) => ({
          matches: query === "(prefers-reduced-motion: reduce)",
          media: query,
          onchange: null,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }));

        const { container, unmount } = render(effect.render({}));
        expect(
          container.querySelector(`[data-effect="${effect.name}"]`),
        ).toBeInTheDocument();
        expect(() => unmount()).not.toThrow();
      });

      it("has no accessibility violations", async () => {
        const { container } = render(effect.render({}));
        expect(await axe(container)).toHaveNoViolations();
      });
    });
  }

  it("uses CSS shine classes and custom properties on ShineBorderCard", () => {
    const { container } = render(
      <ShineBorderCard duration={10} borderWidth={2} tone="cyan">
        Shine content
      </ShineBorderCard>,
    );
    const layer = container.querySelector(".zen-shine-border");
    expect(layer).toBeInTheDocument();
    expect(layer).toHaveClass("zen-animate-shine");
    expect(layer).toHaveAttribute("aria-hidden", "true");
    expect(layer?.getAttribute("style")).toContain("--duration: 10s");
    expect(layer?.getAttribute("style")).toContain("--border-width: 2px");
  });

  it("uses masked CSS classes on BorderBeamCard, GradientHoverCard, and MagicCard", () => {
    const beam = render(
      <BorderBeamCard tone="violet" borderWidth={2}>
        Beam
      </BorderBeamCard>,
    );
    expect(
      beam.container.querySelectorAll(".zen-card-border-beam-mask"),
    ).toHaveLength(2);

    const hover = render(
      <GradientHoverCard tone="emerald">Hover</GradientHoverCard>,
    );
    expect(
      hover.container.querySelector(".zen-gradient-hover-border"),
    ).toBeInTheDocument();

    const magic = render(
      <MagicCard tone="fuchsia" mode="gradient">
        Magic
      </MagicCard>,
    );
    expect(
      magic.container.querySelector(".zen-gradient-hover-border"),
    ).toBeInTheDocument();
  });

  it("renders GradientWashCard directions", () => {
    const wash = render(
      <GradientWashCard tone="teal" direction="bottom-right" trigger="always">
        Wash
      </GradientWashCard>,
    );
    expect(
      wash.container.querySelector('[data-effect="gradient-wash"]'),
    ).toBeInTheDocument();
  });

  it("remounts BorderBeam animation nodes immediately when duration changes", () => {
    const { container, rerender } = render(
      <BorderBeamCard tone="primary" duration={6} beamSize={120}>
        Beam
      </BorderBeamCard>,
    );
    const initialNodes = Array.from(
      container.querySelectorAll(".zen-card-border-beam-mask > div"),
    );
    expect(initialNodes).toHaveLength(2);

    rerender(
      <BorderBeamCard tone="primary" duration={3} beamSize={120}>
        Beam
      </BorderBeamCard>,
    );
    const updatedNodes = Array.from(
      container.querySelectorAll(".zen-card-border-beam-mask > div"),
    );
    expect(updatedNodes).toHaveLength(2);
    expect(updatedNodes[0]).not.toBe(initialNodes[0]);
    expect(updatedNodes[1]).not.toBe(initialNodes[1]);
  });

  it("supports all CardSpotlight mask variants", () => {
    const variants = [
      "radial",
      "ellipse",
      "conic",
      "linear-beam",
      "dot-grid",
      "line-grid",
    ] as const;
    const { container, rerender } = render(
      <CardSpotlight tone="primary" maskVariant="radial">
        Spot
      </CardSpotlight>,
    );
    const card = container.querySelector('[data-effect="card-spotlight"]');
    for (const variant of variants) {
      rerender(
        <CardSpotlight tone="primary" maskVariant={variant}>
          Spot
        </CardSpotlight>,
      );
      expect(card).toHaveAttribute("data-mask-variant", variant);
    }
  });

  it("remounts ShineBorder immediately when duration changes", () => {
    const { container, rerender } = render(
      <ShineBorderCard duration={16} tone="primary">
        Shine
      </ShineBorderCard>,
    );
    const initialLayer = container.querySelector(".zen-shine-border");
    expect(initialLayer).toBeInTheDocument();

    rerender(
      <ShineBorderCard duration={4} tone="primary">
        Shine
      </ShineBorderCard>,
    );
    const updatedLayer = container.querySelector(".zen-shine-border");
    expect(updatedLayer).toBeInTheDocument();
    expect(updatedLayer).not.toBe(initialLayer);
  });

  it("unmounts CardSpotlight hover halo promptly when showSpotlightGlow turns false", async () => {
    const { container, rerender } = render(
      <CardSpotlight tone="primary" showSpotlightGlow>
        Spot
      </CardSpotlight>,
    );
    const card = container.querySelector('[data-effect="card-spotlight"]');
    expect(card).toBeInTheDocument();

    fireEvent.mouseEnter(card!);
    expect(container.querySelectorAll('[aria-hidden="true"]').length).toBe(3);

    rerender(
      <CardSpotlight tone="primary" showSpotlightGlow={false}>
        Spot
      </CardSpotlight>,
    );
    await waitFor(
      () => {
        expect(container.querySelectorAll('[aria-hidden="true"]').length).toBe(
          1,
        );
      },
      { timeout: 1000 },
    );
  });
});
