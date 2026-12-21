import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { axe } from "vitest-axe";

import { AspectRatio, getAspectRatioPreset } from "../index";

describe("AspectRatio base component", () => {
  it("renders aspect ratio frame and resolves presets cleanly", () => {
    render(
      <AspectRatio preset="square">
        <div>Media</div>
      </AspectRatio>,
    );

    expect(
      screen.getByText("Media").closest("[data-slot='aspect-ratio']"),
    ).toBeInTheDocument();
    expect(getAspectRatioPreset("ultrawide")).toBeCloseTo(21 / 9);
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <AspectRatio preset="video">
        <div>Video preview</div>
      </AspectRatio>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
