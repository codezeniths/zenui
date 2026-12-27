import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { createRef } from "react";
import userEvent from "@testing-library/user-event";

let mockReducedMotion = false;

vi.mock("motion/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("motion/react")>();
  return {
    ...actual,
    useReducedMotion: () => mockReducedMotion,
  };
});

import {
  GLOW_TOGGLE_COLORS,
  GLOW_TOGGLE_INTENSITIES,
  GlowToggle,
} from "../effects/glow-toggle";

afterEach(() => {
  mockReducedMotion = false;
  vi.restoreAllMocks();
});

describe("GlowToggle effect contract", () => {
  it("renders base data-slot='toggle', data-effect='glow', forwards ref, and merges className", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <GlowToggle ref={ref} className="tracking-wide" defaultPressed>
        Glow
      </GlowToggle>,
    );

    const toggle = screen.getByRole("button", { name: "Glow" });
    expect(toggle.tagName).toBe("BUTTON");
    expect(toggle).toHaveAttribute("data-slot", "toggle");
    expect(toggle).toHaveAttribute("data-effect", "glow");
    expect(toggle).toHaveAttribute("data-color", "primary");
    expect(toggle).toHaveAttribute("data-glow-active", "true");
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(toggle).toHaveClass("tracking-wide");
    expect(ref.current).toBe(toggle);
  });

  it("supports uncontrolled toggling and controlled pressed state", async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();

    const { rerender } = render(
      <GlowToggle onPressedChange={onPressedChange}>Pin</GlowToggle>,
    );
    const toggle = screen.getByRole("button", { name: "Pin" });
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    expect(toggle).not.toHaveAttribute("data-glow-active");

    await user.click(toggle);
    expect(onPressedChange).toHaveBeenLastCalledWith(true);
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(toggle).toHaveAttribute("data-glow-active", "true");

    rerender(
      <GlowToggle pressed={false} onPressedChange={onPressedChange}>
        Pin
      </GlowToggle>,
    );
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    expect(toggle).not.toHaveAttribute("data-glow-active");
  });

  it("supports all 17 semantic and categorical colors plus glowColor override", () => {
    expect(GLOW_TOGGLE_COLORS).toHaveLength(17);
    const { container } = render(
      <div>
        {GLOW_TOGGLE_COLORS.map((color) => (
          <GlowToggle key={color} color={color} defaultPressed>
            {color}
          </GlowToggle>
        ))}
        <GlowToggle defaultPressed glowColor="var(--emerald)">
          custom
        </GlowToggle>
      </div>,
    );

    const toggles = container.querySelectorAll(
      '[data-slot="toggle"][data-effect="glow"]',
    );
    expect(toggles).toHaveLength(18);

    GLOW_TOGGLE_COLORS.forEach((color) => {
      const el = container.querySelector(`[data-color="${color}"]`);
      expect(el).not.toBeNull();
      expect(el).toHaveAttribute("data-glow-active", "true");
    });

    const custom = screen.getByRole("button", { name: "custom" });
    expect(custom.style.getPropertyValue("--zen-glow-color")).toBe(
      "var(--emerald)",
    );
  });

  it("preserves single-child boundary with asChild", () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <GlowToggle asChild defaultPressed>
        <a ref={ref} href="#glow">
          Glow link
        </a>
      </GlowToggle>,
    );

    const link = screen.getByRole("link", { name: "Glow link" });
    expect(link.tagName).toBe("A");
    expect(ref.current).toBe(link);
    expect(link).toHaveAttribute("data-slot", "toggle");
    expect(link).toHaveAttribute("data-effect", "glow");
    expect(link).toHaveAttribute("data-glow-active", "true");
    expect(link.querySelector("button, a")).toBeNull();
  });

  it("respects disabled state and suppresses glow halo and callbacks", async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();

    render(
      <GlowToggle disabled defaultPressed onPressedChange={onPressedChange}>
        Locked
      </GlowToggle>,
    );

    const toggle = screen.getByRole("button", { name: "Locked" });
    expect(toggle).toBeDisabled();
    expect(toggle).not.toHaveAttribute("data-glow-active");

    await user.click(toggle);
    expect(onPressedChange).not.toHaveBeenCalled();
  });

  it("uses static transition-none styling under prefers-reduced-motion", () => {
    mockReducedMotion = true;
    render(<GlowToggle defaultPressed>Still</GlowToggle>);
    const toggle = screen.getByRole("button", { name: "Still" });
    expect(toggle).toHaveClass("transition-none");
    expect(toggle).toHaveAttribute("data-glow-active", "true");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <GlowToggle defaultPressed aria-label="Favorite">
        Favorite
      </GlowToggle>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });

  it("supports subtle, normal, and strong glowIntensity levels and keyboard toggling", async () => {
    const user = userEvent.setup();
    render(
      <div>
        {GLOW_TOGGLE_INTENSITIES.map((intensity) => (
          <GlowToggle key={intensity} glowIntensity={intensity} defaultPressed>
            {intensity}
          </GlowToggle>
        ))}
        <GlowToggle>Keyboard</GlowToggle>
      </div>,
    );

    const subtle = screen.getByRole("button", { name: "subtle" });
    const normal = screen.getByRole("button", { name: "normal" });
    const strong = screen.getByRole("button", { name: "strong" });

    expect(subtle).toHaveAttribute("data-glow-intensity", "subtle");
    expect(normal).toHaveAttribute("data-glow-intensity", "normal");
    expect(strong).toHaveAttribute("data-glow-intensity", "strong");
    expect(subtle.style.boxShadow).not.toBe(normal.style.boxShadow);
    expect(normal.style.boxShadow).not.toBe(strong.style.boxShadow);

    const kb = screen.getByRole("button", { name: "Keyboard" });
    kb.focus();
    await user.keyboard(" ");
    expect(kb).toHaveAttribute("aria-pressed", "true");
    expect(kb).toHaveAttribute("data-glow-active", "true");
    await user.keyboard("{Enter}");
    expect(kb).toHaveAttribute("aria-pressed", "false");
    expect(kb).not.toHaveAttribute("data-glow-active");
  });
});
