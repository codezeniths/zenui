import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import { PhoneInput } from "../index";

describe("PhoneInput", () => {
  it("renders country selector and tel input", () => {
    render(<PhoneInput aria-label="Phone number" defaultCountry="US" />);

    expect(
      screen.getByRole("combobox", { name: "Country code" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: "Phone number" }),
    ).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <PhoneInput
        aria-label="Phone number"
        countries={[
          { code: "US", name: "United States", dialCode: "+1" },
          { code: "GB", name: "United Kingdom", dialCode: "+44" },
        ]}
      />,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
