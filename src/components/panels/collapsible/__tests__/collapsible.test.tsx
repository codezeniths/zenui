import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../index";

describe("Collapsible base component", () => {
  it("toggles content visibility cleanly when trigger is clicked", async () => {
    const user = userEvent.setup();
    render(
      <Collapsible>
        <CollapsibleTrigger>Toggle notes</CollapsibleTrigger>
        <CollapsibleContent>Hidden release notes</CollapsibleContent>
      </Collapsible>,
    );

    const trigger = screen.getByRole("button", { name: "Toggle notes" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Hidden release notes")).toBeVisible();
  });

  it("supports controlled open state and custom slots", () => {
    const { container } = render(
      <Collapsible open>
        <CollapsibleTrigger>Details</CollapsibleTrigger>
        <CollapsibleContent>Visible content</CollapsibleContent>
      </Collapsible>,
    );

    expect(
      container.querySelector("[data-slot='collapsible']"),
    ).toHaveAttribute("data-state", "open");
    expect(screen.getByText("Visible content")).toBeVisible();
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <Collapsible defaultOpen>
        <CollapsibleTrigger>More options</CollapsibleTrigger>
        <CollapsibleContent>Advanced configuration</CollapsibleContent>
      </Collapsible>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
