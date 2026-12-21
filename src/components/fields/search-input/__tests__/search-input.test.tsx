import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import { SearchInput } from "../index";

describe("SearchInput", () => {
  it("renders search combobox without axe violations", async () => {
    const { container } = render(
      <SearchInput aria-label="Search docs" enableShortcut={false} />,
    );

    expect(
      screen.getByRole("combobox", { name: "Search docs" }),
    ).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("displays results and triggers selection callback", async () => {
    const user = userEvent.setup();
    const onSelectResult = vi.fn();

    render(
      <SearchInput
        aria-label="Search docs"
        defaultValue="But"
        behavior="inline"
        results={[{ id: "1", title: "Button", description: "Action trigger" }]}
        onSelectResult={onSelectResult}
      />,
    );

    await user.click(screen.getByRole("combobox", { name: "Search docs" }));
    await user.click(screen.getByRole("option", { name: /Button/ }));
    expect(onSelectResult).toHaveBeenCalledWith(
      expect.objectContaining({ id: "1", title: "Button" }),
    );
  });
});
