import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import { MultiStepLoader, ProgressBar } from "../index";

const SAMPLE_STEPS = [
  { id: "init", label: "Initialize workspace" },
  { id: "build", label: "Compile assets" },
  { id: "deploy", label: "Publish release" },
];

describe("ProgressLoader", () => {
  it("renders a linear progress bar with accessible values", () => {
    render(<ProgressBar value={65} showValue aria-label="Build progress" />);

    const bar = screen.getByRole("progressbar");
    expect(bar.getAttribute("aria-valuenow")).toBe("65");
    expect(bar).toHaveAttribute("data-appearance", "solid");
    expect(screen.getByText("65%")).toBeTruthy();
  });

  it("renders contrast-safe SVG shimmer on active bars and hides it at 100%", () => {
    const { container, rerender } = render(
      <ProgressBar
        value={50}
        tint="primary"
        appearance="solid"
        aria-label="Active"
      />,
    );

    const shimmer = container.querySelector('[data-slot="progress-shimmer"]');
    expect(shimmer).toBeTruthy();
    const stops = shimmer?.querySelectorAll("stop") ?? [];
    expect(stops.length).toBeGreaterThanOrEqual(3);
    expect(stops[2]?.getAttribute("stop-color")).toBe(
      "var(--primary-foreground)",
    );

    rerender(
      <ProgressBar
        value={100}
        tint="primary"
        appearance="solid"
        aria-label="Done"
      />,
    );
    expect(
      container.querySelector('[data-slot="progress-shimmer"]'),
    ).toBeNull();
  });

  it("supports tinted and gradient appearances with unique gradient ids", () => {
    const { container } = render(
      <>
        <ProgressBar
          value={45}
          tint="info"
          appearance="tinted"
          aria-label="Tinted"
        />
        <ProgressBar
          value={65}
          tint="primary"
          appearance="gradient"
          aria-label="Grad A"
        />
        <ProgressBar
          value={85}
          tint="violet"
          appearance="gradient"
          aria-label="Grad B"
        />
      </>,
    );

    expect(screen.getByRole("progressbar", { name: "Tinted" })).toHaveAttribute(
      "data-appearance",
      "tinted",
    );
    const ids = Array.from(container.querySelectorAll("linearGradient"), (el) =>
      el.getAttribute("id"),
    );
    // 2 fill gradients + 3 shimmer gradients = 5 unique ids
    expect(ids).toHaveLength(5);
    expect(new Set(ids).size).toBe(5);
  });

  it("renders quantum blocks variant", () => {
    const { container } = render(
      <ProgressBar variant="blocks" value={50} totalBlocks={10} />,
    );

    const blocks = container.querySelector('[data-slot="progress-blocks"]');
    expect(blocks).toBeTruthy();
    expect(blocks).toHaveAttribute("data-block-spacing", "default");
  });

  it("renders continuous gradient slices and spacing presets for blocks variant", () => {
    const { container, rerender } = render(
      <ProgressBar
        variant="blocks"
        appearance="gradient"
        blockSpacing="tight"
        tint="primary"
        value={50}
        totalBlocks={10}
      />,
    );

    const root = container.querySelector('[data-slot="progress-blocks"]');
    expect(root).toHaveAttribute("data-appearance", "gradient");
    expect(root).toHaveAttribute("data-block-spacing", "tight");
    expect(
      container.querySelector('[data-slot="progress-blocks-track"]'),
    ).toHaveClass("gap-1");

    const grads = Array.from(
      container.querySelectorAll(
        '[data-slot="progress-block-gradient"] linearGradient',
      ),
    );
    expect(grads).toHaveLength(5);
    expect(grads[0]?.getAttribute("x1")).toBe("0");
    expect(grads[0]?.getAttribute("x2")).toBe("10");
    expect(grads[4]?.getAttribute("x1")).toBe("-4");
    expect(grads[4]?.getAttribute("x2")).toBe("6");
    const ids = grads.map((el) => el.getAttribute("id"));
    expect(new Set(ids).size).toBe(5);

    const track = container.querySelector(
      '[data-slot="progress-blocks-track"]',
    );
    expect(track?.className).not.toContain("justify-between");
    const firstBlock = track?.firstElementChild as HTMLElement | null;
    expect(firstBlock?.style.width).toBe("4px");
    expect(firstBlock).toHaveClass("shrink-0");
    expect(
      container.querySelector('[data-slot="progress-shimmer"]'),
    ).toBeTruthy();

    rerender(
      <ProgressBar
        variant="blocks"
        appearance="gradient"
        blockSpacing="loose"
        tint="info"
        value={100}
        totalBlocks={10}
      />,
    );
    expect(
      container.querySelector('[data-slot="progress-blocks-track"]'),
    ).toHaveClass("gap-2");
    expect(
      container.querySelector('[data-slot="progress-shimmer"]'),
    ).toBeNull();
  });

  it("renders MultiStepLoader list and focus modes", () => {
    const { rerender } = render(
      <MultiStepLoader steps={SAMPLE_STEPS} currentStepIndex={1} mode="list" />,
    );
    expect(screen.getByText("Compile assets...")).toBeTruthy();
    expect(screen.getByText("Initialize workspace")).toBeTruthy();

    rerender(
      <MultiStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={1}
        mode="focus"
      />,
    );
    expect(screen.getByText("1 completed step")).toBeTruthy();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <MultiStepLoader
        steps={SAMPLE_STEPS}
        currentStepIndex={1}
        mode="list"
        appearance="gradient"
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
