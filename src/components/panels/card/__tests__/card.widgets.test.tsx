import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { axe } from "vitest-axe";

import {
  Expandable,
  ExpandableCard,
  ExpandableCardContent,
  ExpandableCardFooter,
  ExpandableCardHeader,
  ExpandableContent,
  ExpandableTrigger,
} from "../widgets/expandable-card";
import { CardFlip } from "../widgets/card-flip";

describe("CardFlip", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("toggles between front and back with keyboard Enter and Space", () => {
    const onFlippedChange = vi.fn();
    const { container, unmount } = render(
      <CardFlip
        label="Workspace pass"
        front={<div>Front side</div>}
        back={<div>Back side</div>}
        onFlippedChange={onFlippedChange}
      />,
    );

    const root = container.querySelector('[data-slot="card-flip"]');
    expect(root).toHaveAttribute("data-flipped", "false");
    expect(root).toHaveAttribute("aria-pressed", "false");

    fireEvent.keyDown(root!, { key: "Enter" });
    expect(onFlippedChange).toHaveBeenCalledWith(true);
    expect(root).toHaveAttribute("data-flipped", "true");
    expect(root).toHaveAttribute("aria-pressed", "true");

    fireEvent.keyDown(root!, { key: " " });
    expect(onFlippedChange).toHaveBeenCalledWith(false);
    expect(root).toHaveAttribute("data-flipped", "false");

    expect(() => unmount()).not.toThrow();
  });

  it("respects controlled flipped prop", () => {
    const { container, rerender } = render(
      <CardFlip
        flipped={false}
        front={<div>Front</div>}
        back={<div>Back</div>}
      />,
    );
    const root = container.querySelector('[data-slot="card-flip"]');
    expect(root).toHaveAttribute("data-flipped", "false");

    rerender(
      <CardFlip
        flipped={true}
        front={<div>Front</div>}
        back={<div>Back</div>}
      />,
    );
    expect(root).toHaveAttribute("data-flipped", "true");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <CardFlip
        label="Membership badge"
        front={<div>Front face</div>}
        back={<div>Back face</div>}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("ExpandableCard", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("expands and dismisses content cleanly", async () => {
    render(
      <Expandable>
        {({ isExpanded }) => (
          <ExpandableCard>
            <ExpandableCardHeader>Summary</ExpandableCardHeader>
            <ExpandableCardContent>
              <ExpandableContent>
                <div>Expanded details panel</div>
              </ExpandableContent>
            </ExpandableCardContent>
            <ExpandableCardFooter>
              <ExpandableTrigger>
                {isExpanded ? "Dismiss" : "Expand"}
              </ExpandableTrigger>
            </ExpandableCardFooter>
          </ExpandableCard>
        )}
      </Expandable>,
    );

    expect(
      screen.queryByText("Expanded details panel"),
    ).not.toBeInTheDocument();
    const trigger = screen.getByRole("button", { name: "Expand" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);
    expect(screen.getByText("Expanded details panel")).toBeInTheDocument();
    const dismiss = screen.getByRole("button", { name: "Dismiss" });
    expect(dismiss).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(dismiss);
    await waitFor(() => {
      expect(
        screen.queryByText("Expanded details panel"),
      ).not.toBeInTheDocument();
    });
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <Expandable defaultExpanded>
        <ExpandableCard>
          <ExpandableCardHeader>Release notes</ExpandableCardHeader>
          <ExpandableCardContent>
            <ExpandableContent>
              <div>Performance improvements and bug fixes.</div>
            </ExpandableContent>
          </ExpandableCardContent>
          <ExpandableCardFooter>
            <ExpandableTrigger>Dismiss</ExpandableTrigger>
          </ExpandableCardFooter>
        </ExpandableCard>
      </Expandable>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
