import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { axe } from "vitest-axe";

import {
  Drawer,
  DrawerBody,
  DrawerContent,
  drawerContentVariants,
  DrawerDescription,
  DrawerExpanded,
  DrawerFooter,
  DrawerHeader,
  DrawerPeek,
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

  it("supports expandable snap points with peek and expanded sections", async () => {
    const user = userEvent.setup();
    render(
      <Drawer open expandable>
        <DrawerContent portal={false}>
          <DrawerHeader>
            <DrawerTitle>Activity feed</DrawerTitle>
            <DrawerDescription>Expand to view full history.</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <DrawerPeek>Summary preview</DrawerPeek>
            <DrawerExpanded>Extended history items</DrawerExpanded>
          </DrawerBody>
        </DrawerContent>
      </Drawer>,
    );

    const dialog = screen.getByRole("dialog", { name: "Activity feed" });
    expect(dialog).toHaveAttribute("data-expandable", "true");
    expect(dialog).toHaveAttribute("data-expanded", "false");
    expect(screen.getByText("Summary preview")).toHaveAttribute(
      "data-slot",
      "drawer-peek",
    );
    expect(screen.getByText("Extended history items")).toHaveAttribute(
      "data-slot",
      "drawer-expanded",
    );

    const expandHint = screen.getByRole("button", {
      name: "Swipe or tap to expand",
    });
    await user.click(expandHint);
    expect(dialog).toHaveAttribute("data-expanded", "true");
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
