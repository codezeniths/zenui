import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { createRef } from "react";
import { MotionConfig } from "motion/react";
import type { ReactElement } from "react";
import userEvent from "@testing-library/user-event";

vi.mock("motion/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("motion/react")>();
  return {
    ...actual,
    useReducedMotion: () => true,
  };
});

import { HelpfulRating } from "../widgets/helpful-rating";

function renderRating(ui: ReactElement) {
  return render(<MotionConfig reducedMotion="always">{ui}</MotionConfig>);
}

describe("HelpfulRating", () => {
  it("forwards ref, merges className, and sets data-slot", () => {
    const ref = createRef<HTMLDivElement>();
    renderRating(<HelpfulRating ref={ref} className="custom-helpful-rating" />);

    expect(ref.current).toBeInTheDocument();
    expect(ref.current).toHaveAttribute("data-slot", "helpful-rating");
    expect(ref.current).toHaveAttribute("data-submitted", "false");
    expect(ref.current).toHaveClass("custom-helpful-rating");
    expect(
      screen.getByRole("radiogroup", { name: "Was this page helpful?" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(5);
  });

  it("handles low rating, reason toggles, feedback note submission, and reset", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    const onReset = vi.fn();

    renderRating(
      <HelpfulRating
        onSubmit={onSubmit}
        onReset={onReset}
        successTitle="Feedback received"
        successSubtext="Appreciate the details."
      />,
    );

    const awful = screen.getByRole("radio", { name: "Awful" });
    await user.click(awful);
    expect(awful).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText("What went wrong?")).toBeInTheDocument();

    const reason = screen.getByRole("button", { name: "Missing an example" });
    await user.click(reason);
    expect(reason).toHaveAttribute("aria-pressed", "true");

    const textarea = screen.getByRole("textbox", { name: "Anything else?" });
    await user.type(textarea, "Add a controlled example");

    await user.click(screen.getByRole("button", { name: "Send feedback" }));

    expect(onSubmit).toHaveBeenCalledWith({
      rating: 1,
      reasons: ["Missing an example"],
      note: "Add a controlled example",
    });
    expect(screen.getByText("Feedback received")).toBeInTheDocument();
    expect(screen.getByText("Appreciate the details.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Change my answer" }));
    expect(onReset).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Was this page helpful?")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Awful" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
  });

  it("updates data-submitted and preserves selected pill foreground on hover preview", async () => {
    const user = userEvent.setup();
    const { container } = renderRating(
      <HelpfulRating
        question="How was this release?"
        subtext="Pick a sentiment"
        lowReasons={["Regression"]}
        highReasons={["Faster startup"]}
      />,
    );

    const root = container.querySelector('[data-slot="helpful-rating"]');
    expect(root).toHaveAttribute("data-submitted", "false");
    expect(screen.getByText("How was this release?")).toBeInTheDocument();
    expect(screen.getByText("Pick a sentiment")).toBeInTheDocument();

    const awful = screen.getByRole("radio", { name: "Awful" });
    const loveIt = screen.getByRole("radio", { name: "Love it" });
    await user.click(awful);
    expect(awful.style.color).toBe("var(--destructive-foreground)");
    expect(
      screen.getByRole("button", { name: "Regression" }),
    ).toBeInTheDocument();

    // Hovering another level must not swap the selected pill's foreground ink.
    fireEvent.pointerEnter(loveIt, { pointerType: "mouse" });
    expect(awful.style.color).toBe("var(--destructive-foreground)");

    await user.click(loveIt);
    expect(
      screen.getByRole("button", { name: "Faster startup" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Send feedback" }));
    expect(root).toHaveAttribute("data-submitted", "true");

    await user.click(screen.getByRole("button", { name: "Change my answer" }));
    expect(root).toHaveAttribute("data-submitted", "false");
  });

  it("clears selected reasons when switching between low and high ratings", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    renderRating(<HelpfulRating onSubmit={onSubmit} />);

    await user.click(screen.getByRole("radio", { name: "Meh" }));
    await user.click(screen.getByRole("button", { name: "Out of date" }));

    await user.click(screen.getByRole("radio", { name: "Love it" }));
    expect(screen.getByText("What helped most?")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Clear steps" }));

    await user.click(screen.getByRole("button", { name: "Send feedback" }));
    expect(onSubmit).toHaveBeenCalledWith({
      rating: 5,
      reasons: ["Clear steps"],
      note: "",
    });
  });

  it("supports keyboard arrow navigation across rating levels", () => {
    renderRating(<HelpfulRating />);

    const okay = screen.getByRole("radio", { name: "Okay" });
    okay.focus();
    fireEvent.keyDown(okay, { key: "ArrowRight" });
    const good = screen.getByRole("radio", { name: "Good" });
    expect(good).toHaveFocus();
    expect(good).toHaveAttribute("aria-checked", "true");

    fireEvent.keyDown(good, { key: "ArrowLeft" });
    expect(okay).toHaveFocus();
    expect(okay).toHaveAttribute("aria-checked", "true");
  });

  it("has no accessibility violations before and after expanding", async () => {
    const user = userEvent.setup();
    const { container } = renderRating(<HelpfulRating />);

    expect(await axe(container)).toHaveNoViolations();

    await user.click(screen.getByRole("radio", { name: "Good" }));
    expect(await axe(container)).toHaveNoViolations();

    await user.click(screen.getByRole("button", { name: "Send feedback" }));
    expect(await axe(container)).toHaveNoViolations();
  });
});
