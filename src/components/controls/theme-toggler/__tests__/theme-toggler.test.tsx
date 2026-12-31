import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import { ThemeProvider } from "#theme/theme-provider";

import { ThemeToggler } from "../index";

afterEach(() => {
  document.documentElement.classList.remove("dark");
  document.documentElement.removeAttribute("data-theme");
  document.documentElement.style.colorScheme = "";
});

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
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("syncs with pre-existing and externally toggled document dark class", async () => {
    document.documentElement.classList.add("dark");
    render(<ThemeToggler showLabel />);

    const button = screen.getByRole("button", { name: "Toggle theme" });
    expect(button).toHaveTextContent("Light");

    await act(async () => {
      document.documentElement.classList.remove("dark");
      await Promise.resolve();
    });
    expect(button).toHaveTextContent("Dark");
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
