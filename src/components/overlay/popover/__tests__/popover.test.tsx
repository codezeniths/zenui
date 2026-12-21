import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import { Button } from "#components/primitives/button";

import {
  Popover,
  PopoverArrow,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../index";

describe("Popover", () => {
  it("renders open popover content inline when portal is false", () => {
    render(
      <Popover open>
        <PopoverTrigger asChild>
          <Button variant="outline">Options</Button>
        </PopoverTrigger>
        <PopoverContent portal={false}>
          <PopoverHeader>
            <PopoverTitle>Display</PopoverTitle>
            <PopoverDescription>Configure layout density.</PopoverDescription>
          </PopoverHeader>
          <PopoverArrow />
        </PopoverContent>
      </Popover>,
    );

    expect(screen.getByText("Display")).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <Popover open>
        <PopoverTrigger asChild>
          <Button variant="outline">Settings</Button>
        </PopoverTrigger>
        <PopoverContent portal={false} aria-label="Quick settings">
          <PopoverTitle>Quick settings</PopoverTitle>
        </PopoverContent>
      </Popover>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
