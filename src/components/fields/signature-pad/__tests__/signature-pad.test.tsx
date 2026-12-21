import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";

import { SignaturePad, signaturePadVariants } from "../index";

describe("SignaturePad base component", () => {
  it("renders canvas drawing surface with guide line and disabled footer controls", () => {
    render(<SignaturePad label="Approval signature" />);

    expect(
      screen.getByRole("img", { name: "Approval signature, empty" }),
    ).toHaveAttribute("data-slot", "signature-pad-canvas");
    expect(screen.getByRole("button", { name: "Undo" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Clear" })).toBeDisabled();
  });

  it("exposes surface variants cleanly", () => {
    expect(signaturePadVariants({ variant: "glass" })).toContain("glass-panel");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(<SignaturePad label="Sign off" />);
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
