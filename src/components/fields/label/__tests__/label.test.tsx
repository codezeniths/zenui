import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { createRef } from "react";
import userEvent from "@testing-library/user-event";

import { Label, labelVariants } from "../index";

describe("Label base component", () => {
  it("renders a native label with data-slot='label' and default semantic classes", () => {
    render(<Label htmlFor="username">Username</Label>);
    const label = screen.getByText("Username");

    expect(label.tagName).toBe("LABEL");
    expect(label).toHaveAttribute("data-slot", "label");
    expect(label).toHaveAttribute("for", "username");
    expect(label).toHaveClass(
      "text-foreground",
      "text-label",
      "select-none",
      "peer-disabled:cursor-not-allowed",
      "group-data-[disabled=true]:pointer-events-none",
      "group-data-[invalid=true]:text-destructive-ink",
    );
  });

  it("forwards ref, native props, and merges className cleanly", () => {
    const ref = createRef<HTMLLabelElement>();
    render(
      <Label
        ref={ref}
        id="field-label"
        htmlFor="email"
        className="text-primary-ink tracking-wide"
      >
        Email address
      </Label>,
    );

    const label = screen.getByText("Email address");
    expect(ref.current).toBe(label);
    expect(label).toHaveAttribute("id", "field-label");
    expect(label).toHaveClass("text-primary-ink", "tracking-wide");
    expect(label).not.toHaveClass("text-foreground");
  });

  it("supports all variant and size options", () => {
    expect(labelVariants({ variant: "default" })).toContain("text-foreground");
    expect(labelVariants({ variant: "muted" })).toContain(
      "text-foreground-muted",
    );
    expect(labelVariants({ variant: "subtle" })).toContain(
      "text-foreground-subtle",
    );
    expect(labelVariants({ variant: "primary" })).toContain("text-primary-ink");
    expect(labelVariants({ variant: "destructive" })).toContain(
      "text-destructive-ink",
    );

    expect(labelVariants({ size: "sm" })).toContain("text-caption");
    expect(labelVariants({ size: "default" })).toContain("text-label");
    expect(labelVariants({ size: "lg" })).toContain("text-base");
  });

  it("focuses the associated control when clicked via htmlFor", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Label htmlFor="display-name">Display name</Label>
        <input id="display-name" type="text" />
      </div>,
    );

    await user.click(screen.getByText("Display name"));
    expect(screen.getByLabelText("Display name")).toHaveFocus();
  });

  it("supports asChild slot delegation and preserves data-slot and ref", () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Label asChild variant="primary" size="lg">
        <span ref={ref}>Delegated label</span>
      </Label>,
    );

    const el = screen.getByText("Delegated label");
    expect(el.tagName).toBe("SPAN");
    expect(ref.current).toBe(el);
    expect(el).toHaveAttribute("data-slot", "label");
    expect(el).toHaveClass("text-primary-ink", "text-base");
  });

  it("passes axe accessibility audit when paired with a form control", async () => {
    const { container } = render(
      <div>
        <Label htmlFor="workspace-slug">Workspace slug</Label>
        <input id="workspace-slug" type="text" />
      </div>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
