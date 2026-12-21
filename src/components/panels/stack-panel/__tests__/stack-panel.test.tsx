import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import {
  StackPanel,
  StackPanelHeader,
  StackPanelPage,
  StackPanelRow,
} from "../index";

describe("StackPanel", () => {
  it("renders active page and rows", () => {
    render(
      <StackPanel initialPage="root">
        <StackPanelPage id="root">
          <StackPanelHeader title="Settings" />
          <StackPanelRow label="Notifications" to="notifications" />
        </StackPanelPage>
        <StackPanelPage id="notifications">
          <StackPanelHeader title="Notifications" />
        </StackPanelPage>
      </StackPanel>,
    );

    expect(screen.getByText("Settings")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Notifications" }),
    ).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <StackPanel initialPage="root">
        <StackPanelPage id="root">
          <StackPanelHeader title="Menu" />
          <StackPanelRow label="Account" />
        </StackPanelPage>
      </StackPanel>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
