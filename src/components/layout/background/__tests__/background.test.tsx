import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";

import { Background } from "../index";

describe("Background base component", () => {
  it("renders surface preset with data-slot and data-variant", () => {
    render(
      <Background variant="section">
        <div>Content</div>
      </Background>,
    );

    const bg = screen.getByText("Content").closest("[data-slot='background']");
    expect(bg).toHaveAttribute("data-variant", "section");
    expect(bg).toHaveClass("bg-section", "text-section-foreground");
  });

  it("renders optional vignette layer without coupling effects", () => {
    const { container } = render(
      <Background variant="card-inset" vignette>
        <div>Surface content</div>
      </Background>,
    );

    const vignette = container.querySelector(
      "[data-slot='background-vignette']",
    );
    expect(vignette).toHaveAttribute("aria-hidden", "true");
    expect(vignette).toHaveClass("zen-background-vignette");
  });

  it("supports asChild delegation cleanly", () => {
    const { container } = render(
      <Background asChild variant="glass">
        <section>Hero</section>
      </Background>,
    );

    const section = container.querySelector("section");
    expect(section).toHaveAttribute("data-slot", "background");
    expect(section).toHaveClass("glass-panel");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <Background vignette>
        <div>Accessible background container</div>
      </Background>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
