import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../index";

describe("Dialog", () => {
  it("renders open dialog inline when portal is false", () => {
    render(
      <Dialog open>
        <DialogContent portal={false} size="lg">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Update your account settings.</DialogDescription>
          </DialogHeader>
          <DialogFooter showCloseButton />
        </DialogContent>
      </Dialog>,
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Edit profile")).toBeInTheDocument();
  });

  it("supports tinted variant without applying icon close positioning to custom DialogClose children", async () => {
    const { DialogClose } = await import("../index");
    const { Button } = await import("#components/primitives/button");

    render(
      <Dialog open>
        <DialogContent portal={false} variant="tinted">
          <DialogHeader>
            <DialogTitle>Tinted modal</DialogTitle>
            <DialogDescription>Clean footer close button.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>,
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("data-variant", "tinted");
    expect(screen.getByRole("button", { name: "Cancel" })).not.toHaveClass(
      "absolute",
    );
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <Dialog open>
        <DialogContent portal={false}>
          <DialogHeader>
            <DialogTitle>Preferences</DialogTitle>
            <DialogDescription>Adjust display options.</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
