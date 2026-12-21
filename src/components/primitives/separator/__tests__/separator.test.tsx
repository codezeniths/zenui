import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";

import { Separator, separatorVariants } from "../index";

describe("Separator base component", () => {
  it("renders decorative and semantic separators cleanly", () => {
    const { rerender } = render(<Separator decorative={false} />);
    expect(screen.getByRole("separator")).toHaveAttribute(
      "data-slot",
      "separator",
    );

    rerender(<Separator label="OR" />);
    expect(screen.getByText("OR")).toHaveAttribute(
      "data-slot",
      "separator-label",
    );
  });

  it("exposes variant styles cleanly including fading gradient", () => {
    expect(
      separatorVariants({ orientation: "vertical", variant: "dashed" }),
    ).toContain("border-l");
    expect(
      separatorVariants({ orientation: "horizontal", variant: "gradient" }),
    ).toContain("text-control");

    const { container } = render(
      <Separator variant="gradient" label="Section" />,
    );
    const grads = container.querySelectorAll("linearGradient");
    expect(grads).toHaveLength(2);
    expect(grads[0]?.id).not.toBe(grads[1]?.id);
    expect(container.querySelector("[data-slot='separator']")).toHaveAttribute(
      "data-variant",
      "gradient",
    );
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(<Separator decorative={false} />);
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
