import { useState } from "react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { fixtures } from "#storybook/fixtures";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { type AccountItem, AccountMenu } from "../widgets/account-menu";

const GALLERY_ACCOUNTS: AccountItem[] = [
  {
    id: "primary",
    name: fixtures.person.name,
    email: "sam.rivera@example.com",
    role: fixtures.person.role,
  },
  {
    id: "ops",
    name: "Operations Team",
    email: "ops@example.com",
    role: "Admin",
  },
  {
    id: "readonly",
    name: "Audit Viewer",
    email: "audit@example.com",
    role: "Viewer",
  },
];

function AccountMenuGalleryCard() {
  const [currentId, setCurrentId] = useState("primary");

  return (
    <Card variant="elevated">
      <CardContent className="flex flex-col items-center gap-4 py-6">
        <div className="flex w-full items-center justify-between gap-2">
          <Typography variant="label" color="heading" weight="semibold">
            AccountMenu
          </Typography>
          <Badge variant="tint" color="info" size="xs">
            account-menu
          </Badge>
        </div>

        <div className="flex justify-center py-4">
          <AccountMenu
            accounts={GALLERY_ACCOUNTS}
            currentAccountId={currentId}
            onSelectAccount={(account) => setCurrentId(account.id)}
          />
        </div>
      </CardContent>
    </Card>
  );
}

const meta = preview.meta({
  ...title("navigation", "dropdown-menu", "Widgets"),
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Widgets"
      subtitle="Interactive menu compositions"
      title="DropdownMenu widgets gallery"
      description="Workspace and account switcher dropdown composing DropdownMenu, Avatar, Button, and Typography with active selection indicators and account actions."
      specs={["AccountMenu", "Avatar", "active check", "keyboard nav"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Matrix columns={1}>
        <AccountMenuGalleryCard />
      </Matrix>
    </Stage>
  ),
});
