import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import { Container } from "../index";

describe("Container", () => {
  it("renders polymorphic container with semantic variants", () => {
    render(
      <Container as="section" variant="card" paddingY="compact" radius="lg">
        Content inside container
      </Container>,
    );

    const el = screen.getByText("Content inside container");
    expect(el.tagName).toBe("SECTION");
    expect(el).toHaveAttribute("data-variant", "card");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <Container as="main" variant="background">
        Primary content
      </Container>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
