import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import { Rating } from "../index";

describe("Rating", () => {
  it("renders accessible star radio group", () => {
    render(<Rating defaultValue={3} max={5} name="Service rating" />);

    const group = screen.getByRole("radiogroup", { name: "Service rating" });
    expect(group).toBeInTheDocument();
    expect(group).toHaveAttribute("data-variant", "solid");
    expect(group).toHaveAttribute("data-color", "amber");
    expect(screen.getAllByRole("radio")).toHaveLength(5);
  });

  it("supports solid, outline, and tinted variants across colors", () => {
    const { container, rerender } = render(
      <Rating
        defaultValue={4}
        variant="outline"
        color="emerald"
        name="Quality rating"
      />,
    );

    const group = screen.getByRole("radiogroup", { name: "Quality rating" });
    expect(group).toHaveAttribute("data-variant", "outline");
    expect(group).toHaveAttribute("data-color", "emerald");

    rerender(
      <Rating
        defaultValue={4}
        variant="tinted"
        color="primary"
        name="Quality rating"
      />,
    );
    expect(group).toHaveAttribute("data-variant", "tinted");
    const firstRadio = screen.getAllByRole("radio")[0];
    const filledSvg = firstRadio?.querySelector("div svg");
    expect(filledSvg).toHaveClass("fill-primary-muted", "text-primary-ink");
    expect(
      container.querySelector('[data-slot="rating-items"]'),
    ).not.toHaveClass("bg-primary-subtle");

    rerender(
      <Rating
        defaultValue={4}
        variant="solid"
        color="violet"
        name="Quality rating"
      />,
    );
    expect(group).toHaveAttribute("data-variant", "solid");
    expect(group).toHaveAttribute("data-color", "violet");
  });

  it("disables radio items when disabled or readOnly", () => {
    const { rerender } = render(
      <Rating defaultValue={2} disabled name="Locked rating" />,
    );
    for (const radio of screen.getAllByRole("radio")) {
      expect(radio).toBeDisabled();
    }

    rerender(<Rating defaultValue={4} readOnly name="Locked rating" />);
    for (const radio of screen.getAllByRole("radio")) {
      expect(radio).toBeDisabled();
    }
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <Rating
        defaultValue={4}
        variant="tinted"
        color="primary"
        max={5}
        name="Product rating"
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
