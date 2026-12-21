import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import { ScrollProgress, scrollProgressVariants } from "../index";

describe("ScrollProgress", () => {
  it("renders progressbar with position, variant, and SVG gradient stops", () => {
    const { container } = render(
      <ScrollProgress
        position="bottom"
        variant="vernal"
        glow
        progress={75}
        isAbsolute
      />,
    );
    const bar = screen.getByRole("progressbar");
    expect(bar.className).toContain("zen-scroll-progress-vernal");
    expect(bar.className).toContain("zen-scroll-progress-glow");
    expect(bar.className).toContain("absolute");
    expect(bar).toHaveAttribute("data-glow", "true");
    expect(bar).toHaveAttribute("aria-valuenow", "75");
    expect(container.querySelector("linearGradient")).not.toBeNull();
  });

  it("orients gradient vertically on left and right rails", () => {
    const { container } = render(
      <ScrollProgress position="left" variant="twilight" isAbsolute />,
    );
    const grad = container.querySelector("linearGradient");
    expect(grad).toHaveAttribute("x2", "0%");
    expect(grad).toHaveAttribute("y2", "100%");
    expect(
      scrollProgressVariants({ variant: "orchard", glow: true }),
    ).toContain("zen-scroll-progress-glow");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<ScrollProgress isAbsolute glow />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
