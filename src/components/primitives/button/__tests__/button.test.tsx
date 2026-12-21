import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";
import { createRef } from "react";
import userEvent from "@testing-library/user-event";

import { Button, ButtonGroup, ButtonSpinner, buttonVariants } from "../index";

describe("Button base component", () => {
  it("renders a native button with data-slot='button' and type='button' by default", () => {
    render(<Button>Save changes</Button>);
    const button = screen.getByRole("button", { name: "Save changes" });

    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveAttribute("data-slot", "button");
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveClass("bg-primary", "text-primary-foreground", "h-10");
  });

  it("forwards ref and native attributes", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button ref={ref} type="submit" className="tracking-wide">
        Submit
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Submit" });
    expect(ref.current).toBe(button);
    expect(button).toHaveAttribute("type", "submit");
    expect(button).toHaveClass("tracking-wide");
  });

  it("triggers click handlers when enabled and blocks when disabled or loading", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    const { rerender } = render(<Button onClick={onClick}>Run</Button>);
    await user.click(screen.getByRole("button", { name: "Run" }));
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button disabled onClick={onClick}>
        Run
      </Button>,
    );
    const disabledBtn = screen.getByRole("button", { name: "Run" });
    expect(disabledBtn).toBeDisabled();
    expect(disabledBtn).toHaveAttribute("aria-disabled", "true");
    await user.click(disabledBtn);
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button isLoading loadingText="Saving..." onClick={onClick}>
        Run
      </Button>,
    );
    const loadingBtn = screen.getByRole("button", { name: /Saving.../i });
    expect(loadingBtn).toBeDisabled();
    expect(loadingBtn).toHaveAttribute("aria-busy", "true");
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("supports custom spinner and leading/trailing icon slots", () => {
    const { rerender } = render(
      <Button
        leftIcon={<span data-testid="lead-icon">L</span>}
        rightIcon={<span data-testid="trail-icon">R</span>}
      >
        Action
      </Button>,
    );

    expect(screen.getByTestId("lead-icon")).toBeInTheDocument();
    expect(screen.getByTestId("trail-icon")).toBeInTheDocument();

    rerender(
      <Button
        isLoading
        spinner={<span data-testid="custom-spinner">Busy</span>}
      >
        Action
      </Button>,
    );

    expect(screen.getByTestId("custom-spinner")).toBeInTheDocument();
    expect(screen.queryByTestId("lead-icon")).not.toBeInTheDocument();
  });

  it("supports polymorphic delegation via asChild without setting type or disabled on anchors", () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Button asChild variant="outline" size="sm">
        <a ref={ref} href="#docs">
          Documentation
        </a>
      </Button>,
    );

    const link = screen.getByRole("link", { name: "Documentation" });
    expect(link.tagName).toBe("A");
    expect(ref.current).toBe(link);
    expect(link).toHaveAttribute("data-slot", "button");
    expect(link).not.toHaveAttribute("type");
    expect(link).not.toHaveAttribute("disabled");
    expect(link).toHaveClass("border", "border-control", "h-8");
  });

  it("exposes semantic variants, sizes, widths, and standardized destructive styling without danger alias", () => {
    expect(buttonVariants({ variant: "destructive" })).toContain(
      "bg-destructive",
    );
    expect(buttonVariants({ variant: "destructive-outline" })).toContain(
      "text-destructive-ink",
    );
    expect(buttonVariants({ variant: "destructive-tint" })).toContain(
      "bg-destructive-subtle",
    );
    expect(buttonVariants({ variant: "primary-tint" })).toContain(
      "bg-primary-subtle",
    );
    expect(buttonVariants({ variant: "primary-outline" })).toContain(
      "text-primary-ink",
    );
    expect(buttonVariants({ variant: "success-outline" })).toContain(
      "text-success-ink",
    );
    expect(buttonVariants({ variant: "warning-outline" })).toContain(
      "text-warning-ink",
    );
    expect(buttonVariants({ variant: "info-outline" })).toContain(
      "text-info-ink",
    );
    expect(buttonVariants({ variant: "secondary" })).toContain("bg-secondary");
    expect(buttonVariants({ variant: "secondary-outline" })).toContain(
      "text-secondary-ink",
    );
    expect(buttonVariants({ size: "icon-md-full" })).toContain("rounded-full");
    expect(buttonVariants({ width: "full" })).toContain("w-full");
    expect(
      buttonVariants({ variant: "unstyled", size: "unstyled" }),
    ).not.toContain("bg-primary");
  });

  it("retains semantic variant styling when loading instead of grey disabled styling", () => {
    render(
      <Button variant="destructive" isLoading>
        Deleting
      </Button>,
    );
    const loadingBtn = screen.getByRole("button", { name: /Deleting/i });
    expect(loadingBtn).toHaveAttribute("data-loading", "true");
    expect(loadingBtn).toHaveAttribute("data-variant", "destructive");
    expect(loadingBtn).toHaveClass("bg-destructive", "opacity-75");
    expect(loadingBtn).not.toHaveClass("disabled:bg-inset");
  });

  it("renders ButtonGroup with attached and detached orientations and standalone ButtonSpinner", () => {
    render(
      <div>
        <ButtonGroup aria-label="Text alignment">
          <Button variant="outline">Left</Button>
          <Button variant="outline">Center</Button>
        </ButtonGroup>
        <ButtonGroup orientation="vertical" attached={false} aria-label="Stack">
          <Button>Top</Button>
          <Button>Bottom</Button>
        </ButtonGroup>
        <ButtonSpinner srLabel="Syncing data" />
      </div>,
    );

    const groups = screen.getAllByRole("group");
    expect(groups[0]).toHaveAttribute("data-slot", "button-group");
    expect(groups[0]).toHaveAttribute("data-orientation", "horizontal");
    expect(groups[1]).toHaveAttribute("data-orientation", "vertical");
    expect(groups[1]).toHaveClass("gap-2");
    expect(screen.getByText("Syncing data")).toBeInTheDocument();
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <div>
        <Button>Primary action</Button>
        <Button variant="destructive">Delete</Button>
        <Button size="icon-md" aria-label="Close panel">
          ×
        </Button>
      </div>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
