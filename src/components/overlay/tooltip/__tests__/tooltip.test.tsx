import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  tooltipVariants,
} from "../index";

describe("Tooltip base component", () => {
  it("renders open tooltip content with shortcut kbd and directional arrow", () => {
    render(
      <TooltipProvider>
        <Tooltip open>
          <TooltipTrigger asChild>
            <button type="button">Command palette</button>
          </TooltipTrigger>
          <TooltipContent portal={false} kbd="Ctrl+K" variant="primary">
            Quick search
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );

    expect(screen.getByText("Quick search")).toBeInTheDocument();
    expect(screen.getByText("Ctrl+K")).toHaveAttribute(
      "data-slot",
      "tooltip-kbd",
    );
    expect(
      document.querySelector("[data-slot='tooltip-arrow']"),
    ).toBeInTheDocument();
  });

  it("exposes surface and tint appearance variants without solid border overrides", () => {
    expect(tooltipVariants({ variant: "default" })).toContain("bg-tooltip");
    expect(
      tooltipVariants({ variant: "primary", appearance: "surface" }),
    ).not.toContain("border-primary");
    expect(
      tooltipVariants({ variant: "success", appearance: "tint" }),
    ).toContain("bg-success-subtle");
    expect(
      tooltipVariants({ variant: "destructive", appearance: "tint" }),
    ).toContain("bg-destructive-subtle");
    expect(
      tooltipVariants({ variant: "destructive", appearance: "tint" }),
    ).not.toContain("border-destructive");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <TooltipProvider>
        <Tooltip open>
          <TooltipTrigger asChild>
            <button type="button">Inspect</button>
          </TooltipTrigger>
          <TooltipContent portal={false}>Shows runtime metrics</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
