import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import {
  Nav,
  NavActions,
  NavBrand,
  NavContent,
  NavItem,
  navVariants,
} from "../index";

describe("Nav base component", () => {
  it("renders header landmark, primary nav, active link, and button item", () => {
    render(
      <Nav sticky variant="bordered">
        <NavBrand>Acme</NavBrand>
        <NavContent>
          <NavItem href="#home" active>
            Home
          </NavItem>
          <NavItem variant="pill">Pricing</NavItem>
        </NavContent>
        <NavActions>Action</NavActions>
      </Nav>,
    );

    expect(screen.getByRole("banner")).toHaveAttribute("data-slot", "nav");
    const home = screen.getByRole("link", { name: "Home" });
    expect(home).toHaveAttribute("aria-current", "page");
    expect(home).toHaveAttribute("data-active", "true");
    expect(screen.getByRole("button", { name: "Pricing" })).toBeInTheDocument();
  });

  it("supports asChild delegation and variant styles", () => {
    expect(navVariants({ variant: "floating", size: "sm" })).toContain(
      "rounded-2xl",
    );
    render(
      <NavItem asChild active>
        <a href="#docs">Docs</a>
      </NavItem>,
    );
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute(
      "data-slot",
      "nav-item",
    );
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <Nav>
        <NavBrand>App</NavBrand>
        <NavContent>
          <NavItem href="#overview" active>
            Overview
          </NavItem>
          <NavItem href="#settings">Settings</NavItem>
        </NavContent>
      </Nav>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
