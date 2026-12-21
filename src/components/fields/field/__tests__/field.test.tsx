import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import { Input } from "#components/fields/input";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FloatingField,
} from "../index";

describe("Field", () => {
  it("links label, description, and error state via context", () => {
    render(
      <FieldGroup>
        <Field id="email" required isInvalid>
          <FieldLabel>Email</FieldLabel>
          <Input id="email" type="email" />
          <FieldDescription>Work email preferred.</FieldDescription>
          <FieldError errors={["Email is required"]} />
        </Field>
      </FieldGroup>,
    );

    expect(screen.getByLabelText(/Email/)).toHaveAttribute("id", "email");
    expect(screen.getByRole("alert")).toHaveTextContent("Email is required");
  });

  it("renders FloatingField linking label, required marker, and error context", () => {
    render(
      <Field id="phone" required isInvalid>
        <FloatingField label="Phone number">
          <Input id="phone" placeholder="(555) 123-4567" />
        </FloatingField>
      </Field>,
    );

    const input = screen.getByLabelText(/Phone number/);
    expect(input).toHaveAttribute("id", "phone");
    const wrapper = input.closest("[data-slot='floating-field']");
    expect(wrapper).toHaveAttribute("data-invalid", "true");
    expect(
      wrapper?.querySelector("[data-slot='floating-field-label']"),
    ).toBeInTheDocument();
  });

  it("renders FloatingField standalone without a Field parent", () => {
    render(
      <FloatingField label="Workspace" htmlFor="ws-standalone" required>
        <Input id="ws-standalone" placeholder="Workspace" />
      </FloatingField>,
    );

    const input = screen.getByLabelText(/Workspace/);
    expect(input).toHaveAttribute("id", "ws-standalone");
    expect(
      input
        .closest("[data-slot='floating-field']")
        ?.querySelector("[data-slot='field-required']"),
    ).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <Field id="name">
        <FieldLabel>Full name</FieldLabel>
        <Input id="name" />
        <FieldDescription>Displayed on your profile.</FieldDescription>
      </Field>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
