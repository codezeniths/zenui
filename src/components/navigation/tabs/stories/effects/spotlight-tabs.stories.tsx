import {
  Bell,
  Bookmark,
  Compass,
  Film,
  Home,
  PlusCircle,
  Search,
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
import { SpotlightTabs } from "../../effects/spotlight-tabs";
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

const CINEMA_ITEMS: TabEffectItem[] = [
  {
    id: "premieres",
    title: "Premieres",
    icon: <Home className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Northern Lines — Drama · Mystery (2026 · 1h 48m).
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
          Browse genres: Thriller, Sci-Fi, Documentary, and Neo-Noir.
        </Typography>
      </Card>
    ),
  },
  {
    id: "watchlist",
    title: "Watchlist",
    icon: <Bookmark className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          4 Saved Screenings · The Long Winter, Still Water, Route 9.
        </Typography>
      </Card>
    ),
  },
  {
    id: "screenings",
    title: "Screenings",
    icon: <Film className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Tonight at 21:30 — IMAX Laser Auditorium B.
        </Typography>
      </Card>
    ),
  },
];

const SIZES: readonly TabsSize[] = ["sm", "md", "lg"];

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects", "spotlight-tabs"),
  component: SpotlightTabs,
  tags: ["!autodocs"],
  args: {
    defaultValue: "watchlist",
    tone: "amber",
    displayMode: "both",
    showBeam: true,
    size: "md",
  },
  argTypes: {
    tone: { control: "select", options: [...TAB_EFFECT_TONES] },
    displayMode: { control: "inline-radio", options: ["both", "icon", "text"] },
    showBeam: { control: "boolean" },
    size: { control: "inline-radio", options: [...SIZES] },
    defaultValue: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Spotlight Tabs",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="SpotlightTabs"
        title="Interactive Playground"
        description="Toggle the conical overhead limelight beam, choose across 17 palette roles, and switch display modes or sizes."
        specs={["data-effect='spotlight'", "showBeam", "17 tones"]}
        surface="ambient"
        align="stretch"
        height="medium"
      >
        <div className="mx-auto w-full max-w-2xl">
          <SpotlightTabs {...args} items={CINEMA_ITEMS} />
        </div>
      </Stage>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Stage
          category="Stage 1"
          subtitle="Overhead limelight stage rail"
          title="Text + icon with cinema panel"
          description="Flush top-edge LED emitter glides smoothly across the rail, casting a downward trapezoidal limelight cone that illuminates the active tab while dimming unlit items."
          specs={["showBeam={true}", "displayMode='both'", "live panels"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div data-flow="spotlight-hero" className="mx-auto w-full max-w-3xl">
            <SpotlightTabs
              defaultValue="watchlist"
              tone="amber"
              items={CINEMA_ITEMS}
            />
          </div>
        </Stage>

        <Stage
          category="Stage 2"
          subtitle="Full 17-role semantic & categorical palette"
          title="All 17 tone roles"
          description="Each tone drives the overhead LED emitter bar, trapezoidal SVG light cone, and active icon glow."
          specs={["17 colors", "TABS_TONE_TOKENS"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {TAB_EFFECT_TONES.map((tone) => (
              <Card key={tone} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <SpotlightTabs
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
          description="Overhead emitter tracks exact trigger centers for icon docks, text rails, and combined labels."
          specs={["both", "icon", "text"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="amber" size="xs">
                  displayMode=&quot;both&quot;
                </Badge>
                <SpotlightTabs
                  defaultValue="explore"
                  tone="amber"
                  displayMode="both"
                  items={CORE_ICON_ITEMS}
                />
              </CardContent>
            </Card>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="primary" size="xs">
                  displayMode=&quot;icon&quot;
                </Badge>
                <SpotlightTabs
                  defaultValue="home"
                  tone="primary"
                  displayMode="icon"
                  items={CORE_ICON_ITEMS}
                />
              </CardContent>
            </Card>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="emerald" size="xs">
                  displayMode=&quot;text&quot;
                </Badge>
                <SpotlightTabs
                  defaultValue="deployments"
                  tone="emerald"
                  displayMode="text"
                  items={TEXT_ONLY_ITEMS}
                />
              </CardContent>
            </Card>
          </Matrix>
        </Stage>

        <Stage
          category="Stage 4"
          subtitle="Beam vs focused LED slit"
          title="showBeam on and off"
          description="Render the full downward limelight cone or collapse to a minimal glowing top-edge LED slit."
          specs={["showBeam={true}", "showBeam={false}"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={2}>
            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="amber" size="xs">
                  showBeam=true
                </Badge>
                <SpotlightTabs
                  defaultValue="explore"
                  tone="amber"
                  showBeam
                  displayMode="icon"
                  items={CORE_ICON_ITEMS}
                />
              </CardContent>
            </Card>
            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="rose" size="xs">
                  showBeam=false
                </Badge>
                <SpotlightTabs
                  defaultValue="explore"
                  tone="rose"
                  showBeam={false}
                  displayMode="icon"
                  items={CORE_ICON_ITEMS}
                />
              </CardContent>
            </Card>
          </Matrix>
        </Stage>

        <Stage
          category="Stage 5"
          subtitle="Size scale"
          title="Small, medium, and large rails"
          description="LED bar width, cone height, and trigger padding scale proportionally across all three sizes."
          specs={["sm", "md", "lg"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
            {SIZES.map((size) => (
              <Card key={size} variant="section">
                <CardContent className="flex flex-col items-center gap-3 py-5">
                  <Badge variant="tint" color="gold" size="xs">
                    size=&quot;{size}&quot;
                  </Badge>
                  <SpotlightTabs
                    defaultValue="explore"
                    tone="gold"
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
    const hero = canvasElement.querySelector('[data-flow="spotlight-hero"]');
    await expect(hero).not.toBeNull();
    const scoped = within(hero as HTMLElement);
    const screeningsTab = scoped.getByRole("tab", { name: "Screenings" });
    await userEvent.click(screeningsTab);
    await waitFor(async () => {
      await expect(screeningsTab).toHaveAttribute("data-state", "active");
      await expect(scoped.getByText(/IMAX Laser Auditorium B/)).toBeVisible();
    });
  },
});
