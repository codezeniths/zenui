import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";
import { createRef } from "react";
import userEvent from "@testing-library/user-event";

import { FloatingLabelInput, Input, inputVariants } from "../index";

describe("Input base component", () => {
  it("renders native input with data-slot, ref forwarding, and error state", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLInputElement>();

    render(
      <Input
        ref={ref}
        aria-label="Email"
        isError
        placeholder="name@example.com"
      />,
    );

    const input = screen.getByLabelText("Email");
    expect(ref.current).toBe(input);
    expect(input).toHaveAttribute("data-slot", "input");
    expect(input).toHaveAttribute("aria-invalid", "true");
    await user.type(input, "ada@example.com");
    expect(input).toHaveValue("ada@example.com");
  });

  it("renders FloatingLabelInput with shared floating-field shell, label, required marker, and invalid state", () => {
    render(
      <FloatingLabelInput
        label="Workspace name"
        required
        aria-invalid="true"
      />,
    );
    const input = screen.getByLabelText(/Workspace name/);
    const shell = input.closest("[data-slot='floating-field']");
    expect(shell).toHaveAttribute("data-invalid", "true");
    expect(
      shell?.querySelector("[data-slot='floating-field-label']"),
    ).toBeInTheDocument();
    expect(screen.getByText("*")).toHaveAttribute(
      "data-slot",
      "field-required",
    );
  });

  it("exposes variant classes and keeps underlined flush when pill shape is passed", () => {
    expect(inputVariants({ variant: "default", shape: "pill" })).toContain(
      "px-5",
    );
    expect(inputVariants({ variant: "filled" })).toContain("bg-inset");
    const underlinedPill = inputVariants({
      variant: "underlined",
      shape: "pill",
    });
    expect(underlinedPill).toContain("px-0");
    expect(underlinedPill).not.toContain("px-5");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(<FloatingLabelInput label="Full name" />);
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
