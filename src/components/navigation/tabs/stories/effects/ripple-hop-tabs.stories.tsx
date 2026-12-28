import {
  Bell,
  Compass,
  Flame,
  Home,
  PlusCircle,
  Trophy,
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
import { RippleHopTabs } from "../../effects/ripple-hop-tabs";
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

const ARENA_ITEMS: TabEffectItem[] = [
  {
    id: "learn",
    title: "Lesson",
    icon: <Home className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Unit 3: Ordering Food · 3 of 8 Lessons Complete.
        </Typography>
      </Card>
    ),
  },
  {
    id: "league",
    title: "League",
    icon: <Trophy className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Emerald League #3 · 1,240 XP · Top 5 Advance.
        </Typography>
      </Card>
    ),
  },
  {
    id: "streak",
    title: "Streak",
    icon: <Flame className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          12-Day Streak · Next Milestone Reward at 14 Days.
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
          8,460 Total XP · 412 Vocabulary Words Mastered.
        </Typography>
      </Card>
    ),
  },
];

const HOP_HEIGHTS = [8, 12, 16] as const;
const SIZES: readonly TabsSize[] = ["sm", "md", "lg"];

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects", "ripple-hop-tabs"),
  component: RippleHopTabs,
  tags: ["!autodocs"],
  args: {
    defaultValue: "league",
    tone: "emerald",
    displayMode: "both",
    hopHeight: 12,
    size: "md",
  },
  argTypes: {
    tone: { control: "select", options: [...TAB_EFFECT_TONES] },
    displayMode: { control: "inline-radio", options: ["both", "icon", "text"] },
    hopHeight: { control: { type: "range", min: 4, max: 24, step: 2 } },
    size: { control: "inline-radio", options: [...SIZES] },
    defaultValue: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Ripple Hop Tabs",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="RippleHopTabs"
        title="Interactive Playground"
        description="Tune parabolic hop height, palette tone, display mode, and rail size."
        specs={["data-effect='ripple-hop'", "hopHeight", "17 tones"]}
        surface="ambient"
        align="stretch"
        height="medium"
      >
        <div className="mx-auto w-full max-w-2xl">
          <RippleHopTabs {...args} items={ARENA_ITEMS} />
        </div>
      </Stage>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Stage
          category="Stage 1"
          subtitle="Parabolic hop & concentric ripples"
          title="Text + icon language arena"
          description="Selection hops upward along a buoyant parabolic arc and radiates outward with dual concentric landing ripples."
          specs={["hopHeight=12", "displayMode='both'", "live panels"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div data-flow="ripple-hop-hero" className="mx-auto w-full max-w-3xl">
            <RippleHopTabs
              defaultValue="league"
              tone="emerald"
              hopHeight={12}
              items={ARENA_ITEMS}
            />
          </div>
        </Stage>

        <Stage
          category="Stage 2"
          subtitle="Full 17-role semantic & categorical palette"
          title="All 17 tone roles"
          description="Each tone colors the tinted indicator pill, concentric landing ripple rings, and active label."
          specs={["17 colors", "TABS_TONE_TOKENS"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {TAB_EFFECT_TONES.map((tone) => (
              <Card key={tone} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <RippleHopTabs
                    defaultValue="alerts"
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
          description="Hop arc and concentric ripples stay centered across icon docks, text bars, and combined triggers."
          specs={["both", "icon", "text"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="emerald" size="xs">
                  displayMode=&quot;both&quot;
                </Badge>
                <RippleHopTabs
                  defaultValue="explore"
                  tone="emerald"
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
                <RippleHopTabs
                  defaultValue="create"
                  tone="teal"
                  hopHeight={15}
                  displayMode="icon"
                  items={CORE_ICON_ITEMS}
                />
              </CardContent>
            </Card>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="primary" size="xs">
                  displayMode=&quot;text&quot;
                </Badge>
                <RippleHopTabs
                  defaultValue="overview"
                  tone="primary"
                  hopHeight={8}
                  displayMode="text"
                  items={TEXT_ONLY_ITEMS}
                />
              </CardContent>
            </Card>
          </Matrix>
        </Stage>

        <Stage
          category="Stage 4"
          subtitle="Parabolic hop height"
          title="hopHeight 8, 12, and 16"
          description="Tune the peak vertical arc from a crisp subtle bounce to a playful leap."
          specs={["hopHeight=8", "hopHeight=12", "hopHeight=16"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {HOP_HEIGHTS.map((hop) => (
              <Card key={hop} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <Badge variant="tint" color="teal" size="xs">
                    hopHeight={hop}
                  </Badge>
                  <RippleHopTabs
                    defaultValue="create"
                    tone="teal"
                    hopHeight={hop}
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
          description="Ripple ring bounds track trigger padding cleanly across all three sizes."
          specs={["sm", "md", "lg"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
            {SIZES.map((size) => (
              <Card key={size} variant="section">
                <CardContent className="flex flex-col items-center gap-3 py-5">
                  <Badge variant="tint" color="success" size="xs">
                    size=&quot;{size}&quot;
                  </Badge>
                  <RippleHopTabs
                    defaultValue="explore"
                    tone="success"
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
    const hero = canvasElement.querySelector('[data-flow="ripple-hop-hero"]');
    await expect(hero).not.toBeNull();
    const scoped = within(hero as HTMLElement);
    const streakTab = scoped.getByRole("tab", { name: "Streak" });
    await userEvent.click(streakTab);
    await waitFor(async () => {
      await expect(streakTab).toHaveAttribute("data-state", "active");
      await expect(scoped.getByText(/12-Day Streak/)).toBeVisible();
    });
  },
});
