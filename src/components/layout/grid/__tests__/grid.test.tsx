import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";

import { BentoCard, Grid, GridBento, GridItem, gridVariants } from "../index";

describe("Grid base component", () => {
  it("renders grid, bento, and card slots cleanly", () => {
    render(
      <GridBento cols={3}>
        <BentoCard
          bento="wide"
          title="Analytics"
          description="Live traffic breakdown"
        />
        <GridItem colSpan={1}>Tile</GridItem>
      </GridBento>,
    );

    expect(screen.getByText("Analytics")).toHaveAttribute(
      "data-slot",
      "bento-title",
    );
    expect(screen.getByText("Tile")).toHaveAttribute("data-slot", "grid-item");
  });

  it("supports autoFit track sizing and exposes gridVariants", () => {
    expect(gridVariants({ cols: 4, gap: "lg" })).toContain("gap-6");
    render(
      <Grid autoFit minItemWidth="200px">
        <div>Cell</div>
      </Grid>,
    );
    expect(screen.getByText("Cell").closest("[data-slot='grid']")).toHaveStyle({
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    });
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <GridBento>
        <BentoCard title="Overview" description="Summary metrics." />
      </GridBento>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
