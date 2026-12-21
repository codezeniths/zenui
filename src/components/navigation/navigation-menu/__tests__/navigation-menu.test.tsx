import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  navigationMenuLinkVariants,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "../index";

describe("NavigationMenu base component", () => {
  it("renders navigation landmark with trigger, link, and viewport slots", () => {
    render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#analytics" variant="card">
                Analytics
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#docs">Docs</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
        <NavigationMenuViewport align="start" />
      </NavigationMenu>,
    );

    expect(screen.getByRole("navigation")).toHaveAttribute(
      "data-slot",
      "navigation-menu",
    );
    expect(screen.getByRole("button", { name: "Products" })).toHaveAttribute(
      "data-slot",
      "navigation-menu-trigger",
    );
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute(
      "data-slot",
      "navigation-menu-link",
    );
    expect(
      document.querySelector("[data-slot='navigation-menu-viewport']"),
    ).toHaveClass("left-0");
  });

  it("exposes link variant classes cleanly", () => {
    expect(navigationMenuLinkVariants({ variant: "card" })).toContain(
      "flex-col",
    );
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink href="#home">Home</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
