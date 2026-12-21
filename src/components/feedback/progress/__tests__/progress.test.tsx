import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import {
  Progress,
  progressIndicatorVariants,
  progressRootVariants,
} from "../index";

describe("Progress base component", () => {
  it("renders bounded progressbar with accessible label and percentage readout", () => {
    render(
      <Progress
        label="Uploading archive"
        value={64}
        showValue
        size="lg"
        color="success"
        trackVariant="well"
      />,
    );

    const bar = screen.getByRole("progressbar", { name: "Uploading archive" });
    expect(bar).toHaveAttribute("aria-valuenow", "64");
    expect(bar).toHaveAttribute("aria-valuemax", "100");
    expect(bar).toHaveAttribute("data-variant", "solid");
    expect(bar).toHaveClass("h-3", "border-line");
    expect(screen.getByText("64%")).toBeInTheDocument();
  });

  it("supports solid, tinted, and gradient variants with unique gradient ids", () => {
    const { container } = render(
      <>
        <Progress
          aria-label="Tinted"
          variant="tinted"
          color="info"
          value={40}
        />
        <Progress
          aria-label="Gradient A"
          variant="gradient"
          color="primary"
          value={65}
        />
        <Progress
          aria-label="Gradient B"
          variant="gradient"
          color="violet"
          value={85}
        />
      </>,
    );

    expect(screen.getByRole("progressbar", { name: "Tinted" })).toHaveAttribute(
      "data-variant",
      "tinted",
    );
    expect(screen.getByRole("progressbar", { name: "Tinted" })).toHaveClass(
      "bg-info-subtle",
    );

    const ids = Array.from(container.querySelectorAll("linearGradient"), (el) =>
      el.getAttribute("id"),
    );
    expect(ids).toHaveLength(2);
    expect(new Set(ids).size).toBe(2);
  });

  it("clamps out-of-range values across custom min/max bounds", () => {
    render(
      <Progress
        aria-label="Custom range"
        min={10}
        max={50}
        value={75}
        showValue
      />,
    );

    const bar = screen.getByRole("progressbar", { name: "Custom range" });
    expect(bar).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByText("100%")).toBeInTheDocument();
  });

  it("supports indeterminate mode and hides percentage readout", () => {
    const { container } = render(
      <Progress aria-label="Syncing" indeterminate showValue />,
    );

    const bar = screen.getByRole("progressbar", { name: "Syncing" });
    expect(bar).toHaveAttribute("data-indeterminate", "true");
    expect(
      container.querySelector("[data-slot='progress-indicator']"),
    ).toHaveClass("motion-reduce:animate-none");
    expect(screen.queryByText("%")).not.toBeInTheDocument();
  });

  it("exposes root and indicator variant helpers cleanly", () => {
    expect(
      progressRootVariants({ size: "xs", trackVariant: "subtle" }),
    ).toContain("bg-section");
    expect(
      progressIndicatorVariants({
        color: "destructive",
        variant: "tinted",
        indeterminate: true,
      }),
    ).toContain("animate-indeterminate-progress");
    expect(
      progressIndicatorVariants({
        color: "destructive",
        variant: "tinted",
      }),
    ).toContain("bg-destructive-ink");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <Progress label="Build progress" variant="gradient" value={45} />,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
