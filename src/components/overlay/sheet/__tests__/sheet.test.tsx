import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";

import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  sheetVariants,
} from "../index";

describe("Sheet base component", () => {
  it("renders open slide-over sheet panel with accessible title and close control", () => {
    render(
      <Sheet open>
        <SheetTrigger asChild>
          <button type="button">Open sheet</button>
        </SheetTrigger>
        <SheetContent portal={false} side="left" size="lg">
          <SheetHeader>
            <SheetTitle>Filter records</SheetTitle>
            <SheetDescription>Adjust active filters.</SheetDescription>
          </SheetHeader>
          <SheetBody>Filter form controls</SheetBody>
          <SheetFooter>Actions</SheetFooter>
        </SheetContent>
      </Sheet>,
    );

    const dialog = screen.getByRole("dialog", { name: "Filter records" });
    expect(dialog).toHaveAttribute("data-slot", "sheet-content");
    expect(dialog).toHaveAttribute("data-side", "left");
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("exposes side, size, and tinted variants without overriding utilities", () => {
    const classes = sheetVariants({ variant: "tinted", side: "bottom" });
    expect(classes).toContain("text-dialog-foreground");
    expect(classes).not.toContain("bg-dialog");
    expect(classes).not.toContain("border-primary");
    expect(sheetVariants({ size: "sm" })).toContain("max-w-sm");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <Sheet open>
        <SheetContent portal={false}>
          <SheetHeader>
            <SheetTitle>Settings</SheetTitle>
            <SheetDescription>Manage panel preferences.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
