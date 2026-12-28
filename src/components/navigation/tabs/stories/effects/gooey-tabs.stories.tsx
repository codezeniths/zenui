import {
  Bell,
  Compass,
  Heart,
  Home,
  PlusCircle,
  ShoppingBag,
  Sparkles,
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
import { GooeyTabs } from "../../effects/gooey-tabs";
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

const GELATO_ITEMS: TabEffectItem[] = [
  {
    id: "menu",
    title: "Menu",
    icon: <Home className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Artisan Gelato · 14 Small-Batch Flavors Crafted Daily.
        </Typography>
      </Card>
    ),
  },
  {
    id: "flavors",
    title: "Flavors",
    icon: <Sparkles className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Blueberry Swirl, Strawberry Cloud, and Pistachio Dream.
        </Typography>
      </Card>
    ),
  },
  {
    id: "favs",
    title: "Favorites",
    icon: <Heart className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          3 Flavors Saved · Blueberry Swirl ($5.00), Chocolate Velvet.
        </Typography>
      </Card>
    ),
  },
  {
    id: "bag",
    title: "Bag",
    icon: <ShoppingBag className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Subtotal $9.25 · Pickup in 15 min at Maple Street.
        </Typography>
      </Card>
    ),
  },
];

const BLUR_LEVELS = [5, 7, 10] as const;
const SIZES: readonly TabsSize[] = ["sm", "md", "lg"];

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects", "gooey-tabs"),
  component: GooeyTabs,
  tags: ["!autodocs"],
  args: {
    defaultValue: "favs",
    tone: "violet",
    displayMode: "both",
    blurAmount: 7,
    size: "md",
  },
  argTypes: {
    tone: { control: "select", options: [...TAB_EFFECT_TONES] },
    displayMode: { control: "inline-radio", options: ["both", "icon", "text"] },
    blurAmount: { control: { type: "range", min: 3, max: 14, step: 1 } },
    size: { control: "inline-radio", options: [...SIZES] },
    defaultValue: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Gooey Tabs",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="GooeyTabs"
        title="Interactive Playground"
        description="Tune metaball blur radius, palette tone, display mode, and rail size."
        specs={["data-effect='gooey'", "blurAmount", "17 tones"]}
        surface="ambient"
        align="stretch"
        height="medium"
      >
        <div className="mx-auto w-full max-w-2xl">
          <GooeyTabs {...args} items={GELATO_ITEMS} />
        </div>
      </Stage>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Stage
          category="Stage 1"
          subtitle="Liquid metaball split & snap"
          title="Text + icon metaball split"
          description="Scoped SVG feGaussianBlur + alpha color-matrix filter stretches a trailing metaball droplet behind the fast indicator so pills split and snap like liquid gum."
          specs={["blurAmount=7", "displayMode='both'", "live panels"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div data-flow="gooey-tabs-hero" className="mx-auto w-full max-w-3xl">
            <GooeyTabs defaultValue="favs" tone="violet" items={GELATO_ITEMS} />
          </div>
        </Stage>

        <Stage
          category="Stage 2"
          subtitle="Full 17-role semantic & categorical palette"
          title="All 17 tone roles"
          description="Each tone colors both leading and trailing metaball blobs beneath crisp unblurred labels."
          specs={["17 colors", "TABS_TONE_TOKENS"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {TAB_EFFECT_TONES.map((tone) => (
              <Card key={tone} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <GooeyTabs
                    defaultValue="create"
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
          description="Trailing droplet automatically scales relative to the active trigger width."
          specs={["both", "icon", "text"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="violet" size="xs">
                  displayMode=&quot;both&quot;
                </Badge>
                <GooeyTabs
                  defaultValue="explore"
                  tone="violet"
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
                <GooeyTabs
                  defaultValue="create"
                  tone="primary"
                  blurAmount={8}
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
                <GooeyTabs
                  defaultValue="analytics"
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
          subtitle="Metaball blur radius"
          title="blurAmount 5, 7, and 10"
          description="Tighter blur keeps droplets crisp; larger blur widens the gooey fusion bridge."
          specs={["blurAmount=5", "blurAmount=7", "blurAmount=10"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {BLUR_LEVELS.map((blur) => (
              <Card key={blur} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <Badge variant="tint" color="fuchsia" size="xs">
                    blurAmount={blur}
                  </Badge>
                  <GooeyTabs
                    defaultValue="create"
                    tone="fuchsia"
                    blurAmount={blur}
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
          description="Filter layer tracks container bounds across all three Tabs sizes."
          specs={["sm", "md", "lg"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
            {SIZES.map((size) => (
              <Card key={size} variant="section">
                <CardContent className="flex flex-col items-center gap-3 py-5">
                  <Badge variant="tint" color="amber" size="xs">
                    size=&quot;{size}&quot;
                  </Badge>
                  <GooeyTabs
                    defaultValue="explore"
                    tone="amber"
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
    const hero = canvasElement.querySelector('[data-flow="gooey-tabs-hero"]');
    await expect(hero).not.toBeNull();
    const scoped = within(hero as HTMLElement);
    const flavorsTab = scoped.getByRole("tab", { name: "Flavors" });
    await userEvent.click(flavorsTab);
    await waitFor(async () => {
      await expect(flavorsTab).toHaveAttribute("data-state", "active");
      await expect(
        scoped.getByText(/Blueberry Swirl, Strawberry Cloud/),
      ).toBeVisible();
    });
  },
});
