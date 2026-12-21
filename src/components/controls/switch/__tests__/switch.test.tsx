import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import { Switch, switchVariants } from "../index";

describe("Switch base component", () => {
  it("toggles aria-checked state on click", async () => {
    const user = userEvent.setup();
    render(<Switch aria-label="Dark mode" color="success" />);

    const toggle = screen.getByRole("switch", { name: "Dark mode" });
    expect(toggle).toHaveAttribute("aria-checked", "false");
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-checked", "true");
  });

  it("exposes size and color variant styles cleanly", () => {
    expect(switchVariants({ size: "lg", color: "success" })).toContain("w-14");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(<Switch aria-label="Notifications" />);
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
