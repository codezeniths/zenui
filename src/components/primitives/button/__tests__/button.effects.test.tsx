import type * as React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { createRef } from "react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import userEvent from "@testing-library/user-event";

import {
  GRADIENT_BUTTON_PALETTES,
  GradientButton,
} from "../effects/gradient-button";
import {
  HOVER_BORDER_COLORS,
  HoverBorderGradient,
} from "../effects/hover-border-gradient";
import {
  SHIMMER_BUTTON_COLORS,
  ShimmerButton,
} from "../effects/shimmer-button";
import type { ButtonProps } from "../button";
import { InteractiveHoverButton } from "../effects/interactive-hover-button";
import { PulsatingButton } from "../effects/pulsating-button";
import { RippleButton } from "../effects/ripple-button";
import { ShinyButton } from "../effects/shiny-button";

interface EffectEntry {
  name: string;
  effectAttr: string;
  Component: React.ComponentType<Omit<ButtonProps, "color">>;
}

const EFFECTS: ReadonlyArray<EffectEntry> = [
  { name: "GradientButton", effectAttr: "gradient", Component: GradientButton },
  {
    name: "HoverBorderGradient",
    effectAttr: "hover-border-gradient",
    Component: HoverBorderGradient,
  },
  {
    name: "InteractiveHoverButton",
    effectAttr: "interactive-hover",
    Component: InteractiveHoverButton,
  },
  {
    name: "PulsatingButton",
    effectAttr: "pulsating",
    Component: PulsatingButton,
  },
  { name: "RippleButton", effectAttr: "ripple", Component: RippleButton },
  { name: "ShimmerButton", effectAttr: "shimmer", Component: ShimmerButton },
  { name: "ShinyButton", effectAttr: "shiny", Component: ShinyButton },
];

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe.each(EFFECTS)("$name effect contract", ({ effectAttr, Component }) => {
  it("renders base data-slot='button', data-effect, forwards ref, and merges className", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Component ref={ref} className="tracking-wide">
        Launch
      </Component>,
    );

    const button = screen.getByRole("button", { name: "Launch" });
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveAttribute("data-slot", "button");
    expect(button).toHaveAttribute("data-effect", effectAttr);
    expect(button).toHaveClass("tracking-wide");
    expect(ref.current).toBe(button);
  });

  it("supports disabled and loading states without invoking onClick", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    const { rerender } = render(
      <Component disabled onClick={onClick}>
        Submit
      </Component>,
    );
    const disabledBtn = screen.getByRole("button", { name: "Submit" });
    expect(disabledBtn).toBeDisabled();
    expect(disabledBtn).toHaveAttribute("aria-disabled", "true");
    await user.click(disabledBtn);
    expect(onClick).not.toHaveBeenCalled();

    rerender(
      <Component isLoading loadingText="Saving..." onClick={onClick}>
        Submit
      </Component>,
    );
    const loadingBtn = screen.getByRole("button", { name: /Saving\.\.\./i });
    expect(loadingBtn).toBeDisabled();
    expect(loadingBtn).toHaveAttribute("aria-busy", "true");
    expect(loadingBtn).toHaveAttribute("data-loading", "true");
    expect(
      loadingBtn.querySelectorAll('[data-slot="button-spinner"]'),
    ).toHaveLength(1);
    expect(loadingBtn.className).not.toContain(
      "disabled:text-foreground-faint",
    );
    await user.click(loadingBtn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("delegates cleanly via asChild preserving single-child anchor semantics", () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Component asChild>
        <a ref={ref} href="#docs">
          Documentation
        </a>
      </Component>,
    );

    const link = screen.getByRole("link", { name: "Documentation" });
    expect(link.tagName).toBe("A");
    expect(ref.current).toBe(link);
    expect(link).toHaveAttribute("data-slot", "button");
    expect(link).toHaveAttribute("data-effect", effectAttr);
    expect(link).not.toHaveAttribute("type");
    expect(link).not.toHaveAttribute("disabled");
    expect(link.querySelector("button, a")).toBeNull();
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <Component aria-label="Accessible action">Action</Component>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});

describe("Button effect-specific behavior", () => {
  it("renders GradientButton across all 17 semantic and categorical palettes", () => {
    expect(GRADIENT_BUTTON_PALETTES).toHaveLength(17);
    const { container } = render(
      <div>
        {GRADIENT_BUTTON_PALETTES.map((palette) => (
          <GradientButton key={palette} palette={palette}>
            {palette}
          </GradientButton>
        ))}
      </div>,
    );

    const buttons = container.querySelectorAll(
      '[data-slot="button"][data-effect="gradient"]',
    );
    expect(buttons).toHaveLength(17);
  });

  it("renders HoverBorderGradient across all 17 semantic and categorical colors", () => {
    expect(HOVER_BORDER_COLORS).toHaveLength(17);
    const { container } = render(
      <div>
        {HOVER_BORDER_COLORS.map((color) => (
          <HoverBorderGradient key={color} color={color}>
            {color}
          </HoverBorderGradient>
        ))}
      </div>,
    );

    const buttons = container.querySelectorAll(
      '[data-slot="button"][data-effect="hover-border-gradient"]',
    );
    expect(buttons).toHaveLength(17);
  });

  it("clears RippleButton pending timeouts on unmount and removes ripples after duration", () => {
    vi.useFakeTimers();
    const clearTimeoutSpy = vi.spyOn(globalThis, "clearTimeout");
    const onClick = vi.fn();

    const { unmount } = render(
      <RippleButton rippleDuration="400ms" onClick={onClick}>
        Tap
      </RippleButton>,
    );

    const button = screen.getByRole("button", { name: "Tap" });
    fireEvent.click(button, { clientX: 20, clientY: 16 });
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(button.querySelector(".zen-button-rippling")).not.toBeNull();

    unmount();
    expect(clearTimeoutSpy).toHaveBeenCalled();

    expect(() => {
      act(() => {
        vi.advanceTimersByTime(1000);
      });
    }).not.toThrow();
  });

  it("clears HoverBorderGradient interval timer on unmount", () => {
    vi.useFakeTimers();
    const clearIntervalSpy = vi.spyOn(globalThis, "clearInterval");

    const { unmount } = render(
      <HoverBorderGradient duration={0.5}>Orbit</HoverBorderGradient>,
    );

    unmount();
    expect(clearIntervalSpy).toHaveBeenCalled();
  });

  it("renders PulsatingButton pulse and ripple layers, defaults pulseDistance to 10px, and hides them when disabled", () => {
    const { rerender, container } = render(
      <PulsatingButton pulseVariant="pulse">Notify</PulsatingButton>,
    );
    const button = screen.getByRole("button", { name: "Notify" });
    expect(button.style.getPropertyValue("--zen-button-pulse-distance")).toBe(
      "10px",
    );
    expect(container.querySelector(".zen-button-pulse-aura")).not.toBeNull();

    rerender(<PulsatingButton pulseVariant="ripple">Notify</PulsatingButton>);
    expect(container.querySelector(".zen-button-pulse-ripple")).not.toBeNull();

    rerender(
      <PulsatingButton pulseVariant="pulse" disabled>
        Notify
      </PulsatingButton>,
    );
    expect(container.querySelector(".zen-button-pulse-aura")).toBeNull();
  });

  it("does not re-declare tunable --zen-button-* variables inside .zen-button-* class blocks", () => {
    const cssPath = resolve(
      process.cwd(),
      "src/components/primitives/button/button.css",
    );
    const css = readFileSync(cssPath, "utf8");
    const forbiddenVars = [
      "--zen-button-speed",
      "--zen-button-duration",
      "--zen-button-ripple-opacity",
      "--zen-button-pulse-color",
      "--zen-button-pulse-duration",
      "--zen-button-pulse-distance",
      "--zen-button-hover-color",
    ];
    const classBlocks = [...css.matchAll(/\.zen-button-[\w-]+\s*\{([^}]*)\}/g)];
    expect(classBlocks.length).toBeGreaterThan(0);

    for (const [, body] of classBlocks) {
      for (const token of forbiddenVars) {
        expect(body).not.toMatch(new RegExp(`${token}\\s*:`));
      }
    }
  });

  it("propagates ShimmerButton speed, direction, 17 tones, and explicit shimmerColor override", () => {
    expect(SHIMMER_BUTTON_COLORS).toHaveLength(17);

    const { rerender, container } = render(
      <div>
        {SHIMMER_BUTTON_COLORS.map((tone) => (
          <ShimmerButton key={tone} tone={tone}>
            {tone}
          </ShimmerButton>
        ))}
      </div>,
    );
    expect(
      container.querySelectorAll('[data-slot="button"][data-effect="shimmer"]'),
    ).toHaveLength(17);

    rerender(
      <ShimmerButton
        shimmerDuration="1.5s"
        direction="reverse"
        tone="emerald"
        borderRadius="12px"
      >
        Orbit
      </ShimmerButton>,
    );
    const button = screen.getByRole("button", { name: "Orbit" });
    expect(button.style.getPropertyValue("--zen-button-speed")).toBe("1.5s");
    expect(
      button.style.getPropertyValue("--zen-button-shimmer-direction"),
    ).toBe("alternate-reverse");
    expect(button.style.getPropertyValue("--zen-button-spin-direction")).toBe(
      "reverse",
    );
    expect(button.style.borderRadius).toBe("12px");

    expect(button.style.getPropertyValue("--zen-button-shimmer-color")).toBe(
      "var(--emerald)",
    );

    rerender(
      <ShimmerButton tone="emerald" shimmerColor="var(--rose)">
        Override
      </ShimmerButton>,
    );
    expect(
      screen
        .getByRole("button", { name: "Override" })
        .style.getPropertyValue("--zen-button-shimmer-color"),
    ).toBe("var(--rose)");
  });

  it("renders ShinyButton with Button as root, masked text sheen, and border sheen using --x", () => {
    const { container } = render(
      <ShinyButton shineColor="var(--violet)" shineOpacity={0.8}>
        Release
      </ShinyButton>,
    );

    const button = screen.getByRole("button", { name: "Release" });
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveAttribute("data-slot", "button");
    expect(button).toHaveAttribute("data-effect", "shiny");
    expect(button.style.getPropertyValue("--zen-button-shine-color")).toBe(
      "var(--violet)",
    );

    const textLayer = container.querySelector<HTMLElement>(
      '[data-shiny-layer="text"]',
    );
    const borderLayer = container.querySelector<HTMLElement>(
      '[data-shiny-layer="border"]',
    );
    expect(textLayer).not.toBeNull();
    expect(borderLayer).not.toBeNull();
    expect(textLayer?.getAttribute("style")).toContain("var(--x)");
    expect(borderLayer?.getAttribute("style")).toContain("mask:");
  });

  it("supports CSS gradient background values on HoverBorderGradient and ShimmerButton asChild", () => {
    const gradient = "linear-gradient(135deg, var(--primary), var(--violet))";
    const { container, rerender } = render(
      <HoverBorderGradient background={gradient}>Gradient</HoverBorderGradient>,
    );

    const interior = container.querySelector<HTMLElement>(
      '[data-hover-border-layer="interior"]',
    );
    expect(interior).not.toBeNull();
    expect(interior?.style.background).toContain("linear-gradient");

    rerender(
      <HoverBorderGradient asChild background={gradient}>
        <a href="#gradient">Gradient link</a>
      </HoverBorderGradient>,
    );
    expect(
      screen.getByRole("link", { name: "Gradient link" }).style.background,
    ).toContain("linear-gradient");

    rerender(
      <ShimmerButton asChild background={gradient}>
        <a href="#shimmer">Shimmer link</a>
      </ShimmerButton>,
    );
    expect(
      screen.getByRole("link", { name: "Shimmer link" }).style.background,
    ).toContain("linear-gradient");
  });

  it("keeps InteractiveHoverButton active hover layer free of utility opacity-0/translate-x-12 overrides", () => {
    const { container } = render(
      <InteractiveHoverButton>Explore</InteractiveHoverButton>,
    );
    const activeLayer = container.querySelector(".zen-button-hover-active");
    expect(activeLayer).not.toBeNull();
    expect(activeLayer).not.toHaveClass("opacity-0");
    expect(activeLayer).not.toHaveClass("translate-x-12");
  });

  it("preserves vibrant variant colors during isLoading on variant-backed effects", () => {
    const { rerender } = render(
      <PulsatingButton variant="primary" isLoading>
        Saving
      </PulsatingButton>,
    );
    let btn = screen.getByRole("button", { name: /Saving/i });
    expect(btn).toHaveClass(
      "disabled:bg-primary",
      "disabled:text-primary-foreground",
    );
    expect(btn).not.toHaveClass("disabled:bg-inset");

    rerender(
      <RippleButton variant="destructive" isLoading>
        Deleting
      </RippleButton>,
    );
    btn = screen.getByRole("button", { name: /Deleting/i });
    expect(btn).toHaveClass(
      "disabled:bg-destructive",
      "disabled:text-destructive-foreground",
    );
    expect(btn).not.toHaveClass("disabled:bg-inset");

    rerender(
      <InteractiveHoverButton variant="primary" isLoading>
        Sending
      </InteractiveHoverButton>,
    );
    btn = screen.getByRole("button", { name: /Sending/i });
    expect(btn).toHaveClass(
      "disabled:bg-primary",
      "disabled:text-primary-foreground",
    );
    expect(btn).not.toHaveClass("disabled:bg-inset");
  });

  it("does not inline box-shadow on ShimmerButton highlight layer so CSS hover rule applies", () => {
    const { container } = render(<ShimmerButton>Shine</ShimmerButton>);
    const highlight = container.querySelector<HTMLElement>(
      ".zen-button-shimmer-highlight",
    );
    expect(highlight).not.toBeNull();
    expect(highlight?.style.boxShadow).toBe("");
  });
});
