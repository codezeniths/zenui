import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { render } from "@testing-library/react";

import { buildToastOptions, Toaster, toastVariants } from "../index";

describe("Toast", () => {
  it("builds variant and color classes without legacy aliases", () => {
    const cls = toastVariants({ variant: "glass", color: "success" });
    expect(cls).toContain("zen-toast-variant-glass");
    expect(cls).toContain("zen-toast-color-success");
    expect(cls).not.toContain("nightglass");
  });

  it("builds toast options with semantic CSS custom properties", () => {
    const opts = buildToastOptions("left-accent", "destructive", {
      duration: 2500,
    });
    expect(opts.className).toContain("zen-toast-variant-left-accent");
    expect(opts.className).toContain("zen-toast-color-destructive");
    expect(opts.duration).toBe(2500);
    expect(
      (opts.style as Record<string, string>)["--toast-progress-color"],
    ).toBe("var(--destructive)");
  });

  it("renders Toaster container with position and closeButtonPosition", async () => {
    const { container } = render(
      <Toaster
        variant="tint"
        position="bottom-left"
        closeButtonPosition="top-left"
      />,
    );
    expect(container.querySelector('[data-slot="toaster"]')).toBeTruthy();
    expect(await axe(container)).toHaveNoViolations();
  });
});
