import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import { Loader, loaderVariants } from "../index";

describe("Loader", () => {
  it("renders status title and subtitle", () => {
    render(<Loader title="Building workspace" subtitle="Compiling assets" />);
    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("data-slot", "loader");
    expect(status).toHaveAttribute("data-color", "primary");
    expect(screen.getByText("Building workspace")).toBeInTheDocument();
    expect(screen.getByText("Compiling assets")).toBeInTheDocument();
  });

  it("applies semantic color variants cleanly", () => {
    render(<Loader title="Deploying" color="success" />);
    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("data-color", "success");
    expect(status).toHaveClass("text-success");
    expect(loaderVariants({ color: "warning" })).toContain("text-warning");
  });

  it("omits label container when title and subtitle are empty", () => {
    render(<Loader aria-label="Loading" title="" subtitle="" />);
    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(screen.queryByText("Configuring environment...")).toBeNull();
  });

  it("applies custom animation speed duration to concentric arcs", () => {
    const { container } = render(<Loader title="Syncing" speed={2} />);
    const svgs = container.querySelectorAll("svg");
    expect(svgs).toHaveLength(4);
    expect(svgs[0]).toHaveStyle({ animationDuration: "2s" });
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<Loader title="Syncing" color="info" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
