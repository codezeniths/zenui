import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import { FloatingLabelTextarea, Textarea, textareaVariants } from "../index";

describe("Textarea base component", () => {
  it("updates character count live when maxLength is set", async () => {
    const user = userEvent.setup();
    render(<Textarea aria-label="Bio" maxLength={50} showCount />);

    const area = screen.getByLabelText("Bio");
    await user.type(area, "Hello");
    expect(screen.getByText("5 / 50")).toHaveAttribute(
      "data-slot",
      "textarea-character-count",
    );
  });

  it("exposes variants cleanly and supports FloatingLabelTextarea via shared shell", () => {
    expect(textareaVariants({ variant: "filled", resize: "none" })).toContain(
      "resize-none",
    );
    render(<FloatingLabelTextarea label="Notes" required isError />);
    const area = screen.getByLabelText(/Notes/);
    expect(area).toHaveAttribute("placeholder", "Notes");
    expect(area).toHaveAttribute("data-variant", "default");
    const shell = area.closest("[data-slot='floating-field']");
    expect(shell).toHaveAttribute("data-invalid", "true");
    expect(
      shell?.querySelector("[data-slot='floating-field-label']"),
    ).toBeInTheDocument();
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(<FloatingLabelTextarea label="Summary" />);
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
