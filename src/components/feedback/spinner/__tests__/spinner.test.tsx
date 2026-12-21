import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import {
  Spinner,
  SpinnerBars,
  SpinnerCircle,
  SpinnerDots,
  SpinnerDotShimmer,
  SpinnerLoader,
  SpinnerPinwheel,
  SpinnerPulse,
} from "../index";

describe("Spinner", () => {
  it("renders status role across all 7 variants", () => {
    const variants = [
      "loader",
      "loaderCircle",
      "loaderPinwheel",
      "dotShimmer",
      "dotWave",
      "pulse",
      "bars",
    ] as const;

    const { rerender } = render(
      <Spinner variant="loader" label="Loading loader" />,
    );
    for (const variant of variants) {
      rerender(<Spinner variant={variant} label={`State ${variant}`} />);
      const el = screen.getByRole("status", { name: `State ${variant}` });
      expect(el).toBeInTheDocument();
      expect(el).toHaveAttribute("data-variant", variant);
    }
  });

  it("supports named convenience components and custom speed", () => {
    render(
      <>
        <SpinnerCircle label="Circle sub" speed="fast" />
        <SpinnerPinwheel label="Pinwheel sub" />
        <SpinnerLoader label="Loader sub" />
        <SpinnerDots label="Dots sub" />
        <SpinnerDotShimmer label="Shimmer sub" />
        <SpinnerPulse label="Pulse sub" />
        <SpinnerBars label="Bars sub" />
      </>,
    );

    expect(screen.getByRole("status", { name: "Circle sub" })).toHaveAttribute(
      "data-variant",
      "loaderCircle",
    );
    expect(
      screen.getByRole("status", { name: "Pinwheel sub" }),
    ).toHaveAttribute("data-variant", "loaderPinwheel");
    expect(screen.getByRole("status", { name: "Loader sub" })).toHaveAttribute(
      "data-variant",
      "loader",
    );
    expect(screen.getByRole("status", { name: "Dots sub" })).toHaveAttribute(
      "data-variant",
      "dotWave",
    );
    expect(screen.getByRole("status", { name: "Shimmer sub" })).toHaveAttribute(
      "data-variant",
      "dotShimmer",
    );
    expect(screen.getByRole("status", { name: "Pulse sub" })).toHaveAttribute(
      "data-variant",
      "pulse",
    );
    expect(screen.getByRole("status", { name: "Bars sub" })).toHaveAttribute(
      "data-variant",
      "bars",
    );
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<Spinner variant="dotWave" label="Loading" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
