import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import { Badge, BadgeDot, badgeVariants, TopicBadge } from "../index";

describe("Badge base component", () => {
  it("renders status pill with data-slot='badge' and default tint styling", () => {
    render(<Badge>Beta</Badge>);

    const badge = screen.getByText("Beta").closest("[data-slot='badge']");
    expect(badge?.tagName).toBe("SPAN");
    expect(badge).toHaveClass(
      "bg-primary-subtle",
      "text-primary-ink",
      "rounded-full",
    );
  });

  it("renders optional dot, icons, and fires onRemove without bubbling", async () => {
    const user = userEvent.setup();
    const onParentClick = vi.fn();
    const onRemove = vi.fn();

    render(
      <div onClick={onParentClick} role="presentation">
        <Badge dot pulse removable onRemove={onRemove} color="success">
          Online
        </Badge>
      </div>,
    );

    expect(
      document.querySelector("[data-slot='badge-dot']"),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Remove badge" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onParentClick).not.toHaveBeenCalled();
  });

  it("renders TopicBadge count and supports polymorphic asChild delegation", () => {
    render(
      <div>
        <TopicBadge label="TypeScript" count={42} color="info" />
        <Badge asChild variant="outline" color="destructive">
          <a href="#errors">Errors</a>
        </Badge>
      </div>,
    );

    expect(screen.getByText("42")).toHaveAttribute(
      "data-slot",
      "topic-badge-count",
    );
    const link = screen.getByRole("link", { name: "Errors" });
    expect(link).toHaveAttribute("data-slot", "badge");
    expect(link).toHaveAttribute("data-variant", "outline");
    expect(link).toHaveAttribute("data-color", "destructive");
    expect(link).toHaveClass("text-destructive-ink");
  });

  it("exposes compound variant helpers and BadgeDot standalone", () => {
    expect(badgeVariants({ variant: "solid", color: "warning" })).toContain(
      "bg-warning",
    );
    render(<BadgeDot color="violet" />);
    expect(document.querySelector("[data-slot='badge-dot']")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <Badge removable color="primary">
        Release v1.0
      </Badge>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
