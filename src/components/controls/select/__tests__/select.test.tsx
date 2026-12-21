import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  selectTriggerVariants,
  SelectValue,
} from "../index";

describe("Select base component", () => {
  it("renders trigger and open options list cleanly", () => {
    const { container } = render(
      <Select open defaultValue="ts">
        <SelectTrigger aria-label="Language">
          <SelectValue placeholder="Choose language" />
        </SelectTrigger>
        <SelectContent portal={false}>
          <SelectGroup>
            <SelectLabel>Languages</SelectLabel>
            <SelectItem value="ts">TypeScript</SelectItem>
            <SelectItem value="rust">Rust</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>,
    );

    const trigger = container.querySelector('[data-slot="select-trigger"]');
    expect(trigger).toHaveAttribute("role", "combobox");
    expect(trigger).toHaveAttribute("aria-label", "Language");
    expect(screen.getByRole("option", { name: "Rust" })).toBeInTheDocument();
  });

  it("exposes trigger variants cleanly", () => {
    expect(
      selectTriggerVariants({ shape: "pill", variant: "subtle" }),
    ).toContain("rounded-full");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <Select>
        <SelectTrigger aria-label="Theme mode">
          <SelectValue placeholder="Select mode" />
        </SelectTrigger>
        <SelectContent portal={false}>
          <SelectItem value="light">Light</SelectItem>
          <SelectItem value="dark">Dark</SelectItem>
        </SelectContent>
      </Select>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
