import type * as React from "react";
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
  ANIMATED_GRADIENT_TEXT_PRESETS,
  AnimatedGradientText,
} from "../effects/animated-gradient-text";
import { AURORA_TEXT_PRESETS, AuroraText } from "../effects/aurora-text";
import {
  DIA_TEXT_REVEAL_PRESETS,
  DiaTextReveal,
} from "../effects/dia-text-reveal";
import {
  TextAnimate,
  type TextAnimateType,
  type TextAnimateVariant,
} from "../effects/text-animate";
import { AnimatedShinyText } from "../effects/animated-shiny-text";

interface EffectContractEntry {
  name: string;
  effectAttr: string;
  renderDefault: (props: {
    ref?: React.Ref<HTMLElement>;
    className?: string;
    children: string;
  }) => React.ReactElement;
  renderAsChild: (props: {
    ref?: React.Ref<HTMLAnchorElement>;
  }) => React.ReactElement;
}

const EFFECTS: ReadonlyArray<EffectContractEntry> = [
  {
    name: "AnimatedGradientText",
    effectAttr: "animated-gradient-text",
    renderDefault: ({ ref, className, children }) => (
      <AnimatedGradientText ref={ref} className={className}>
        {children}
      </AnimatedGradientText>
    ),
    renderAsChild: ({ ref }) => (
      <AnimatedGradientText asChild>
        <a ref={ref} href="#gradient">
          Gradient link
        </a>
      </AnimatedGradientText>
    ),
  },
  {
    name: "AnimatedShinyText",
    effectAttr: "animated-shiny-text",
    renderDefault: ({ ref, className, children }) => (
      <AnimatedShinyText ref={ref} className={className}>
        {children}
      </AnimatedShinyText>
    ),
    renderAsChild: ({ ref }) => (
      <AnimatedShinyText asChild>
        <a ref={ref} href="#shiny">
          Shiny link
        </a>
      </AnimatedShinyText>
    ),
  },
  {
    name: "AuroraText",
    effectAttr: "aurora-text",
    renderDefault: ({ ref, className, children }) => (
      <AuroraText ref={ref} className={className}>
        {children}
      </AuroraText>
    ),
    renderAsChild: ({ ref }) => (
      <AuroraText asChild>
        <a ref={ref} href="#aurora">
          Aurora link
        </a>
      </AuroraText>
    ),
  },
  {
    name: "DiaTextReveal",
    effectAttr: "dia-text-reveal",
    renderDefault: ({ ref, className, children }) => (
      <DiaTextReveal
        ref={ref}
        className={className}
        text={children}
        startOnView={false}
      />
    ),
    renderAsChild: ({ ref }) => (
      <DiaTextReveal asChild>
        <a ref={ref} href="#dia">
          Reveal link
        </a>
      </DiaTextReveal>
    ),
  },
  {
    name: "TextAnimate",
    effectAttr: "text-animate",
    renderDefault: ({ ref, className, children }) => (
      <TextAnimate ref={ref} className={className} startOnView={false}>
        {children}
      </TextAnimate>
    ),
    renderAsChild: ({ ref }) => (
      <TextAnimate asChild>
        <a ref={ref} href="#animate">
          Animate link
        </a>
      </TextAnimate>
    ),
  },
];

function renderWithMotion(ui: React.ReactElement) {
  return render(<MotionConfig reducedMotion="always">{ui}</MotionConfig>);
}

afterEach(() => {
  mockReducedMotion = false;
  vi.restoreAllMocks();
});

describe.each(EFFECTS)(
  "$name effect contract",
  ({ effectAttr, renderDefault, renderAsChild }) => {
    it("renders base data-slot='typography', data-effect, forwards ref, and merges className", () => {
      const ref = createRef<HTMLElement>();
      const { container } = renderWithMotion(
        renderDefault({
          ref,
          className: "tracking-wide",
          children: "Kinetic heading",
        }),
      );

      const root = container.querySelector(`[data-effect="${effectAttr}"]`);
      expect(root).not.toBeNull();
      expect(root).toHaveAttribute("data-slot", "typography");
      expect(root).toHaveAttribute("data-effect", effectAttr);
      expect(root).toHaveClass("tracking-wide");
      expect(ref.current).toBe(root);
    });

    it("delegates cleanly via asChild preserving single-child anchor semantics", () => {
      const ref = createRef<HTMLAnchorElement>();
      renderWithMotion(renderAsChild({ ref }));

      const link = screen.getByRole("link");
      expect(link.tagName).toBe("A");
      expect(ref.current).toBe(link);
      expect(link).toHaveAttribute("data-slot", "typography");
      expect(link).toHaveAttribute("data-effect", effectAttr);
      expect(link.querySelector("a, span")).toBeNull();
    });

    it("renders statically when prefers-reduced-motion is enabled", () => {
      mockReducedMotion = true;
      const { container } = renderWithMotion(
        renderDefault({ children: "Static reduced text" }),
      );

      const root = container.querySelector(`[data-effect="${effectAttr}"]`);
      expect(root).not.toBeNull();
      expect(root?.textContent).toContain("Static reduced text");
    });

    it("passes axe accessibility checks", async () => {
      const { container } = renderWithMotion(
        renderDefault({ children: "Accessible effect copy" }),
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  },
);

describe("Typography effects specific behavior", () => {
  it("supports all 17 semantic and categorical presets on AnimatedGradientText", () => {
    expect(ANIMATED_GRADIENT_TEXT_PRESETS).toHaveLength(17);
    const { container } = renderWithMotion(
      <div>
        {ANIMATED_GRADIENT_TEXT_PRESETS.map((preset) => (
          <AnimatedGradientText key={preset} preset={preset}>
            {preset}
          </AnimatedGradientText>
        ))}
      </div>,
    );
    expect(
      container.querySelectorAll('[data-effect="animated-gradient-text"]'),
    ).toHaveLength(17);
  });

  it("supports all 17 semantic and categorical presets on AuroraText", () => {
    expect(AURORA_TEXT_PRESETS).toHaveLength(17);
    const { container } = renderWithMotion(
      <div>
        {AURORA_TEXT_PRESETS.map((preset) => (
          <AuroraText key={preset} preset={preset}>
            {preset}
          </AuroraText>
        ))}
      </div>,
    );
    expect(
      container.querySelectorAll('[data-effect="aurora-text"]'),
    ).toHaveLength(17);
  });

  it("supports all 17 presets and cleans up on unmount for DiaTextReveal", () => {
    expect(DIA_TEXT_REVEAL_PRESETS).toHaveLength(17);
    const { unmount, container } = renderWithMotion(
      <div>
        {DIA_TEXT_REVEAL_PRESETS.map((preset) => (
          <DiaTextReveal
            key={preset}
            preset={preset}
            text={preset}
            startOnView={false}
          />
        ))}
      </div>,
    );
    expect(
      container.querySelectorAll('[data-effect="dia-text-reveal"]'),
    ).toHaveLength(17);
    expect(() => unmount()).not.toThrow();
  });

  it("renders AnimatedGradientText with CSS keyframes and --bg-size custom property", () => {
    const { container } = renderWithMotion(
      <AnimatedGradientText
        speed={2}
        colorFrom="var(--cyan)"
        colorTo="var(--emerald)"
      >
        CSS gradient
      </AnimatedGradientText>,
    );
    const root = container.querySelector(
      '[data-effect="animated-gradient-text"]',
    ) as HTMLElement;
    expect(root).toHaveClass("zen-animate-gradient");
    expect(root.style.getPropertyValue("--bg-size")).toBe("600%");
    expect(root.style.getPropertyValue("--color-from")).toBe("var(--cyan)");
    expect(root.style.getPropertyValue("--color-to")).toBe("var(--emerald)");
    expect(root.style.getPropertyValue("--gradient-duration")).toBe("4s");
  });

  it("renders AnimatedShinyText with CSS keyframes, custom shimmerWidth, and shineColor", () => {
    const { container } = renderWithMotion(
      <AnimatedShinyText
        shimmerWidth={140}
        shineColor="var(--primary)"
        duration={5}
      >
        Specular shimmer
      </AnimatedShinyText>,
    );
    const root = container.querySelector(
      '[data-effect="animated-shiny-text"]',
    ) as HTMLElement;
    expect(root).toHaveClass("zen-animate-shiny-text");
    expect(root.style.backgroundSize).toBe("140px 100%");
    expect(root.style.getPropertyValue("--shiny-width")).toBe("140px");
    expect(root.style.getPropertyValue("--shiny-color")).toBe("var(--primary)");
    expect(root.style.getPropertyValue("--shiny-duration")).toBe("5s");
  });

  it("renders AuroraText with CSS keyframes and --aurora-duration on visual layer", () => {
    const { container } = renderWithMotion(
      <AuroraText speed={2}>CSS aurora</AuroraText>,
    );
    const layer = container.querySelector(".zen-animate-aurora") as HTMLElement;
    expect(layer).not.toBeNull();
    expect(layer.style.getPropertyValue("--aurora-duration")).toBe("5s");
  });

  it("supports all TextAnimate granularities and animation presets", () => {
    const byModes: readonly TextAnimateType[] = [
      "text",
      "word",
      "character",
      "line",
    ];
    const variants: readonly TextAnimateVariant[] = [
      "fadeIn",
      "blurIn",
      "blurInUp",
      "blurInDown",
      "slideUp",
      "slideDown",
      "slideLeft",
      "slideRight",
      "scaleUp",
      "scaleDown",
    ];

    for (const by of byModes) {
      const { unmount } = renderWithMotion(
        <TextAnimate by={by} startOnView={false}>
          Hello world
        </TextAnimate>,
      );
      expect(screen.getAllByText("Hello world").length).toBeGreaterThan(0);
      unmount();
    }

    for (const animation of variants) {
      const { unmount } = renderWithMotion(
        <TextAnimate animation={animation} startOnView={false}>
          Motion preset
        </TextAnimate>,
      );
      expect(screen.getAllByText("Motion preset").length).toBeGreaterThan(0);
      unmount();
    }
  });
});
