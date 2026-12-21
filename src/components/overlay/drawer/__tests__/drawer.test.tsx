import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";

import {
  Drawer,
  DrawerBody,
  DrawerContent,
  drawerContentVariants,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../index";

describe("Drawer base component", () => {
  it("renders open bottom drawer with drag handle and accessible dialog semantics", () => {
    render(
      <Drawer open>
        <DrawerTrigger asChild>
          <button type="button">Open drawer</button>
        </DrawerTrigger>
        <DrawerContent portal={false}>
          <DrawerHeader>
            <DrawerTitle>Quick actions</DrawerTitle>
            <DrawerDescription>Choose a command below.</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>Body controls</DrawerBody>
          <DrawerFooter>Footer controls</DrawerFooter>
        </DrawerContent>
      </Drawer>,
    );

    const dialog = screen.getByRole("dialog", { name: "Quick actions" });
    expect(dialog).toHaveAttribute("data-slot", "drawer-content");
    expect(dialog).toHaveAttribute("data-direction", "bottom");
    expect(
      document.querySelector("[data-slot='drawer-handle']"),
    ).toHaveAttribute("aria-hidden", "true");
  });

  it("exposes direction and tinted variants without overriding utilities", () => {
    const classes = drawerContentVariants({
      direction: "right",
      variant: "tinted",
    });
    expect(classes).toContain("text-dialog-foreground");
    expect(classes).not.toContain("border-primary");
    expect(classes).not.toContain("bg-dialog");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <Drawer open>
        <DrawerContent portal={false} showHandle={false}>
          <DrawerHeader>
            <DrawerTitle>Details</DrawerTitle>
            <DrawerDescription>Inspect drawer accessibility.</DrawerDescription>
          </DrawerHeader>
        </DrawerContent>
      </Drawer>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
