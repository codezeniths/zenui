import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";

import { Slider, sliderTrackVariants } from "../index";

describe("Slider base component", () => {
  it("renders single and multi-thumb sliders with optional marks", () => {
    render(
      <Slider
        defaultValue={[20, 80]}
        marks={[
          { value: 0, label: "Min" },
          { value: 100, label: "Max" },
        ]}
      />,
    );

    expect(screen.getAllByRole("slider")).toHaveLength(2);
    expect(screen.getByText("Min")).toBeInTheDocument();
    expect(screen.getByText("Max")).toBeInTheDocument();
  });

  it("exposes track variants cleanly", () => {
    expect(sliderTrackVariants()).toContain("bg-inset");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <Slider defaultValue={[50]} aria-label="Volume" />,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
