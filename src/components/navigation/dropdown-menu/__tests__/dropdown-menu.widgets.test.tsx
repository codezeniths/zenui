import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";

import { type AccountItem, AccountMenu } from "../widgets/account-menu";

const ACCOUNTS: AccountItem[] = [
  {
    id: "acc-1",
    name: "Sam Rivera",
    email: "sam@example.com",
    role: "Editor",
  },
  {
    id: "acc-2",
    name: "Operations",
    email: "ops@example.com",
    role: "Admin",
  },
  {
    id: "acc-3",
    name: "Archive",
    email: "archive@example.com",
  },
];

describe("AccountMenu widget", () => {
  it("renders active account details and falls back to first account", () => {
    const { rerender } = render(
      <AccountMenu accounts={ACCOUNTS} currentAccountId="acc-2" />,
    );

    expect(document.querySelector('[data-slot="account-menu"]')).not.toBeNull();
    expect(screen.getByText("Operations")).toBeInTheDocument();
    expect(screen.getByText("ops@example.com")).toBeInTheDocument();

    rerender(<AccountMenu accounts={ACCOUNTS} currentAccountId="unknown" />);
    expect(screen.getByText("Sam Rivera")).toBeInTheDocument();
    expect(screen.getByText("sam@example.com")).toBeInTheDocument();
  });

  it("opens menu, lists accounts with roles, and triggers callbacks", async () => {
    const user = userEvent.setup();
    const onSelectAccount = vi.fn();
    const onManageAccount = vi.fn();
    const onSignOut = vi.fn();

    render(
      <AccountMenu
        accounts={ACCOUNTS}
        currentAccountId="acc-1"
        portal={false}
        onSelectAccount={onSelectAccount}
        onManageAccount={onManageAccount}
        onSignOut={onSignOut}
      />,
    );

    await user.click(screen.getByRole("button", { name: /Sam Rivera/i }));
    await waitFor(() => {
      expect(screen.getByText("Switch Workspace")).toBeInTheDocument();
      expect(
        screen.getByRole("menuitem", { name: /Operations/i }),
      ).toBeInTheDocument();
      expect(screen.getByText("Member")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("menuitem", { name: /Operations/i }));
    expect(onSelectAccount).toHaveBeenCalledWith(ACCOUNTS[1]);

    await user.click(screen.getByRole("button", { name: /Sam Rivera/i }));
    await user.click(
      screen.getByRole("menuitem", { name: /Workspace Settings/i }),
    );
    expect(onManageAccount).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: /Sam Rivera/i }));
    await user.click(screen.getByRole("menuitem", { name: /Sign Out/i }));
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });

  it("supports custom labels and controlled open state", () => {
    render(
      <AccountMenu
        accounts={ACCOUNTS}
        open
        portal={false}
        menuLabel="Choose Profile"
        manageLabel="Manage Profile"
        signOutLabel="Log Off"
      />,
    );

    expect(screen.getByText("Choose Profile")).toBeInTheDocument();
    expect(
      screen.getByRole("menuitem", { name: /Manage Profile/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("menuitem", { name: /Log Off/i }),
    ).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <AccountMenu accounts={ACCOUNTS} currentAccountId="acc-1" />,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
