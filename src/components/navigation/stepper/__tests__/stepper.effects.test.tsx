import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { createRef } from "react";
import userEvent from "@testing-library/user-event";

let mockReducedMotion = false;

vi.mock("motion/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("motion/react")>();
  return {
    ...actual,
    useReducedMotion: () => mockReducedMotion,
  };
});

import { GLOW_STEPPER_COLORS, GlowStepper } from "../effects/glow-stepper";
import {
  StepperControls,
  StepperNavigation,
  StepperPanel,
  StepperProgress,
} from "../index";

const STEPS = [
  { id: "account", title: "Account" },
  { id: "team", title: "Team" },
  { id: "review", title: "Review" },
];

afterEach(() => {
  mockReducedMotion = false;
  vi.restoreAllMocks();
});

describe("GlowStepper effect contract", () => {
  it("renders data-slot, data-effect, forwards ref, merges className, and wraps StepperProvider", () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <GlowStepper
        ref={ref}
        steps={STEPS}
        initialStep="team"
        className="max-w-xl"
      >
        <StepperNavigation />
        <StepperProgress />
        <StepperPanel forStep="team">Team settings</StepperPanel>
        <StepperControls />
      </GlowStepper>,
    );

    const root = container.querySelector('[data-slot="glow-stepper"]');
    expect(root).not.toBeNull();
    expect(root).toHaveAttribute("data-effect", "glow");
    expect(root).toHaveAttribute("data-color", "primary");
    expect(root).toHaveClass("max-w-xl");
    expect(ref.current).toBe(root);

    const inner = root?.querySelector('[data-slot="stepper"]');
    expect(inner).not.toBeNull();
    expect(screen.getByText("Team settings")).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Progress" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "50",
    );

    const hiddenLayers = root?.querySelectorAll('[aria-hidden="true"]');
    expect(hiddenLayers && hiddenLayers.length >= 2).toBe(true);
    hiddenLayers?.forEach((el) => {
      if (el.getAttribute("data-slot") === "glow-stepper-aura") {
        expect(el).toHaveClass("pointer-events-none");
      }
    });
  });

  it("supports interactive step navigation and forwards onStepChange", async () => {
    const user = userEvent.setup();
    const onStepChange = vi.fn();

    render(
      <GlowStepper
        steps={STEPS}
        initialStep="account"
        onStepChange={onStepChange}
      >
        <StepperNavigation />
        <StepperPanel forStep="account">Account panel</StepperPanel>
        <StepperPanel forStep="team">Team panel</StepperPanel>
        <StepperControls />
      </GlowStepper>,
    );

    expect(screen.getByText("Account panel")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next" }));

    expect(onStepChange).toHaveBeenCalledWith(
      expect.objectContaining({ id: "team" }),
    );
    expect(screen.getByText("Team panel")).toBeInTheDocument();
  });

  it("supports all 17 semantic and categorical colors plus glowColor override", () => {
    expect(GLOW_STEPPER_COLORS).toHaveLength(17);

    const { container } = render(
      <div>
        {GLOW_STEPPER_COLORS.map((color) => (
          <GlowStepper key={color} color={color} steps={STEPS}>
            <StepperNavigation />
          </GlowStepper>
        ))}
        <GlowStepper color="rose" glowColor="var(--emerald)" steps={STEPS}>
          <StepperNavigation />
        </GlowStepper>
      </div>,
    );

    const instances = container.querySelectorAll(
      '[data-slot="glow-stepper"][data-effect="glow"]',
    );
    expect(instances).toHaveLength(18);

    GLOW_STEPPER_COLORS.forEach((color) => {
      const el = container.querySelector<HTMLElement>(
        `[data-slot="glow-stepper"][data-color="${color}"]`,
      );
      expect(el).not.toBeNull();
      const expectedToken =
        color === "secondary" ? "var(--secondary-ink)" : `var(--${color})`;
      expect(el?.style.getPropertyValue("--glow-color")).toBe(expectedToken);
      expect(el?.style.getPropertyValue("--zen-glow-color")).toBe(
        expectedToken,
      );
      if (color === "primary") {
        expect(el?.style.getPropertyValue("--primary")).toBe("");
      } else {
        expect(el?.style.getPropertyValue("--primary")).toBe(`var(--${color})`);
      }
    });

    const overrideEl = instances[17] as HTMLElement;
    expect(overrideEl.style.getPropertyValue("--glow-color")).toBe(
      "var(--emerald)",
    );
    expect(overrideEl.style.getPropertyValue("--primary")).toBe("");
  });

  it("renders statically under prefers-reduced-motion", () => {
    mockReducedMotion = true;
    const { container } = render(
      <GlowStepper steps={STEPS} initialStep="team">
        <StepperNavigation />
      </GlowStepper>,
    );

    const root = container.querySelector('[data-slot="glow-stepper"]');
    expect(root).toHaveAttribute("data-reduced-motion", "true");
    expect(root).toHaveClass("transition-none");
    expect(root?.querySelector(".animate-pulse")).toBeNull();
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <GlowStepper steps={STEPS} initialStep="team">
        <StepperNavigation />
        <StepperPanel forStep="team">Team configuration</StepperPanel>
        <StepperControls />
      </GlowStepper>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
