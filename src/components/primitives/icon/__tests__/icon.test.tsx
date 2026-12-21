import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { createRef } from "react";
import { Star } from "lucide-react";

import { axe } from "vitest-axe";

import { Icon, iconVariants } from "../index";

describe("Icon base component", () => {
  it("renders decorative icon wrapper with aria-hidden when no title is provided", () => {
    const { container } = render(
      <Icon size="lg" color="primary" frame="circle">
        <Star />
      </Icon>,
    );

    const iconEl = container.querySelector("[data-slot='icon']");
    expect(iconEl).toHaveAttribute("aria-hidden", "true");
    expect(iconEl).toHaveAttribute("role", "presentation");
    expect(iconEl).toHaveClass(
      "text-primary-ink",
      "rounded-full",
      "bg-section",
    );
  });

  it("renders accessible img role when title is provided and forwards ref", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Icon ref={ref} title="Favorite" frame="square">
        <Star />
      </Icon>,
    );

    const iconEl = screen.getByRole("img", { name: "Favorite" });
    expect(ref.current).toBe(iconEl);
    expect(iconEl).not.toHaveAttribute("aria-hidden");
    expect(iconEl).toHaveClass("rounded-xl", "border-line");
  });

  it("exposes size, color, and frame variants cleanly without shrinking framed glyphs", () => {
    const xsTinted = iconVariants({ size: "xs", frame: "tinted" });
    expect(xsTinted).toContain("size-6");
    expect(xsTinted).toContain("[&>svg]:size-3.5");
    expect(iconVariants({ size: "lg", frame: "circle" })).toContain("size-12");
    expect(iconVariants({ size: "lg", frame: "circle" })).not.toContain("p-2");
    expect(iconVariants({ color: "destructive" })).toContain(
      "text-destructive-ink",
    );
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <Icon title="Verified badge">
        <Star />
      </Icon>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
