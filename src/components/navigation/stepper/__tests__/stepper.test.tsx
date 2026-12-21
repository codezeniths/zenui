import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import {
  StepperControls,
  StepperNavigation,
  StepperPanel,
  StepperProgress,
  StepperProvider,
} from "../index";

const STEPS = [
  { id: "account", title: "Account" },
  { id: "team", title: "Team" },
  { id: "review", title: "Review" },
];

describe("Stepper", () => {
  it("renders navigation, active step panel, and controls", () => {
    render(
      <StepperProvider steps={STEPS} initialStep="team">
        <StepperNavigation />
        <StepperProgress />
        <StepperPanel forStep="team">Team configuration</StepperPanel>
        <StepperControls />
      </StepperProvider>,
    );

    expect(
      screen.getByRole("navigation", { name: "Progress" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Team configuration")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "50",
    );
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <StepperProvider steps={STEPS} initialStep="account">
        <StepperNavigation />
        <StepperPanel forStep="account">Account setup</StepperPanel>
      </StepperProvider>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
