import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import { Dock, DockItem } from "../index";

describe("Dock", () => {
  it("renders horizontal and vertical dock items", () => {
    const { container } = render(
      <Dock orientation="vertical">
        <DockItem active>Home</DockItem>
        <DockItem>Files</DockItem>
      </Dock>,
    );

    expect(container.querySelector('[data-slot="dock"]')).toHaveAttribute(
      "data-orientation",
      "vertical",
    );
    expect(screen.getByText("Home")).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <Dock>
        <DockItem active>Search</DockItem>
        <DockItem>Settings</DockItem>
      </Dock>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
