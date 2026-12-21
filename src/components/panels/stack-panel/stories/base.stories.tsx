import { Bell, KeyRound, Palette, ShieldCheck, User } from "lucide-react";

import {
  StackPanel,
  StackPanelHeader,
  StackPanelPage,
  StackPanelRow,
} from "../index";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

function PreferencesStackDemo() {
  return (
    <StackPanel initialPage="root" className="w-full max-w-sm">
      <StackPanelPage id="root">
        <StackPanelHeader title="Preferences" />
        <div className="divide-line divide-y">
          <StackPanelRow
            label="Profile & Account"
            detail="sam@example.com"
            to="profile"
            trailing={
              <User
                aria-hidden="true"
                className="text-foreground-muted size-4"
              />
            }
          />
          <StackPanelRow
            label="Security & Auth"
            detail="2FA active"
            to="security"
            trailing={
              <ShieldCheck
                aria-hidden="true"
                className="text-primary-ink size-4"
              />
            }
          />
          <StackPanelRow
            label="Appearance"
            detail="System"
            to="appearance"
            trailing={
              <Palette
                aria-hidden="true"
                className="text-foreground-muted size-4"
              />
            }
          />
          <StackPanelRow
            label="Notifications"
            detail="All enabled"
            to="notifications"
            trailing={
              <Bell
                aria-hidden="true"
                className="text-foreground-muted size-4"
              />
            }
          />
        </div>
      </StackPanelPage>

      <StackPanelPage id="profile">
        <StackPanelHeader title="Profile & Account" />
        <div className="divide-line divide-y">
          <StackPanelRow label="Display Name" detail="Sam Rivera" />
          <StackPanelRow label="Primary Email" detail="sam@example.com" />
          <StackPanelRow label="Connected Accounts" detail="GitHub, Google" />
        </div>
      </StackPanelPage>

      <StackPanelPage id="security">
        <StackPanelHeader title="Security & Auth" />
        <div className="divide-line divide-y">
          <StackPanelRow
            label="Two-Factor Auth"
            detail="Passkey + TOTP"
            to="security-keys"
            trailing={
              <KeyRound
                aria-hidden="true"
                className="text-primary-ink size-4"
              />
            }
          />
          <StackPanelRow label="Change Password" detail="Updated 2w ago" />
          <StackPanelRow label="Active Sessions" detail="3 devices" />
        </div>
      </StackPanelPage>

      <StackPanelPage id="security-keys">
        <StackPanelHeader title="Two-Factor Auth" />
        <div className="divide-line divide-y">
          <StackPanelRow label="Hardware Key" detail="Registered" />
          <StackPanelRow label="Authenticator App" detail="Enabled" />
          <StackPanelRow label="Recovery Codes" detail="8 remaining" />
        </div>
      </StackPanelPage>

      <StackPanelPage id="appearance">
        <StackPanelHeader title="Appearance" />
        <div className="divide-line divide-y">
          <StackPanelRow label="Theme Mode" detail="System" />
          <StackPanelRow label="Font Scaling" detail="100% (Default)" />
          <StackPanelRow label="Reduced Motion" detail="System setting" />
        </div>
      </StackPanelPage>

      <StackPanelPage id="notifications">
        <StackPanelHeader title="Notifications" />
        <div className="divide-line divide-y">
          <StackPanelRow label="Email Summaries" detail="Weekly digest" />
          <StackPanelRow label="In-App Alerts" detail="Mentions & reviews" />
          <StackPanelRow label="Product News" detail="Unsubscribed" />
        </div>
      </StackPanelPage>
    </StackPanel>
  );
}

const meta = preview.meta({
  ...title("panels", "stack-panel", "Base"),
  component: StackPanel,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Drill-down navigation"
      title="StackPanel playground"
      description="Hierarchical drill-down panel with LIFO page stack history, contextual back navigation, and accessible keyboard rows."
      specs={["pushPage / popPage", "multi-level depth", "back chevron"]}
      surface="ambient"
      height="medium"
    >
      <div className="flex w-full flex-col items-center gap-3">
        <PreferencesStackDemo />
        <Typography variant="caption" className="text-foreground-muted">
          Select any category row to push a sub-page; click the chevron to pop
          back.
        </Typography>
      </div>
    </Stage>
  ),
});

export const DeepDrilldown = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="Nested settings stack"
      title="Preferences Drill-Down Stack Panel"
      description="Try navigating Root → Security & Auth → Two-Factor Auth to verify multi-level push/pop history state."
      specs={["3 levels deep", "StackPanelHeader", "StackPanelRow"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-section flex min-h-72 items-center justify-center rounded-2xl border p-8">
        <PreferencesStackDemo />
      </div>
    </Stage>
  ),
});
