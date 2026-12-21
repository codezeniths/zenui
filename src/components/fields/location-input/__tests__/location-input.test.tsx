import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import { LocationInput, type LocationOption } from "../index";

const SAMPLE_LOCATIONS: LocationOption[] = [
  {
    id: "sf",
    label: "San Francisco, California, United States",
    city: "San Francisco",
    state: "California",
    country: "United States",
    countryCode: "US",
  },
  {
    id: "tk",
    label: "Tokyo, Japan",
    city: "Tokyo",
    country: "Japan",
    countryCode: "JP",
  },
];

describe("LocationInput", () => {
  it("renders combobox input without axe violations", async () => {
    const { container } = render(
      <LocationInput aria-label="City" options={SAMPLE_LOCATIONS} />,
    );

    expect(screen.getByRole("combobox", { name: "City" })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("filters static options and selects an item", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <LocationInput
        aria-label="City"
        options={SAMPLE_LOCATIONS}
        debounceMs={10}
        onChange={onChange}
      />,
    );

    await user.type(screen.getByRole("combobox", { name: "City" }), "Tok");
    await waitFor(() => {
      expect(screen.getByRole("option", { name: /Tokyo/ })).toBeInTheDocument();
    });

    await user.click(screen.getByRole("option", { name: /Tokyo/ }));
    expect(onChange).toHaveBeenCalledWith(SAMPLE_LOCATIONS[1]);
  });
});
