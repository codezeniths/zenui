import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupClearButton,
  InputGroupControl,
} from "../index";

describe("InputGroup", () => {
  it("renders addons, control, and clear button", () => {
    render(
      <InputGroup>
        <InputGroupAddon align="start">https://</InputGroupAddon>
        <InputGroupControl
          aria-label="Website URL"
          defaultValue="example.com"
        />
        <InputGroupClearButton />
      </InputGroup>,
    );

    expect(screen.getByText("https://")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Website URL" })).toHaveValue(
      "example.com",
    );
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <InputGroup>
        <InputGroupAddon align="start">@</InputGroupAddon>
        <InputGroupControl aria-label="Username" />
      </InputGroup>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
