import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import { Button } from "#components/primitives/button";

import {
  HoverCard,
  HoverCardArrow,
  HoverCardContent,
  HoverCardTrigger,
} from "../index";

describe("HoverCard", () => {
  it("renders open content inline when portal is false", () => {
    render(
      <HoverCard open>
        <HoverCardTrigger asChild>
          <Button variant="outline">Preview</Button>
        </HoverCardTrigger>
        <HoverCardContent portal={false}>
          Profile summary
          <HoverCardArrow />
        </HoverCardContent>
      </HoverCard>,
    );

    expect(screen.getByText("Profile summary")).toBeTruthy();
    const content = screen
      .getByText("Profile summary")
      .closest('[data-slot="hover-card-content"]');
    expect(content?.className).toContain("bg-popover");
  });

  it("applies the tinted variant without overriding surface utilities", () => {
    render(
      <HoverCard open>
        <HoverCardTrigger asChild>
          <Button variant="outline">Inspect</Button>
        </HoverCardTrigger>
        <HoverCardContent portal={false} variant="tinted">
          Tinted details
        </HoverCardContent>
      </HoverCard>,
    );

    const content = screen
      .getByText("Tinted details")
      .closest('[data-slot="hover-card-content"]');
    expect(content).toHaveAttribute("data-variant", "tinted");
    expect(content?.className).not.toContain("bg-popover");
    expect(content?.className).not.toContain("border-primary");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <HoverCard open>
        <HoverCardTrigger asChild>
          <Button variant="outline">Profile</Button>
        </HoverCardTrigger>
        <HoverCardContent portal={false}>Member since 2024</HoverCardContent>
      </HoverCard>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
