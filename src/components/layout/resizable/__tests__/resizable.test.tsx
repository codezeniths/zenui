import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "../index";

describe("Resizable base component", () => {
  it("renders panel group, panels, and handle grip", () => {
    render(
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel>Left</ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize panels" />
        <ResizablePanel>Right</ResizablePanel>
      </ResizablePanelGroup>,
    );

    expect(screen.getByText("Left")).toBeInTheDocument();
    expect(screen.getByText("Right")).toBeInTheDocument();
    expect(
      document.querySelector("[data-slot='resizable-grip']"),
    ).toBeInTheDocument();
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <ResizablePanelGroup>
        <ResizablePanel>One</ResizablePanel>
        <ResizableHandle aria-label="Divider" />
        <ResizablePanel>Two</ResizablePanel>
      </ResizablePanelGroup>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
