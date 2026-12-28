import {
  Bell,
  Compass,
  Home,
  MapPin,
  PlusCircle,
  Train,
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
import type { TabsSize } from "../../types";
import { TrackTabs } from "../../effects/track-tabs";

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

const TRANSIT_ITEMS: TabEffectItem[] = [
  {
    id: "central",
    title: "Central",
    icon: <Home className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Central Station Platform 2 · Line M2 Running on Time.
        </Typography>
      </Card>
    ),
  },
  {
    id: "harbour",
    title: "Harbour",
    icon: <MapPin className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Next Arrival in 3 min · Express Service to Harbour Front.
        </Typography>
      </Card>
    ),
  },
  {
    id: "passes",
    title: "Passes",
    icon: <Train className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Monthly Eco Pass Active · 42 Clean-Transit Trips Logged.
        </Typography>
      </Card>
    ),
  },
  {
    id: "rider",
    title: "Rider",
    icon: <User className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Saved 18kg CO₂ this month compared to private commute.
        </Typography>
      </Card>
    ),
  },
];

const NODE_STYLES = ["capsule", "ring"] as const;
const SIZES: readonly TabsSize[] = ["sm", "md", "lg"];

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects", "track-tabs"),
  component: TrackTabs,
  tags: ["!autodocs"],
  args: {
    defaultValue: "harbour",
    tone: "indigo",
    displayMode: "both",
    nodeStyle: "capsule",
    orientation: "horizontal",
    size: "md",
  },
  argTypes: {
    tone: { control: "select", options: [...TAB_EFFECT_TONES] },
    displayMode: { control: "inline-radio", options: ["both", "icon", "text"] },
    nodeStyle: { control: "inline-radio", options: [...NODE_STYLES] },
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
  name: "Track Tabs",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="TrackTabs"
        title="Interactive Playground"
        description="Switch between capsule and ring station nodes, horizontal or vertical transit rails, 17 tones, and three sizes."
        specs={[
          "data-effect='track'",
          "capsule / ring",
          "horizontal / vertical",
        ]}
        surface="ambient"
        align="stretch"
        height="medium"
      >
        <div className="mx-auto w-full max-w-2xl">
          <TrackTabs {...args} items={TRANSIT_ITEMS} />
        </div>
      </Stage>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Stage
          category="Stage 1"
          subtitle="Continuous transit rail & station nodes"
          title="Text + icon metro transit rail"
          description="Connects triggers along a live route rail with progressive stop fill and a gliding capsule or station-ring indicator."
          specs={["nodeStyle='capsule'", "displayMode='both'", "live panels"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div data-flow="track-tabs-hero" className="mx-auto w-full max-w-3xl">
            <TrackTabs
              defaultValue="harbour"
              tone="secondary"
              nodeStyle="capsule"
              items={TRANSIT_ITEMS}
            />
          </div>
        </Stage>

        <Stage
          category="Stage 2"
          subtitle="Full 17-role semantic & categorical palette"
          title="All 17 tone roles"
          description="Every tone styles the progressive route fill, passed station borders, active icon ink, and gliding node halo."
          specs={["17 colors", "TABS_TONE_TOKENS"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {TAB_EFFECT_TONES.map((tone) => (
              <Card key={tone} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <TrackTabs
                    defaultValue="explore"
                    tone={tone}
                    nodeStyle="ring"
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
          description="Station stops align precisely beneath trigger centers across every display mode."
          specs={["both", "icon", "text"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="indigo" size="xs">
                  displayMode=&quot;both&quot;
                </Badge>
                <TrackTabs
                  defaultValue="explore"
                  tone="indigo"
                  displayMode="both"
                  items={CORE_ICON_ITEMS}
                />
              </CardContent>
            </Card>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="emerald" size="xs">
                  displayMode=&quot;icon&quot;
                </Badge>
                <TrackTabs
                  defaultValue="create"
                  tone="emerald"
                  nodeStyle="ring"
                  displayMode="icon"
                  items={CORE_ICON_ITEMS}
                />
              </CardContent>
            </Card>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="amber" size="xs">
                  displayMode=&quot;text&quot;
                </Badge>
                <TrackTabs
                  defaultValue="analytics"
                  tone="amber"
                  nodeStyle="capsule"
                  displayMode="text"
                  items={TEXT_ONLY_ITEMS}
                />
              </CardContent>
            </Card>
          </Matrix>
        </Stage>

        <Stage
          category="Stage 4"
          subtitle="Station node styles & vertical rail"
          title="Capsule vs ring & vertical orientation"
          description="Toggle between elongated capsule and circular station-ring markers, or orient the transit rail vertically alongside content panels."
          specs={["capsule", "ring", "vertical"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
            <Matrix columns={2}>
              {NODE_STYLES.map((style) => (
                <Card key={style} variant="default" className="h-full">
                  <CardContent className="flex flex-col items-center gap-4 py-6">
                    <Badge variant="tint" color="indigo" size="xs">
                      nodeStyle=&quot;{style}&quot;
                    </Badge>
                    <TrackTabs
                      defaultValue="create"
                      tone="indigo"
                      nodeStyle={style}
                      displayMode="icon"
                      items={CORE_ICON_ITEMS}
                    />
                  </CardContent>
                </Card>
              ))}
            </Matrix>

            <Card variant="default">
              <CardContent className="flex flex-col gap-4 py-6">
                <Badge variant="tint" color="emerald" size="xs">
                  orientation=&quot;vertical&quot; · nodeStyle=&quot;ring&quot;
                </Badge>
                <TrackTabs
                  defaultValue="harbour"
                  orientation="vertical"
                  nodeStyle="ring"
                  tone="emerald"
                  items={TRANSIT_ITEMS}
                />
              </CardContent>
            </Card>
          </div>
        </Stage>

        <Stage
          category="Stage 5"
          subtitle="Size scale"
          title="Small, medium, and large rails"
          description="Station track alignment updates dynamically across all three Tabs sizes."
          specs={["sm", "md", "lg"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
            {SIZES.map((size) => (
              <Card key={size} variant="section">
                <CardContent className="flex flex-col items-center gap-3 py-5">
                  <Badge variant="tint" color="violet" size="xs">
                    size=&quot;{size}&quot;
                  </Badge>
                  <TrackTabs
                    defaultValue="explore"
                    tone="violet"
                    nodeStyle="capsule"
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
    const hero = canvasElement.querySelector('[data-flow="track-tabs-hero"]');
    await expect(hero).not.toBeNull();
    const scoped = within(hero as HTMLElement);
    const passesTab = scoped.getByRole("tab", { name: "Passes" });
    await userEvent.click(passesTab);
    await waitFor(async () => {
      await expect(passesTab).toHaveAttribute("data-state", "active");
      await expect(scoped.getByText(/Monthly Eco Pass Active/)).toBeVisible();
    });
  },
});
