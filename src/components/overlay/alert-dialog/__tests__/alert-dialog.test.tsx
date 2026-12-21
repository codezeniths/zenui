import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../index";

describe("AlertDialog", () => {
  it("renders alertdialog role with action and cancel buttons", () => {
    render(
      <AlertDialog open>
        <AlertDialogContent portal={false}>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete workspace?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>,
    );

    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Delete" })).toBeInTheDocument();
  });

  it("propagates variant context to action and cancel buttons", () => {
    const { rerender } = render(
      <AlertDialog open>
        <AlertDialogContent portal={false} variant="default">
          <AlertDialogHeader>
            <AlertDialogTitle>Publish?</AlertDialogTitle>
            <AlertDialogDescription>Share updates now.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Publish</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>,
    );

    expect(screen.getByRole("button", { name: "Publish" })).toHaveClass(
      "bg-primary",
    );
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveClass(
      "bg-secondary",
    );

    rerender(
      <AlertDialog open>
        <AlertDialogContent portal={false} variant="warning">
          <AlertDialogHeader>
            <AlertDialogTitle>Reset?</AlertDialogTitle>
            <AlertDialogDescription>Clear filters.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep</AlertDialogCancel>
            <AlertDialogAction>Reset</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>,
    );

    expect(screen.getByRole("button", { name: "Reset" })).toHaveClass(
      "bg-warning",
    );
    expect(screen.getByRole("button", { name: "Keep" })).toHaveClass(
      "bg-warning-subtle",
    );
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <AlertDialog open>
        <AlertDialogContent portal={false}>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm reset</AlertDialogTitle>
            <AlertDialogDescription>
              All unsaved changes will be discarded.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Reset</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
