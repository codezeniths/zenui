import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import { UploadInput } from "../index";

describe("UploadInput", () => {
  it("renders dropzone and card-list variants", () => {
    const { rerender } = render(
      <UploadInput variant="dropzone" prompt="Drop files here" />,
    );
    expect(screen.getByText("Drop files here")).toBeInTheDocument();

    rerender(
      <UploadInput
        variant="card-list"
        files={[{ id: "1", name: "report.pdf", size: "1.2 MB", progress: 40 }]}
        onFileRemove={() => {}}
      />,
    );
    expect(screen.getByText("report.pdf")).toBeInTheDocument();
  });

  it("propagates disabled state and renders account icon fallback on avatar", () => {
    const { rerender } = render(<UploadInput variant="avatar" disabled />);
    const avatar = screen.getByRole("button", { name: "Upload avatar photo" });
    expect(avatar).toHaveAttribute("aria-disabled", "true");
    expect(avatar).toHaveAttribute("tabindex", "-1");
    expect(avatar).toHaveAttribute("data-disabled", "true");

    rerender(<UploadInput variant="dropzone" prompt="Paused" disabled />);
    const dropzone = screen.getByRole("button", { name: /Paused/ });
    expect(dropzone).toHaveAttribute("aria-disabled", "true");
    expect(dropzone).toHaveAttribute("tabindex", "-1");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <UploadInput variant="dropzone" prompt="Upload asset" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
