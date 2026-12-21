import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import { MarkingMenu } from "../index";

describe("MarkingMenu", () => {
  it("renders accessible trigger button", () => {
    render(<MarkingMenu />);
    expect(screen.getByRole("button", { name: "Menu" })).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<MarkingMenu />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
