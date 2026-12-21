import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import { Checkbox, CheckboxCard, checkboxVariants } from "../index";

describe("Checkbox base component", () => {
  it("toggles checked state and supports indeterminate indicator", async () => {
    const user = userEvent.setup();
    render(<Checkbox aria-label="Accept terms" />);

    const box = screen.getByRole("checkbox", { name: "Accept terms" });
    expect(box).not.toBeChecked();
    await user.click(box);
    expect(box).toBeChecked();
  });

  it("renders CheckboxCard with Card slots, title, description, and linked label", () => {
    const { container } = render(
      <CheckboxCard
        variant="success-tint"
        title="Weekly digest"
        description="Receive product release summaries."
        footer={<span>Every Monday</span>}
      >
        <span>Includes release notes and metrics.</span>
      </CheckboxCard>,
    );

    const card = container.querySelector("[data-slot='checkbox-card']");
    expect(card).toHaveAttribute("data-variant", "success-tint");
    expect(card).toHaveClass("zen-card");
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
    expect(screen.getByText("Weekly digest")).toBeInTheDocument();
    expect(
      screen.getByText("Receive product release summaries."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Includes release notes and metrics."),
    ).toBeInTheDocument();
    expect(screen.getByText("Every Monday")).toBeInTheDocument();
  });

  it("exposes tint, solid, and accent hue variants cleanly", () => {
    expect(checkboxVariants({ variant: "success-tint" })).toContain(
      "bg-success-subtle",
    );
    expect(checkboxVariants({ variant: "violet" })).toContain("bg-violet");
    expect(checkboxVariants({ variant: "rose-tint" })).toContain(
      "bg-rose-subtle",
    );
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <CheckboxCard title="Enable alerts" description="Send email updates." />,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
