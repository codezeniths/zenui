import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { createRef } from "react";

import { ProgressBar } from "../index";

describe("ProgressBar (base)", () => {
  it("renders a linear progress bar with accessible values and ref forwarding", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <ProgressBar
        ref={ref}
        value={65}
        showValue
        aria-label="Build progress"
      />,
    );

    const bar = screen.getByRole("progressbar");
    expect(bar.getAttribute("aria-valuenow")).toBe("65");
    expect(bar).toHaveAttribute("data-appearance", "solid");
    expect(ref.current).toHaveAttribute("data-slot", "progress-bar-wrapper");
    expect(screen.getByText("65%")).toBeTruthy();
  });

  it("supports custom renderValue slot without importing effects", () => {
    render(
      <ProgressBar
        value={42}
        showValue
        aria-label="Custom readout"
        renderValue={(v) => <output>{v} items</output>}
      />,
    );

    expect(screen.getByText("42 items")).toBeTruthy();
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

    const grad = container.querySelector(
      '[data-slot="progress-block-gradient"]',
    );
    expect(grad).toBeTruthy();
    expect(grad?.getAttribute("x1")).toBe("0%");
    expect(grad?.getAttribute("x2")).toBe("100%");
    expect(container.querySelectorAll("clipPath rect")).toHaveLength(10);
    expect(container.querySelector("mask")).toBeTruthy();

    const track = container.querySelector(
      '[data-slot="progress-blocks-track"]',
    );
    expect(track?.className).not.toContain("justify-between");
    const firstBlock = track?.firstElementChild as HTMLElement | null;
    expect(firstBlock?.style.width).toBe("4px");
    expect(firstBlock).toHaveClass("shrink-0");
    expect(
      container.querySelector('[data-slot="progress-blocks-fill"]'),
    ).toBeTruthy();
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

  it("has no accessibility violations", async () => {
    const { container } = render(
      <ProgressBar
        value={60}
        showValue
        appearance="gradient"
        aria-label="Build progress"
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
