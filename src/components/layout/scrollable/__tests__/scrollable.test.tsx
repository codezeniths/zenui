import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";

import { ScrollArea, scrollBarVariants } from "../index";

describe("ScrollArea base component", () => {
  it("renders scrollable viewport with data-slot", () => {
    render(
      <ScrollArea className="h-32">
        <div>Scrollable rows</div>
      </ScrollArea>,
    );

    expect(
      screen.getByText("Scrollable rows").closest("[data-slot='scroll-area']"),
    ).toBeInTheDocument();
  });

  it("exposes scrollbar orientation variants cleanly", () => {
    expect(scrollBarVariants({ orientation: "horizontal" })).toContain(
      "horizontal",
    );
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <ScrollArea className="h-24">
        <div>Accessible scroll container</div>
      </ScrollArea>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
