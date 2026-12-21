import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import { Toggle, ToggleGroup, ToggleGroupItem, toggleVariants } from "../index";

describe("Toggle base component", () => {
  it("toggles aria-pressed state and supports ToggleGroup single selection", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Toggle aria-label="Bold">B</Toggle>
        <ToggleGroup type="single" aria-label="Alignment" variant="outline">
          <ToggleGroupItem value="left">Left</ToggleGroupItem>
          <ToggleGroupItem value="center">Center</ToggleGroupItem>
        </ToggleGroup>
      </div>,
    );

    const bold = screen.getByRole("button", { name: "Bold" });
    expect(bold).toHaveAttribute("aria-pressed", "false");
    await user.click(bold);
    expect(bold).toHaveAttribute("aria-pressed", "true");

    const center = screen.getByRole("radio", { name: "Center" });
    await user.click(center);
    expect(center).toBeChecked();
  });

  it("exposes toggle variants cleanly", () => {
    expect(toggleVariants({ variant: "destructive" })).toContain(
      "data-[state=on]:bg-destructive",
    );
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <ToggleGroup type="multiple" aria-label="Formatting">
        <ToggleGroupItem value="b" aria-label="Bold">
          B
        </ToggleGroupItem>
        <ToggleGroupItem value="i" aria-label="Italic">
          I
        </ToggleGroupItem>
      </ToggleGroup>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
