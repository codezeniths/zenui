import { Bell, Compass, Home, PlusCircle, User } from "lucide-react";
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
import { GlueyTabs } from "../../effects/gluey-tabs";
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
];

const TEXT_ONLY_ITEMS: TabEffectItem[] = [
  { id: "overview", title: "Overview" },
  { id: "analytics", title: "Analytics" },
  { id: "deployments", title: "Deployments" },
  { id: "billing", title: "Billing" },
];

const WORKSPACE_ITEMS: TabEffectItem[] = [
  {
    id: "workspace",
    title: "Workspace",
    icon: <Home className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Jump between distant tabs to see the viscous hourglass glue neck
          stretch across the track.
        </Typography>
      </Card>
    ),
  },
  {
    id: "templates",
    title: "Templates",
    icon: <Compass className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Elastic spring physics swap lead and trailing edges cleanly in both
          directions.
        </Typography>
      </Card>
    ),
  },
  {
    id: "compose",
    title: "Compose",
    icon: <PlusCircle className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Vector SVG Bézier pinching renders razor-sharp curves without blur
          artifacts.
        </Typography>
      </Card>
    ),
  },
  {
    id: "settings",
    title: "Settings",
    icon: <User className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Supports all 17 semantic and categorical tones plus three display
          modes.
        </Typography>
      </Card>
    ),
  },
];

const VISCOSITIES = ["light", "medium", "heavy"] as const;
const SIZES: readonly TabsSize[] = ["sm", "md", "lg"];

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects", "gluey-tabs"),
  component: GlueyTabs,
  tags: ["!autodocs"],
  args: {
    defaultValue: "compose",
    tone: "fuchsia",
    displayMode: "both",
    viscosity: "medium",
    size: "md",
  },
  argTypes: {
    tone: { control: "select", options: [...TAB_EFFECT_TONES] },
    displayMode: { control: "inline-radio", options: ["both", "icon", "text"] },
    viscosity: { control: "inline-radio", options: [...VISCOSITIES] },
    size: { control: "inline-radio", options: [...SIZES] },
    defaultValue: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Gluey Tabs",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="GlueyTabs"
        title="Interactive Playground"
        description="Tune viscous stretch resistance, palette tone, display mode, and rail size."
        specs={["data-effect='gluey'", "viscosity", "17 tones"]}
        surface="ambient"
        align="stretch"
        height="medium"
      >
        <div className="mx-auto w-full max-w-2xl">
          <GlueyTabs {...args} items={WORKSPACE_ITEMS} />
        </div>
      </Stage>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Stage
          category="Stage 1"
          subtitle="Viscous hourglass bridge transition"
          title="Text + icon viscous bridge"
          description="Asymmetric fast-lead / sticky-trail edge springs stretch a crisp vector hourglass glue bridge from the previous tab to the new target."
          specs={["viscosity='medium'", "displayMode='both'", "live panels"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div data-flow="gluey-tabs-hero" className="mx-auto w-full max-w-3xl">
            <GlueyTabs
              defaultValue="compose"
              tone="primary"
              viscosity="medium"
              items={WORKSPACE_ITEMS}
            />
          </div>
        </Stage>

        <Stage
          category="Stage 2"
          subtitle="Full 17-role semantic & categorical palette"
          title="All 17 tone roles"
          description="Every palette role drives the SVG bridge fill, drop-shadow aura, and active foreground contrast."
          specs={["17 colors", "TABS_TONE_TOKENS"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {TAB_EFFECT_TONES.map((tone) => (
              <Card key={tone} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <GlueyTabs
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
          description="Full vector bridge calculation adapts automatically to compact icon docks and wide text rails."
          specs={["both", "icon", "text"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="fuchsia" size="xs">
                  displayMode=&quot;both&quot;
                </Badge>
                <GlueyTabs
                  defaultValue="explore"
                  tone="fuchsia"
                  displayMode="both"
                  items={CORE_ICON_ITEMS}
                />
              </CardContent>
            </Card>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="rose" size="xs">
                  displayMode=&quot;icon&quot;
                </Badge>
                <GlueyTabs
                  defaultValue="home"
                  tone="rose"
                  viscosity="heavy"
                  displayMode="icon"
                  items={CORE_ICON_ITEMS}
                />
              </CardContent>
            </Card>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="teal" size="xs">
                  displayMode=&quot;text&quot;
                </Badge>
                <GlueyTabs
                  defaultValue="overview"
                  tone="teal"
                  viscosity="light"
                  displayMode="text"
                  items={TEXT_ONLY_ITEMS}
                />
              </CardContent>
            </Card>
          </Matrix>
        </Stage>

        <Stage
          category="Stage 4"
          subtitle="Viscosity presets"
          title="Light, medium, and heavy syrup resistance"
          description="Adjust leading/trailing spring stiffness and maximum hourglass neck pinch."
          specs={["light", "medium", "heavy"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {VISCOSITIES.map((viscosity) => (
              <Card key={viscosity} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <Badge variant="tint" color="violet" size="xs">
                    viscosity=&quot;{viscosity}&quot;
                  </Badge>
                  <GlueyTabs
                    defaultValue="create"
                    tone="violet"
                    viscosity={viscosity}
                    displayMode="icon"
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
          description="Bridge capsule height tracks container padding seamlessly across all sizes."
          specs={["sm", "md", "lg"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
            {SIZES.map((size) => (
              <Card key={size} variant="section">
                <CardContent className="flex flex-col items-center gap-3 py-5">
                  <Badge variant="tint" color="indigo" size="xs">
                    size=&quot;{size}&quot;
                  </Badge>
                  <GlueyTabs
                    defaultValue="explore"
                    tone="indigo"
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
    const hero = canvasElement.querySelector('[data-flow="gluey-tabs-hero"]');
    await expect(hero).not.toBeNull();
    const scoped = within(hero as HTMLElement);
    const templatesTab = scoped.getByRole("tab", { name: "Templates" });
    await userEvent.click(templatesTab);
    await waitFor(async () => {
      await expect(templatesTab).toHaveAttribute("data-state", "active");
      await expect(
        scoped.getByText(/Elastic spring physics swap/),
      ).toBeVisible();
    });
  },
});
