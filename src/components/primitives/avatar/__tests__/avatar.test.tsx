import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";
import { createRef } from "react";

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  AvatarStatus,
  avatarVariants,
} from "../index";

describe("Avatar base component", () => {
  it("renders fallback initials with data-slot attributes", () => {
    render(
      <Avatar>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>,
    );

    const fallback = screen.getByText("JD");
    expect(fallback).toHaveAttribute("data-slot", "avatar-fallback");
    expect(fallback.closest("[data-slot='avatar']")).toHaveClass(
      "rounded-full",
      "size-8",
    );
  });

  it("renders image slot and merges refs cleanly", () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Avatar ref={ref} size="lg" shape="square">
        <AvatarImage src="https://example.com/avatar.png" alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>,
    );

    expect(ref.current).toHaveAttribute("data-slot", "avatar");
    expect(ref.current).toHaveClass("rounded-xl", "size-10");
  });

  it("renders presence indicator status and standalone AvatarStatus", () => {
    render(
      <div>
        <Avatar status="busy" size="xl">
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
        <AvatarStatus status="away" aria-label="User away" />
      </div>,
    );

    const statuses = screen.getAllByRole("status");
    expect(statuses[0]).toHaveAttribute("data-slot", "avatar-status");
    expect(statuses[0]).toHaveAttribute("data-status", "busy");
    expect(statuses[0]).toHaveClass("bg-destructive", "size-3.5");
    expect(statuses[1]).toHaveAttribute("aria-label", "User away");
    expect(statuses[1]).toHaveClass("bg-warning");
  });

  it("truncates AvatarGroup items beyond max and shows excess counter", () => {
    render(
      <AvatarGroup max={2} size="sm" shape="square">
        <Avatar>
          <AvatarFallback>A1</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>A2</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>A3</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>A4</AvatarFallback>
        </Avatar>
      </AvatarGroup>,
    );

    expect(screen.getByText("A1")).toBeInTheDocument();
    expect(screen.getByText("A2")).toBeInTheDocument();
    expect(screen.queryByText("A3")).not.toBeInTheDocument();
    expect(screen.getByText("+2")).toHaveAttribute(
      "data-slot",
      "avatar-group-excess",
    );
  });

  it("exposes size and shape variants via avatarVariants", () => {
    expect(avatarVariants({ size: "xs", shape: "circle" })).toContain("size-5");
    expect(avatarVariants({ size: "2xl", shape: "square" })).toContain(
      "rounded-xl",
    );
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <Avatar status="online">
        <AvatarFallback>UX</AvatarFallback>
      </Avatar>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
