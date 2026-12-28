import {
  Bell,
  Calendar,
  Compass,
  Flame,
  Home,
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
import { StickerTabs } from "../../effects/sticker-tabs";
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

const DAYBOOK_ITEMS: TabEffectItem[] = [
  {
    id: "daybook",
    title: "Daybook",
    icon: <Home className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Saturday, 21 November · Rain, then the bookshop.
        </Typography>
      </Card>
    ),
  },
  {
    id: "calendar",
    title: "Calendar",
    icon: <Calendar className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          3 Journal Entries this week · 128 Memories Archived.
        </Typography>
      </Card>
    ),
  },
  {
    id: "stories",
    title: "Stories",
    icon: <Flame className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Slower Sunday · Pastries Before Work · By the Sea.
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
          Daily Writing Streak: 19 Days · Cloud Encrypted Sync.
        </Typography>
      </Card>
    ),
  },
];

const PEEL_ANGLES = [-3, -6, -10] as const;
const SIZES: readonly TabsSize[] = ["sm", "md", "lg"];

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects", "sticker-tabs"),
  component: StickerTabs,
  tags: ["!autodocs"],
  args: {
    defaultValue: "calendar",
    tone: "amber",
    displayMode: "both",
    peelAngle: -6,
    size: "md",
  },
  argTypes: {
    tone: { control: "select", options: [...TAB_EFFECT_TONES] },
    displayMode: { control: "inline-radio", options: ["both", "icon", "text"] },
    peelAngle: { control: { type: "range", min: -16, max: 16, step: 1 } },
    size: { control: "inline-radio", options: [...SIZES] },
    defaultValue: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Sticker Tabs",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="StickerTabs"
        title="Interactive Playground"
        description="Tune sticker lift tilt angle, palette tone, display mode, and rail size."
        specs={["data-effect='sticker'", "peelAngle", "17 tones"]}
        surface="ambient"
        align="stretch"
        height="medium"
      >
        <div className="mx-auto w-full max-w-2xl">
          <StickerTabs {...args} items={DAYBOOK_ITEMS} />
        </div>
      </Stage>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Stage
          category="Stage 1"
          subtitle="Peel & press tactile tile"
          title="Text + icon journal daybook"
          description="Adhesive sticker indicator with a folded dog-ear corner lifts off the rail, tilts, and presses flat onto the active tab."
          specs={["peelAngle=-6", "displayMode='both'", "live panels"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div data-flow="sticker-hero" className="mx-auto w-full max-w-3xl">
            <StickerTabs
              defaultValue="calendar"
              tone="amber"
              items={DAYBOOK_ITEMS}
            />
          </div>
        </Stage>

        <Stage
          category="Stage 2"
          subtitle="Full 17-role semantic & categorical palette"
          title="All 17 tone roles"
          description="Every palette role renders a crisp solid adhesive sticker tile with paired ink foreground."
          specs={["17 colors", "TABS_TONE_TOKENS"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {TAB_EFFECT_TONES.map((tone) => (
              <Card key={tone} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <StickerTabs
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
          description="Dog-ear corner accent sits neatly on square icon tiles, wide text stamps, and combined triggers."
          specs={["both", "icon", "text"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="orange" size="xs">
                  displayMode=&quot;both&quot;
                </Badge>
                <StickerTabs
                  defaultValue="explore"
                  tone="orange"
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
                <StickerTabs
                  defaultValue="create"
                  tone="rose"
                  peelAngle={-9}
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
                <StickerTabs
                  defaultValue="deployments"
                  tone="emerald"
                  peelAngle={-4}
                  displayMode="text"
                  items={TEXT_ONLY_ITEMS}
                />
              </CardContent>
            </Card>
          </Matrix>
        </Stage>

        <Stage
          category="Stage 4"
          subtitle="Peel lift angle"
          title="peelAngle -3°, -6°, and -10°"
          description="Adjust the initial tilt angle as the sticker lifts off before pressing flat."
          specs={["peelAngle=-3", "peelAngle=-6", "peelAngle=-10"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {PEEL_ANGLES.map((angle) => (
              <Card key={angle} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <Badge variant="tint" color="amber" size="xs">
                    peelAngle={angle}
                  </Badge>
                  <StickerTabs
                    defaultValue="create"
                    tone="amber"
                    peelAngle={angle}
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
          description="Tactile corner peel proportions stay crisp across every trigger size."
          specs={["sm", "md", "lg"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
            {SIZES.map((size) => (
              <Card key={size} variant="section">
                <CardContent className="flex flex-col items-center gap-3 py-5">
                  <Badge variant="tint" color="orange" size="xs">
                    size=&quot;{size}&quot;
                  </Badge>
                  <StickerTabs
                    defaultValue="explore"
                    tone="orange"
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
    const hero = canvasElement.querySelector('[data-flow="sticker-hero"]');
    await expect(hero).not.toBeNull();
    const scoped = within(hero as HTMLElement);
    const storiesTab = scoped.getByRole("tab", { name: "Stories" });
    await userEvent.click(storiesTab);
    await waitFor(async () => {
      await expect(storiesTab).toHaveAttribute("data-state", "active");
      await expect(scoped.getByText(/Pastries Before Work/)).toBeVisible();
    });
  },
});
