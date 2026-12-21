import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import { CircularProgress, circularProgressVariants } from "../index";

describe("CircularProgress base component", () => {
  it("renders radial progressbar with percentage readout", () => {
    render(<CircularProgress aria-label="Upload quota" value={72} size="lg" />);

    const gauge = screen.getByRole("progressbar", { name: "Upload quota" });
    expect(gauge).toHaveAttribute("data-slot", "circular-progress");
    expect(gauge).toHaveAttribute("data-variant", "solid");
    expect(gauge).toHaveAttribute("aria-valuenow", "72");
    expect(screen.getByText("72%")).toBeInTheDocument();
  });

  it("hides text readout for xs/sm sizes and spins svg cleanly when indeterminate", () => {
    const { rerender, container } = render(
      <CircularProgress aria-label="Tiny" size="sm" value={50} />,
    );
    expect(screen.queryByText("50%")).not.toBeInTheDocument();

    rerender(
      <CircularProgress aria-label="Loading" size="md" indeterminate>
        <span>Sync</span>
      </CircularProgress>,
    );
    const gauge = screen.getByRole("progressbar", { name: "Loading" });
    expect(gauge).not.toHaveAttribute("aria-valuenow");
    expect(gauge).toHaveAttribute("data-indeterminate", "true");
    expect(gauge).not.toHaveClass("animate-spin");
    expect(container.querySelector("svg")).toHaveClass(
      "animate-spin",
      "motion-reduce:animate-none",
    );
    expect(screen.getByText("Sync")).toBeInTheDocument();
  });

  it("supports solid, tinted, and gradient variants with unique gradient ids", () => {
    const { container } = render(
      <>
        <CircularProgress
          aria-label="Solid"
          variant="solid"
          color="primary"
          value={50}
        />
        <CircularProgress
          aria-label="Tinted"
          variant="tinted"
          color="success"
          value={75}
        />
        <CircularProgress
          aria-label="Gradient A"
          variant="gradient"
          color="info"
          value={60}
        />
        <CircularProgress
          aria-label="Gradient B"
          variant="gradient"
          color="violet"
          value={80}
        />
      </>,
    );

    const gradientIds = Array.from(
      container.querySelectorAll("linearGradient"),
      (el) => el.getAttribute("id"),
    );
    expect(gradientIds).toHaveLength(2);
    expect(new Set(gradientIds).size).toBe(2);
    expect(screen.getByRole("progressbar", { name: "Tinted" })).toHaveAttribute(
      "data-variant",
      "tinted",
    );
  });

  it("uses slightly heavier default stroke width for lg gauges", () => {
    const { container } = render(
      <CircularProgress aria-label="Weight" size="lg" value={60} />,
    );
    const circles = container.querySelectorAll("circle");
    expect(circles[0]).toHaveAttribute("stroke-width", "6.5");
    expect(circles[1]).toHaveAttribute("stroke-width", "6.5");
  });

  it("supports custom bounds and valueFormat", () => {
    render(
      <CircularProgress
        aria-label="Steps"
        min={0}
        max={4}
        value={2}
        valueFormat={(pct) => `${pct} pts`}
      />,
    );
    expect(screen.getByText("50 pts")).toBeInTheDocument();
  });

  it("exposes size, variant, and color variants cleanly", () => {
    expect(
      circularProgressVariants({
        size: "xs",
        variant: "gradient",
        color: "warning",
      }),
    ).toContain("text-warning");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <CircularProgress
        aria-label="Completion"
        variant="gradient"
        value={88}
      />,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
