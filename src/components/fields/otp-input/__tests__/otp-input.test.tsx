import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";

import {
  OtpGroup,
  OtpInput,
  OtpSeparator,
  OtpSlot,
  otpSlotVariants,
} from "../index";

describe("OtpInput base component", () => {
  it("renders OTP slots, separator, and textbox control", () => {
    render(
      <OtpInput maxLength={4} aria-label="Verification code" defaultValue="12">
        <OtpGroup>
          <OtpSlot index={0} />
          <OtpSlot index={1} />
        </OtpGroup>
        <OtpSeparator />
        <OtpGroup>
          <OtpSlot index={2} />
          <OtpSlot index={3} />
        </OtpGroup>
      </OtpInput>,
    );

    expect(
      screen.getByRole("textbox", { name: "Verification code" }),
    ).toHaveValue("12");
    expect(screen.getByRole("separator")).toBeInTheDocument();
  });

  it("exposes slot size variants cleanly", () => {
    expect(otpSlotVariants({ size: "lg" })).toContain("size-14");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <OtpInput maxLength={4} aria-label="One-time password">
        <OtpGroup>
          <OtpSlot index={0} />
          <OtpSlot index={1} />
          <OtpSlot index={2} />
          <OtpSlot index={3} />
        </OtpGroup>
      </OtpInput>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
