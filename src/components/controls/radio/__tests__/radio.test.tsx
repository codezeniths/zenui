import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import {
  RadioGroup,
  RadioGroupCard,
  RadioGroupPill,
  radioItemVariants,
} from "../index";

describe("RadioGroup base component", () => {
  it("selects radio options cleanly across cards and pills", async () => {
    const user = userEvent.setup();
    render(
      <RadioGroup defaultValue="starter" aria-label="Plan">
        <RadioGroupCard
          value="starter"
          title="Starter"
          description="Free tier"
        />
        <RadioGroupPill value="pro">Pro</RadioGroupPill>
      </RadioGroup>,
    );

    const radios = screen.getAllByRole("radio");
    expect(radios[0]).toBeChecked();
    await user.click(radios[1]!);
    expect(radios[1]).toBeChecked();
    expect(radios[0]).not.toBeChecked();
  });

  it("exposes item size variants cleanly", () => {
    expect(radioItemVariants({ size: "lg" })).toContain("size-5");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <RadioGroup defaultValue="a" aria-label="Billing cycle">
        <RadioGroupCard
          value="a"
          title="Monthly"
          description="Billed monthly"
        />
        <RadioGroupCard value="b" title="Annual" description="Save 20%" />
      </RadioGroup>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
