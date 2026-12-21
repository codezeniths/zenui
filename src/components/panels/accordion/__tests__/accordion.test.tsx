import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";
import { createRef } from "react";
import userEvent from "@testing-library/user-event";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  accordionVariants,
} from "../index";

describe("Accordion base component", () => {
  it("renders single collapsible disclosure items and toggles panel state", async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single" collapsible variant="bordered">
        <AccordionItem value="item-1">
          <AccordionTrigger icon={<span data-testid="acc-icon">*</span>}>
            Billing details
          </AccordionTrigger>
          <AccordionContent>
            Monthly invoices are generated on the 1st.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Security</AccordionTrigger>
          <AccordionContent>
            Two-factor authentication is enabled.
          </AccordionContent>
        </AccordionItem>
      </Accordion>,
    );

    const trigger = screen.getByRole("button", { name: /Billing details/i });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveAttribute("data-slot", "accordion-trigger");
    expect(screen.getByTestId("acc-icon")).toBeInTheDocument();

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText("Monthly invoices are generated on the 1st."),
    ).toBeVisible();
  });

  it("supports multiple expansion and ref forwarding", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLDivElement>();
    render(
      <Accordion ref={ref} type="multiple" variant="separated">
        <AccordionItem value="a">
          <AccordionTrigger>First</AccordionTrigger>
          <AccordionContent>Panel A</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Second</AccordionTrigger>
          <AccordionContent>Panel B</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );

    expect(ref.current).toHaveAttribute("data-slot", "accordion");
    expect(ref.current).toHaveAttribute("data-variant", "separated");

    await user.click(screen.getByRole("button", { name: "First" }));
    await user.click(screen.getByRole("button", { name: "Second" }));
    expect(screen.getByText("Panel A")).toBeVisible();
    expect(screen.getByText("Panel B")).toBeVisible();
  });

  it("exposes layout variants cleanly", () => {
    expect(accordionVariants({ variant: "bordered" })).toContain("rounded-xl");
    expect(accordionVariants({ variant: "separated" })).toContain("space-y-3");
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <Accordion type="single" defaultValue="item-1">
        <AccordionItem value="item-1">
          <AccordionTrigger>Overview</AccordionTrigger>
          <AccordionContent>Details for screen readers.</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
