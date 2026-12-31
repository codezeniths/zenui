import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { type AccountItem, AccountMenu } from "../../widgets/account-menu";

const SAMPLE_ACCOUNTS: AccountItem[] = [
  {
    id: "prod-platform",
    name: "Prod Platform",
    email: "ops@platform-cloud.example",
    role: "Owner",
  },
  {
    id: "staging-eu",
    name: "Staging EU",
    email: "staging@platform-cloud.example",
    role: "Admin",
  },
  {
    id: "audit-readonly",
    name: "Audit Review",
    email: "audit@platform-cloud.example",
    role: "Viewer",
  },
];

type LabelPresetKey = "default" | "team" | "enterprise";

const ACCOUNT_OPTIONS = SAMPLE_ACCOUNTS.map((account) => ({
  value: account.id,
  label: account.name,
}));

const LABEL_OPTIONS = [
  { value: "default", label: "Workspace" },
  { value: "team", label: "Team" },
  { value: "enterprise", label: "Enterprise" },
] as const satisfies ReadonlyArray<{ value: LabelPresetKey; label: string }>;

const LABEL_PRESETS: Record<
  LabelPresetKey,
  { menuLabel: string; manageLabel: string; signOutLabel: string }
> = {
  default: {
    menuLabel: "Switch Workspace",
    manageLabel: "Workspace Settings",
    signOutLabel: "Sign Out",
  },
  team: {
    menuLabel: "Active Organization",
    manageLabel: "Manage Members",
    signOutLabel: "Leave Session",
  },
  enterprise: {
    menuLabel: "Cloud Account",
    manageLabel: "SSO & Billing",
    signOutLabel: "Revoke Token",
  },
};

function AccountMenuWorkbench() {
  const [currentId, setCurrentId] = useState("prod-platform");
  const [labelPreset, setLabelPreset] = useState<LabelPresetKey>("default");
  const [open, setOpen] = useState(false);
  const [portal, setPortal] = useState(true);
  const [eventLog, setEventLog] = useState("Idle");

  const copy = LABEL_PRESETS[labelPreset];

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="min-h-96 items-start pt-16 sm:pt-20"
      controls={
        <>
          <BackgroundEffectSelect
            label="Active account"
            value={currentId}
            options={ACCOUNT_OPTIONS}
            onValueChange={setCurrentId}
            triggerClassName="w-40"
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<LabelPresetKey>
            label="Labels"
            value={labelPreset}
            options={LABEL_OPTIONS}
            onValueChange={(next) => {
              setLabelPreset(next);
              setOpen(true);
            }}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Overlay">
            <BackgroundEffectToggle pressed={open} onPressedChange={setOpen}>
              Menu open
            </BackgroundEffectToggle>
            <BackgroundEffectToggle
              pressed={portal}
              onPressedChange={setPortal}
            >
              Portal
            </BackgroundEffectToggle>
          </BackgroundEffectField>
        </>
      }
    >
      <div className="flex flex-col items-center gap-5">
        <AccountMenu
          accounts={SAMPLE_ACCOUNTS}
          currentAccountId={currentId}
          open={open}
          onOpenChange={setOpen}
          portal={portal}
          menuLabel={copy.menuLabel}
          manageLabel={copy.manageLabel}
          signOutLabel={copy.signOutLabel}
          onSelectAccount={(account) => {
            setCurrentId(account.id);
            setEventLog(`Switched to ${account.name}`);
          }}
          onManageAccount={() => setEventLog(`Opened ${copy.manageLabel}`)}
          onSignOut={() => setEventLog(`Triggered ${copy.signOutLabel}`)}
        />
        <div className="flex items-center gap-2">
          <Typography as="span" variant="caption" color="muted">
            Last event:
          </Typography>
          <Badge variant="tint" color="info" size="xs">
            {eventLog}
          </Badge>
        </div>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("navigation", "dropdown-menu", "Widgets", "account-menu"),
  component: AccountMenu,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Account Menu",
  render: () => <AccountMenuWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Menu open" }));
    await waitFor(async () => {
      await expect(
        within(document.body).getByRole("menuitem", { name: /Staging EU/i }),
      ).toBeInTheDocument();
    });
    await userEvent.click(
      within(document.body).getByRole("menuitem", { name: /Staging EU/i }),
    );
    await waitFor(async () => {
      await expect(
        canvas.getByText("Switched to Staging EU"),
      ).toBeInTheDocument();
    });
  },
});
