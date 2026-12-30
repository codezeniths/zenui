import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { fixtures } from "#storybook/fixtures";
import preview from "#.storybook/preview";
import { Stage } from "#storybook/kit";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { type AccountItem, AccountMenu } from "../../widgets/account-menu";

const SAMPLE_ACCOUNTS: AccountItem[] = [
  {
    id: "personal",
    name: fixtures.person.name,
    email: "sam.rivera@example.com",
    role: fixtures.person.role,
  },
  {
    id: "editorial",
    name: "Editorial Group",
    email: "editorial@example.com",
    role: "Admin",
  },
  {
    id: "archive",
    name: "Archive Review",
    email: "archive@example.com",
    role: "Viewer",
  },
];

interface PlaygroundArgs {
  currentAccountId?: string | undefined;
  menuLabel: string;
  manageLabel: string;
  signOutLabel: string;
  portal: boolean;
}

function PlaygroundPreview(args: PlaygroundArgs) {
  const resolvedAccountId = args.currentAccountId ?? "personal";
  const [selectedId, setSelectedId] = useState(resolvedAccountId);
  const [eventLog, setEventLog] = useState("Idle");
  const activeId = SAMPLE_ACCOUNTS.some((a) => a.id === selectedId)
    ? selectedId
    : resolvedAccountId;

  return (
    <div className="flex flex-col items-center gap-4 py-6">
      <AccountMenu
        accounts={SAMPLE_ACCOUNTS}
        currentAccountId={activeId}
        menuLabel={args.menuLabel}
        manageLabel={args.manageLabel}
        signOutLabel={args.signOutLabel}
        portal={args.portal}
        onSelectAccount={(account) => {
          setSelectedId(account.id);
          setEventLog(`Switched to ${account.name}`);
        }}
        onManageAccount={() => setEventLog("Opened settings")}
        onSignOut={() => setEventLog("Signed out")}
      />
      <Badge variant="tint" color="info" size="xs">
        Event: {eventLog}
      </Badge>
    </div>
  );
}

function AccountSwitcherShowcase() {
  const [currentId, setCurrentId] = useState("personal");
  const [status, setStatus] = useState("Ready");
  const current =
    SAMPLE_ACCOUNTS.find((a) => a.id === currentId) ?? SAMPLE_ACCOUNTS[0];

  return (
    <div
      data-flow="switcher"
      className="border-line bg-section flex w-full flex-col items-center justify-center gap-4 rounded-xl border p-6"
    >
      <AccountMenu
        accounts={SAMPLE_ACCOUNTS}
        currentAccountId={currentId}
        portal={false}
        onSelectAccount={(account) => {
          setCurrentId(account.id);
          setStatus(`Active: ${account.name}`);
        }}
        onManageAccount={() => setStatus("Opened Workspace Settings")}
        onSignOut={() => setStatus("Signed Out")}
      />
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Typography variant="caption" color="muted">
          Current workspace:
        </Typography>
        <Badge variant="tint" color="primary" size="xs">
          {current?.name}
        </Badge>
        <Badge variant="tint" color="success" size="xs">
          {status}
        </Badge>
      </div>
    </div>
  );
}

function CustomLabelsShowcase() {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-line bg-section flex w-full flex-wrap items-center justify-center gap-6 rounded-xl border p-6">
      <AccountMenu
        accounts={[SAMPLE_ACCOUNTS[0]!]}
        currentAccountId="personal"
        menuLabel="Active Profile"
        manageLabel="Account Details"
        signOutLabel="End Session"
      />
      <div className="flex items-center gap-3">
        <AccountMenu
          accounts={SAMPLE_ACCOUNTS}
          currentAccountId="editorial"
          open={open}
          onOpenChange={setOpen}
          portal={false}
        />
        <Button variant="outline" size="sm" onClick={() => setOpen((v) => !v)}>
          <Typography as="span">
            {open ? "Close Controlled Menu" : "Open Controlled Menu"}
          </Typography>
        </Button>
      </div>
    </div>
  );
}

const meta = preview.type<{ args: PlaygroundArgs }>().meta({
  ...title("navigation", "dropdown-menu", "Widgets", "account-menu"),
  component: AccountMenu,
  tags: ["!autodocs"],
  args: {
    currentAccountId: "personal",
    menuLabel: "Switch Workspace",
    manageLabel: "Workspace Settings",
    signOutLabel: "Sign Out",
    portal: false,
  } satisfies PlaygroundArgs,
  argTypes: {
    currentAccountId: {
      control: "select",
      options: SAMPLE_ACCOUNTS.map((a) => a.id),
    },
    menuLabel: { control: "text" },
    manageLabel: { control: "text" },
    signOutLabel: { control: "text" },
    portal: { control: "boolean" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Account Menu",
  args: {
    accounts: SAMPLE_ACCOUNTS,
  },
  parameters: { controls: { exclude: ["accounts"] } },
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Widgets"
        subtitle="Interactive preview"
        title="AccountMenu playground"
        description="Account and workspace switcher built on DropdownMenu, Avatar, and Button with checkmark selection, settings, and destructive sign-out actions."
        specs={["data-slot=account-menu", "Avatar fallback", "onSelect"]}
        surface="ambient"
        height="medium"
      >
        <PlaygroundPreview {...args} />
      </Stage>

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <Stage
          category="Showcase"
          subtitle="Switch accounts & trigger actions"
          title="Workspace switcher flow"
          description="Open the menu to switch the active workspace, inspect role labels, open settings, or trigger the destructive sign-out action."
          specs={["open/closed", "active checkmark", "action callbacks"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <AccountSwitcherShowcase />
        </Stage>

        <Stage
          category="Showcase"
          subtitle="Custom labels & controlled state"
          title="Single profile and controlled menu toggle"
          description="Supports single-account usage, custom menu/action labels, and controlled open state synced with external controls."
          specs={["menuLabel", "manageLabel", "open/onOpenChange"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <CustomLabelsShowcase />
        </Stage>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const flowRoot = canvasElement.querySelector('[data-flow="switcher"]');
    if (!(flowRoot instanceof HTMLElement)) {
      throw new Error("Expected switcher showcase root");
    }
    const canvas = within(flowRoot);

    const trigger = canvas.getByRole("button", {
      name: new RegExp(fixtures.person.name, "i"),
    });
    await userEvent.click(trigger);
    await waitFor(async () => {
      await expect(
        canvas.getByRole("menuitem", { name: /Editorial Group/i }),
      ).toBeInTheDocument();
    });

    await userEvent.click(
      canvas.getByRole("menuitem", { name: /Editorial Group/i }),
    );
    await waitFor(async () => {
      await expect(
        canvas.getByText("Active: Editorial Group"),
      ).toBeInTheDocument();
    });

    const updatedTrigger = await waitFor(() =>
      canvas.getByRole("button", {
        name: /Editorial Group/i,
      }),
    );
    await userEvent.click(updatedTrigger);
    await waitFor(async () => {
      await expect(
        canvas.getByRole("menuitem", { name: /Workspace Settings/i }),
      ).toBeInTheDocument();
    });

    await userEvent.click(
      canvas.getByRole("menuitem", { name: /Workspace Settings/i }),
    );
    await waitFor(async () => {
      await expect(
        canvas.getByText("Opened Workspace Settings"),
      ).toBeInTheDocument();
    });
  },
});
