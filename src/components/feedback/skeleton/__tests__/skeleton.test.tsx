import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import {
  Skeleton,
  SkeletonBadge,
  SkeletonButton,
  SkeletonCard,
  SkeletonRoot,
  SkeletonText,
} from "../index";

describe("Skeleton", () => {
  it("renders shape, variant, and card placeholders", () => {
    const { container } = render(
      <div>
        <Skeleton variant="tinted" tint="primary" width={120} height={16} />
        <Skeleton variant="outline" tint="info" width={120} height={16} />
        <SkeletonText lines={3} />
        <SkeletonBadge size="sm" variant="tinted" tint="success" />
        <SkeletonButton size="sm" variant="tinted" tint="primary" />
        <SkeletonCard variant="section" shimmer />
      </div>,
    );

    expect(container.querySelector('[data-slot="skeleton"]')).toHaveAttribute(
      "data-variant",
      "tinted",
    );
    expect(
      container.querySelector('[data-slot="skeleton-card"]'),
    ).toHaveAttribute("data-variant", "section");
    expect(
      container.querySelector('[data-slot="skeleton-shimmer"]'),
    ).toBeTruthy();
  });

  it("renders one container-wide shimmer in SkeletonRoot and suppresses nested duplicates", () => {
    const { container } = render(
      <SkeletonRoot shimmer shimmerTint="emerald" animation="shimmer">
        <SkeletonCard shimmer shimmerTint="primary" />
      </SkeletonRoot>,
    );

    expect(
      container.querySelectorAll('[data-slot="skeleton-shimmer"]'),
    ).toHaveLength(1);
    expect(
      container
        .querySelector('[data-slot="skeleton-shimmer"]')
        ?.getAttribute("data-tint"),
    ).toBe("emerald");
  });

  it("auto-sizes when wrapping children with loading toggle", () => {
    const { container, rerender } = render(
      <Skeleton loading shape="rounded" variant="tinted" tint="primary">
        <button type="button">Save Changes</button>
      </Skeleton>,
    );

    expect(container.querySelector('[data-slot="skeleton"]')).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Save Changes" })).toBeNull();

    rerender(
      <Skeleton loading={false} shape="rounded" variant="tinted" tint="primary">
        <button type="button">Save Changes</button>
      </Skeleton>,
    );
    expect(screen.getByRole("button", { name: "Save Changes" })).toBeVisible();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<SkeletonCard shimmer />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
