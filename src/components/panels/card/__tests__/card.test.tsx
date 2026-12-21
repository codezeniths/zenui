import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../index";

describe("Card", () => {
  it("exposes the interactive prop independently of its surface", () => {
    const { container } = render(<Card variant="section" interactive />);
    const card = container.querySelector('[data-slot="card"]');

    expect(card).toHaveAttribute("data-interactive", "true");
    expect(card).toHaveClass("cursor-pointer");
  });

  it("renders all card slots cleanly", () => {
    const { container } = render(
      <Card variant="elevated" size="lg">
        <CardHeader>
          <CardTitle>Billing</CardTitle>
          <CardDescription>Manage subscription details</CardDescription>
          <CardAction>Active</CardAction>
        </CardHeader>
        <CardContent>Plan details</CardContent>
        <CardFooter>Updated today</CardFooter>
      </Card>,
    );

    expect(container.querySelector('[data-slot="card"]')).toHaveAttribute(
      "data-variant",
      "elevated",
    );
    expect(screen.getByText("Billing")).toBeInTheDocument();
    expect(screen.getByText("Plan details")).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>Summary</CardTitle>
          <CardDescription>Overview of workspace activity</CardDescription>
        </CardHeader>
        <CardContent>All systems operational</CardContent>
      </Card>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
