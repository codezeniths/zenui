import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import { Calendar } from "../index";

describe("Calendar", () => {
  it("renders a navigable month grid", () => {
    const month = new Date(2026, 4, 1);
    const { container } = render(
      <Calendar mode="single" month={month} selected={new Date(2026, 4, 15)} />,
    );

    expect(container.querySelector('[data-slot="calendar"]')).toBeTruthy();
    expect(screen.getByText("May 2026")).toBeTruthy();
  });

  it("supports secondary navigation button variant", () => {
    const { container } = render(
      <Calendar navButtonVariant="secondary" month={new Date(2026, 4, 1)} />,
    );

    const prevButton = container.querySelector(".rdp-button_previous");
    expect(prevButton?.className).toContain("bg-secondary");
  });

  it("renders activity dots for activity modifier dates", () => {
    const activityDate = new Date(2026, 4, 10);
    const { container } = render(
      <Calendar
        mode="single"
        month={new Date(2026, 4, 1)}
        modifiers={{ activity: [activityDate] }}
      />,
    );

    expect(
      container.querySelector('[data-slot="calendar-activity-dot"]'),
    ).toBeTruthy();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <Calendar mode="single" month={new Date(2026, 4, 1)} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
