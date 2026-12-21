import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import {
  CommandMenu,
  CommandMenuEmpty,
  CommandMenuGroup,
  CommandMenuInput,
  CommandMenuItem,
  CommandMenuList,
} from "../index";

describe("CommandMenu", () => {
  it("renders search input and command items", () => {
    render(
      <CommandMenu label="Command menu">
        <CommandMenuInput placeholder="Search commands..." />
        <CommandMenuList>
          <CommandMenuEmpty>No results found.</CommandMenuEmpty>
          <CommandMenuGroup heading="Actions">
            <CommandMenuItem>Create project</CommandMenuItem>
          </CommandMenuGroup>
        </CommandMenuList>
      </CommandMenu>,
    );

    expect(
      screen.getByPlaceholderText("Search commands..."),
    ).toBeInTheDocument();
    expect(screen.getByText("Create project")).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <CommandMenu label="Quick commands">
        <CommandMenuInput
          aria-label="Search commands"
          placeholder="Type a command..."
        />
        <CommandMenuList>
          <CommandMenuGroup heading="General">
            <CommandMenuItem>Settings</CommandMenuItem>
          </CommandMenuGroup>
        </CommandMenuList>
      </CommandMenu>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
