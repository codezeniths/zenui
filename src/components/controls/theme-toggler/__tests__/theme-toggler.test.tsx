import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import { ThemeProvider } from "#theme/theme-provider";

import { ThemeToggler } from "../index";

describe("ThemeToggler", () => {
  it("renders standalone without ThemeProvider and passes axe", async () => {
    const user = userEvent.setup();
    const onThemeToggle = vi.fn();
    const { container } = render(
      <ThemeToggler onThemeToggle={onThemeToggle} />,
    );

    const button = screen.getByRole("button", { name: "Toggle theme" });
    expect(await axe(container)).toHaveNoViolations();

    await user.click(button);
    expect(onThemeToggle).toHaveBeenCalledWith(true);
  });

  it("integrates with ThemeProvider context", async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider defaultMode="light" enableSystem={false}>
        <ThemeToggler showLabel />
      </ThemeProvider>,
    );

    const button = screen.getByRole("button", { name: "Toggle theme" });
    expect(button).toHaveTextContent("Dark");
    expect(button).toHaveClass("w-auto");
    expect(button).not.toHaveClass("size-9");
    await user.click(button);
    expect(button).toHaveTextContent("Light");
  });
});
