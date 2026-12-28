import {
  Bell,
  Compass,
  CreditCard,
  Home,
  PieChart,
  PlusCircle,
  User,
} from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  TAB_EFFECT_TONES,
  type TabEffectItem,
  type TabEffectTone,
} from "../../effects/_shared/shared";
import { ExpandingTabs } from "../../effects/expanding-tabs";
import type { TabsSize } from "../../types";

const TONE_LABELS: Readonly<Record<TabEffectTone, string>> = {
  primary: "Primary",
  secondary: "Secondary",
  success: "Success",
  warning: "Warning",
  info: "Info",
  destructive: "Destructive",
  rose: "Rose",
  orange: "Orange",
  amber: "Amber",
  gold: "Gold",
  olive: "Olive",
  emerald: "Emerald",
  teal: "Teal",
  cyan: "Cyan",
  indigo: "Indigo",
  violet: "Violet",
  fuchsia: "Fuchsia",
};

const CORE_ICON_ITEMS: TabEffectItem[] = [
  { id: "home", title: "Home", icon: <Home className="size-4" /> },
  { id: "explore", title: "Explore", icon: <Compass className="size-4" /> },
  { id: "create", title: "Create", icon: <PlusCircle className="size-4" /> },
  { id: "alerts", title: "Alerts", icon: <Bell className="size-4" /> },
  { id: "profile", title: "Profile", icon: <User className="size-4" /> },
];

const TEXT_ONLY_ITEMS: TabEffectItem[] = [
  { id: "overview", title: "Overview" },
  { id: "analytics", title: "Analytics" },
  { id: "deployments", title: "Deployments" },
  { id: "billing", title: "Billing" },
];

const FINANCE_ITEMS: TabEffectItem[] = [
  {
    id: "ledger",
    title: "Ledger",
    icon: <CreditCard className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Total Balance: $12,480.55 · Weekly Spend: $428.60
        </Typography>
      </Card>
    ),
  },
  {
    id: "stats",
    title: "Stats",
    icon: <PieChart className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Monthly Spending: $2,318 across Rent, Groceries, and Transit.
        </Typography>
      </Card>
    ),
  },
  {
    id: "insights",
    title: "Insights",
    icon: <Compass className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Savings rate increased by +6.4% compared to last quarter.
        </Typography>
      </Card>
    ),
  },
  {
    id: "account",
    title: "Account",
    icon: <User className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Premium Member since 2023 · Hardware 2FA Active.
        </Typography>
      </Card>
    ),
  },
];

const PILL_STYLES = ["tint", "solid", "surface"] as const;
const SIZES: readonly TabsSize[] = ["sm", "md", "lg"];

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects", "expanding-tabs"),
  component: ExpandingTabs,
  tags: ["!autodocs"],
  args: {
    defaultValue: "stats",
    tone: "primary",
    displayMode: "both",
    pillStyle: "tint",
    size: "md",
  },
  argTypes: {
    tone: { control: "select", options: [...TAB_EFFECT_TONES] },
    displayMode: { control: "inline-radio", options: ["both", "icon", "text"] },
    pillStyle: {
      control: "inline-radio",
      options: [...PILL_STYLES],
    },
    size: { control: "inline-radio", options: [...SIZES] },
    defaultValue: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Expanding Tabs",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="ExpandingTabs"
        title="Interactive Playground"
        description="Tune tone across all 17 palette roles, display mode, pill fill style, and trigger size."
        specs={["data-effect='expanding'", "pillStyle", "17 tones", "3 modes"]}
        surface="ambient"
        align="stretch"
        height="medium"
      >
        <div className="mx-auto w-full max-w-2xl">
          <ExpandingTabs {...args} items={FINANCE_ITEMS} />
        </div>
      </Stage>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Stage
          category="Stage 1"
          subtitle="Icon-to-pill label reveal"
          title="Finance ledger — active label reveal"
          description="Inactive triggers stay compact as icons while the active pill glides across and smoothly expands to reveal its label."
          specs={["displayMode='both'", "pillStyle='tint'", "live panels"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div
            data-flow="expanding-tabs-hero"
            className="mx-auto w-full max-w-3xl"
          >
            <ExpandingTabs
              defaultValue="stats"
              tone="secondary"
              pillStyle="tint"
              items={FINANCE_ITEMS}
            />
          </div>
        </Stage>

        <Stage
          category="Stage 2"
          subtitle="Full 17-role semantic & categorical palette"
          title="All 17 tone roles"
          description="Every palette role drives the expanded pill fill, ink contrast, and focus styling across light and dark modes."
          specs={["17 colors", "TABS_TONE_TOKENS"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {TAB_EFFECT_TONES.map((tone) => (
              <Card key={tone} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <ExpandingTabs
                    defaultValue="explore"
                    tone={tone}
                    pillStyle="solid"
                    items={CORE_ICON_ITEMS}
                  />
                  <Badge variant="tint" color={tone} size="xs">
                    {TONE_LABELS[tone]}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </Stage>

        <Stage
          category="Stage 3"
          subtitle="Display mode matrix"
          title="Both, icon-only, and text-only modes"
          description="Keep classic icon-to-label expansion, lock triggers to compact icons with aria-labels, or show every label inline."
          specs={["both", "icon", "text"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="primary" size="xs">
                  displayMode=&quot;both&quot;
                </Badge>
                <ExpandingTabs
                  defaultValue="explore"
                  tone="primary"
                  displayMode="both"
                  items={CORE_ICON_ITEMS}
                />
              </CardContent>
            </Card>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="teal" size="xs">
                  displayMode=&quot;icon&quot;
                </Badge>
                <ExpandingTabs
                  defaultValue="create"
                  tone="teal"
                  displayMode="icon"
                  items={CORE_ICON_ITEMS}
                />
              </CardContent>
            </Card>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="violet" size="xs">
                  displayMode=&quot;text&quot;
                </Badge>
                <ExpandingTabs
                  defaultValue="analytics"
                  tone="violet"
                  displayMode="text"
                  items={TEXT_ONLY_ITEMS}
                />
              </CardContent>
            </Card>
          </Matrix>
        </Stage>

        <Stage
          category="Stage 4"
          subtitle="Pill surface treatments"
          title="Tint, solid, and surface pills"
          description="Choose between a subtle semantic tint, a high-contrast solid fill, or a raised card surface pill."
          specs={["tint", "solid", "surface"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {PILL_STYLES.map((style) => (
              <Card key={style} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <Badge variant="tint" color="info" size="xs">
                    pillStyle=&quot;{style}&quot;
                  </Badge>
                  <ExpandingTabs
                    defaultValue="create"
                    tone="info"
                    pillStyle={style}
                    items={CORE_ICON_ITEMS}
                  />
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </Stage>

        <Stage
          category="Stage 5"
          subtitle="Size scale"
          title="Small, medium, and large rails"
          description="Consistent pill geometry and trigger heights across all three Tabs sizes."
          specs={["sm", "md", "lg"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
            {SIZES.map((size) => (
              <Card key={size} variant="section">
                <CardContent className="flex flex-col items-center gap-3 py-5">
                  <Badge variant="tint" color="emerald" size="xs">
                    size=&quot;{size}&quot;
                  </Badge>
                  <ExpandingTabs
                    defaultValue="home"
                    tone="emerald"
                    pillStyle="solid"
                    size={size}
                    items={CORE_ICON_ITEMS}
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </Stage>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const hero = canvasElement.querySelector(
      '[data-flow="expanding-tabs-hero"]',
    );
    await expect(hero).not.toBeNull();
    const scoped = within(hero as HTMLElement);
    const ledgerTab = scoped.getByRole("tab", { name: "Ledger" });
    await userEvent.click(ledgerTab);
    await waitFor(async () => {
      await expect(ledgerTab).toHaveAttribute("data-state", "active");
      await expect(
        scoped.getByText(/Total Balance: \$12,480\.55/),
      ).toBeVisible();
    });
    ledgerTab.focus();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(async () => {
      await expect(scoped.getByRole("tab", { name: "Stats" })).toHaveAttribute(
        "data-state",
        "active",
      );
    });
  },
});
