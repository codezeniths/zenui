import {
  Bell,
  Compass,
  Home,
  Layers,
  PlusCircle,
  Search,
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
import type { TabsSize, TabsVariant } from "../../types";
import { SwipeTabs } from "../../effects/swipe-tabs";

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
];

const TEXT_ONLY_ITEMS: TabEffectItem[] = [
  { id: "overview", title: "Overview" },
  { id: "analytics", title: "Analytics" },
  { id: "deployments", title: "Deployments" },
  { id: "billing", title: "Billing" },
];

const PANEL_ITEMS: TabEffectItem[] = [
  {
    id: "overview",
    title: "Overview",
    icon: <Home className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Summary of active documents, milestones, and recent updates.
        </Typography>
      </Card>
    ),
  },
  {
    id: "search",
    title: "Search",
    icon: <Search className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Query across projects, saved views, and shared workspace templates.
        </Typography>
      </Card>
    ),
  },
  {
    id: "library",
    title: "Library",
    icon: <Layers className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Curated collections and offline assets synced across devices.
        </Typography>
      </Card>
    ),
  },
  {
    id: "profile",
    title: "Profile",
    icon: <User className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Workspace preferences, security keys, and notification routing.
        </Typography>
      </Card>
    ),
  },
];

const VARIANTS: readonly TabsVariant[] = ["pills", "line", "vertical"];
const SIZES: readonly TabsSize[] = ["sm", "md", "lg"];

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects", "swipe-tabs"),
  component: SwipeTabs,
  tags: ["!autodocs"],
  args: {
    defaultValue: "overview",
    tone: "primary",
    displayMode: "both",
    variant: "pills",
    orientation: "horizontal",
    size: "md",
  },
  argTypes: {
    tone: { control: "select", options: [...TAB_EFFECT_TONES] },
    displayMode: { control: "inline-radio", options: ["both", "icon", "text"] },
    variant: { control: "inline-radio", options: [...VARIANTS] },
    orientation: {
      control: "inline-radio",
      options: ["horizontal", "vertical"],
    },
    size: { control: "inline-radio", options: [...SIZES] },
    defaultValue: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Swipe Tabs",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="SwipeTabs"
        title="Interactive Playground"
        description="Switch tone across 17 roles, toggle display mode, base variant, horizontal or vertical orientation, and size."
        specs={[
          "data-effect='swipe'",
          "horizontal / vertical",
          "17 tones",
          "3 sizes",
        ]}
        surface="ambient"
        align="stretch"
        height="medium"
      >
        <div className="mx-auto w-full max-w-2xl">
          <SwipeTabs {...args} items={PANEL_ITEMS} />
        </div>
      </Stage>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Stage
          category="Stage 1"
          subtitle="Shared-layout spring indicator"
          title="Text + icon workspace tabs"
          description="A crisp elevated card pill glides smoothly between triggers using shared-layout spring motion and subtle tone-matched shadow glow."
          specs={[
            "displayMode='both'",
            "orientation='horizontal'",
            "live panels",
          ]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div data-flow="swipe-tabs-hero" className="mx-auto w-full max-w-3xl">
            <SwipeTabs
              defaultValue="overview"
              tone="primary"
              items={PANEL_ITEMS}
            />
          </div>
        </Stage>

        <Stage
          category="Stage 2"
          subtitle="Full 17-role semantic & categorical palette"
          title="All 17 tone roles"
          description="Each palette role tints the active icon and subtle drop-shadow glow beneath the gliding card pill."
          specs={["17 colors", "TABS_TONE_TOKENS"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {TAB_EFFECT_TONES.map((tone) => (
              <Card key={tone} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <SwipeTabs
                    defaultValue="explore"
                    tone={tone}
                    displayMode="icon"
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
          description="Switch effortlessly between full labels, compact icon bars, and minimal text rails."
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
                <SwipeTabs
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
                <SwipeTabs
                  defaultValue="create"
                  tone="teal"
                  displayMode="icon"
                  items={CORE_ICON_ITEMS}
                />
              </CardContent>
            </Card>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="indigo" size="xs">
                  displayMode=&quot;text&quot;
                </Badge>
                <SwipeTabs
                  defaultValue="analytics"
                  tone="indigo"
                  displayMode="text"
                  items={TEXT_ONLY_ITEMS}
                />
              </CardContent>
            </Card>
          </Matrix>
        </Stage>

        <Stage
          category="Stage 4"
          subtitle="Horizontal vs vertical orientation"
          title="Sidebar rail & top bar orientations"
          description="Full vertical arrow-key navigation pairs the gliding card indicator with side-by-side content panels."
          specs={["orientation='horizontal'", "orientation='vertical'"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
            <Card variant="default">
              <CardContent className="flex flex-col gap-4 py-6">
                <Badge variant="tint" color="primary" size="xs">
                  orientation=&quot;vertical&quot;
                </Badge>
                <SwipeTabs
                  defaultValue="overview"
                  orientation="vertical"
                  tone="primary"
                  items={PANEL_ITEMS}
                />
              </CardContent>
            </Card>
          </div>
        </Stage>

        <Stage
          category="Stage 5"
          subtitle="Size scale"
          title="Small, medium, and large rails"
          description="Gliding indicator tracks trigger geometry precisely across all three Tabs sizes."
          specs={["sm", "md", "lg"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
            {SIZES.map((size) => (
              <Card key={size} variant="section">
                <CardContent className="flex flex-col items-center gap-3 py-5">
                  <Badge variant="tint" color="cyan" size="xs">
                    size=&quot;{size}&quot;
                  </Badge>
                  <SwipeTabs
                    defaultValue="explore"
                    tone="cyan"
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
    const hero = canvasElement.querySelector('[data-flow="swipe-tabs-hero"]');
    await expect(hero).not.toBeNull();
    const scoped = within(hero as HTMLElement);
    const searchTab = scoped.getByRole("tab", { name: "Search" });
    await userEvent.click(searchTab);
    await waitFor(async () => {
      await expect(searchTab).toHaveAttribute("data-state", "active");
      await expect(scoped.getByText(/Query across projects/)).toBeVisible();
    });
    searchTab.focus();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(async () => {
      await expect(
        scoped.getByRole("tab", { name: "Library" }),
      ).toHaveAttribute("data-state", "active");
    });
  },
});
