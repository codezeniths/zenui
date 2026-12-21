import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertDetails,
  AlertTitle,
  alertVariants,
} from "../index";

describe("Alert base component", () => {
  it("renders alert region with title, description, default icon, and dismiss button", async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();

    render(
      <Alert
        color="destructive"
        variant="tint"
        dismissible
        onDismiss={onDismiss}
      >
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>Please update your billing card.</AlertDescription>
        <AlertAction>Retry</AlertAction>
      </Alert>,
    );

    const alert = screen.getByRole("alert");
    expect(alert).toHaveAttribute("data-slot", "alert");
    expect(alert).toHaveAttribute("data-color", "destructive");
    expect(alert).toHaveClass("bg-destructive-subtle", "text-destructive-ink");

    await user.click(screen.getByRole("button", { name: "Dismiss alert" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("expands technical details via composed Collapsible primitive", async () => {
    const user = userEvent.setup();
    render(
      <Alert color="info">
        <AlertTitle>Connection notice</AlertTitle>
        <AlertDetails summary="Inspect stack trace">
          ERR_TIMEOUT_504
        </AlertDetails>
      </Alert>,
    );

    const trigger = screen.getByRole("button", { name: "Inspect stack trace" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("ERR_TIMEOUT_504")).toBeVisible();
  });

  it("exposes borderless luminous, soft tint, solid, outline, subtle, and left-accent variants cleanly", () => {
    expect(alertVariants({ variant: "luminous", color: "warning" })).toContain(
      "border-0",
    );
    expect(alertVariants({ variant: "tint", color: "info" })).toContain(
      "bg-info-subtle",
    );
    expect(alertVariants({ variant: "tint", color: "cyan" })).toContain(
      "bg-cyan-subtle",
    );
    expect(alertVariants({ variant: "solid", color: "success" })).toContain(
      "bg-success",
    );
    expect(
      alertVariants({ variant: "left-accent", color: "primary" }),
    ).toContain("border-l-primary");
  });

  it("renders a rounded corner close button for stacked alerts and static chip for inline alerts", () => {
    const { rerender } = render(
      <Alert color="info" variant="luminous" dismissible>
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Check positioning.</AlertDescription>
      </Alert>,
    );

    const closeBtn = screen.getByRole("button", { name: "Dismiss alert" });
    expect(closeBtn).toHaveClass("absolute", "rounded-full");
    expect(closeBtn).not.toHaveClass("relative");

    rerender(
      <Alert color="success" variant="tint" layout="inline" dismissible>
        <AlertTitle>Done</AlertTitle>
      </Alert>,
    );

    const inlineCloseBtn = screen.getByRole("button", {
      name: "Dismiss alert",
    });
    expect(inlineCloseBtn).toHaveClass("static", "rounded-full");
    expect(inlineCloseBtn).not.toHaveClass("absolute");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <Alert color="success" layout="inline">
        <AlertTitle>Saved</AlertTitle>
        <AlertDescription>Preferences updated.</AlertDescription>
      </Alert>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
