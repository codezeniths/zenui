import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import {
  DatePicker,
  DateRangePicker,
  DateTimePicker,
  TimePicker,
  WheelTimePicker,
} from "../index";

describe("DateTimePicker family", () => {
  it("renders DatePicker trigger and opens calendar popover", async () => {
    const user = userEvent.setup();
    const { container } = render(<DatePicker placeholder="Select date" />);

    expect(
      screen.getByRole("button", { name: "Select date" }),
    ).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();

    await user.click(screen.getByRole("button", { name: "Select date" }));
    expect(
      screen.getByRole("dialog", { name: "Choose date" }),
    ).toBeInTheDocument();
  });

  it("renders DateRangePicker with presets", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<DateRangePicker onSelect={onSelect} placeholder="Select range" />);

    await user.click(screen.getByRole("button", { name: "Select range" }));
    await user.click(screen.getByRole("button", { name: "Today" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("renders TimePicker and WheelTimePicker without axe violations", async () => {
    const { container } = render(
      <div>
        <TimePicker defaultValue="09:30 AM" />
        <WheelTimePicker
          defaultValue={{ hour: "09", minute: "30", period: "AM" }}
        />
      </div>,
    );

    expect(screen.getAllByRole("spinbutton")).toHaveLength(3);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("opens DateTimePicker with time bar", async () => {
    const user = userEvent.setup();
    render(<DateTimePicker placeholder="Select date & time" />);

    await user.click(
      screen.getByRole("button", { name: "Select date & time" }),
    );
    expect(
      screen.getByRole("dialog", { name: "Choose date and time" }),
    ).toBeInTheDocument();
  });
});
