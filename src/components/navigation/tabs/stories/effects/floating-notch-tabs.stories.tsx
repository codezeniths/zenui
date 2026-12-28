import {
  Bell,
  Compass,
  Home,
  PlusCircle,
  ShoppingBag,
  User,
  Utensils,
} from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import {
  TAB_EFFECT_TONES,
  type TabEffectItem,
  type TabEffectTone,
} from "../../effects/_shared/shared";
import { FloatingNotchTabs } from "../../effects/floating-notch-tabs";
import type { TabsSize } from "../../types";
import { Typography } from "#components/primitives/typography";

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

const DELIVERY_ITEMS: TabEffectItem[] = [
  {
    id: "home",
    title: "Home",
    icon: <Home className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Umami Kitchen · 25-30 min delivery · Free delivery today.
        </Typography>
      </Card>
    ),
  },
  {
    id: "menu",
    title: "Menu",
    icon: <Utensils className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Spicy Miso Ramen, Crispy Gyoza, and Yuzu Matcha Spritz.
        </Typography>
      </Card>
    ),
  },
  {
    id: "orders",
    title: "Orders",
    icon: <ShoppingBag className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Arriving in 12 min · Rider nearby on Maple Street.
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
          Plate Plus Member · 3 Saved Delivery Addresses.
        </Typography>
      </Card>
    ),
  },
];

const NOTCH_STYLES = ["notch", "bubble"] as const;
const SIZES: readonly TabsSize[] = ["sm", "md", "lg"];

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects", "floating-notch-tabs"),
  component: FloatingNotchTabs,
  tags: ["!autodocs"],
  args: {
    defaultValue: "orders",
    tone: "rose",
    displayMode: "both",
    notchStyle: "notch",
    size: "md",
  },
  argTypes: {
    tone: { control: "select", options: [...TAB_EFFECT_TONES] },
    displayMode: { control: "inline-radio", options: ["both", "icon", "text"] },
    notchStyle: { control: "inline-radio", options: [...NOTCH_STYLES] },
    size: { control: "inline-radio", options: [...SIZES] },
    defaultValue: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Floating Notch Tabs",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="FloatingNotchTabs"
        title="Interactive Playground"
        description="Switch between carved concave SVG notch and bouncy floating bubble modes across 17 palette roles."
        specs={["data-effect='floating-notch'", "notch / bubble", "17 tones"]}
        surface="ambient"
        align="stretch"
        height="medium"
      >
        <div className="mx-auto w-full max-w-2xl">
          <FloatingNotchTabs {...args} items={DELIVERY_ITEMS} />
        </div>
      </Stage>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Stage
          category="Stage 1"
          subtitle="Carved concave notch & floating orb"
          title="Carved concave notch — text + icon"
          description="Dynamic SVG concave notch glides seamlessly along the top rail edge to cradle a floating orb above the active tab."
          specs={["notchStyle='notch'", "displayMode='both'", "live panels"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div
            data-flow="floating-notch-hero"
            className="mx-auto w-full max-w-3xl"
          >
            <FloatingNotchTabs
              defaultValue="orders"
              notchStyle="notch"
              tone="rose"
              items={DELIVERY_ITEMS}
            />
          </div>
        </Stage>

        <Stage
          category="Stage 2"
          subtitle="Full 17-role semantic & categorical palette"
          title="All 17 tone roles"
          description="Every role styles the elevated orb, glow halo, and active trigger label across light and dark modes."
          specs={["17 colors", "TABS_TONE_TOKENS"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {TAB_EFFECT_TONES.map((tone) => (
              <Card key={tone} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <FloatingNotchTabs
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
          title="Both, icon-only, and text-only (initials orb)"
          description="Icons float into the orb when available; text-only mode automatically renders crisp two-letter initials inside the orb."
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
                <FloatingNotchTabs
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
                <FloatingNotchTabs
                  defaultValue="create"
                  tone="teal"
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
                <FloatingNotchTabs
                  defaultValue="analytics"
                  tone="amber"
                  displayMode="text"
                  items={TEXT_ONLY_ITEMS}
                />
              </CardContent>
            </Card>
          </Matrix>
        </Stage>

        <Stage
          category="Stage 4"
          subtitle="Notch vs bubble treatments"
          title="Carved notch vs floating glass bubble"
          description="Compare the carved SVG rail edge with the intact glass panel and tinted active slot bubble."
          specs={["notch", "bubble"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={2}>
            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="rose" size="xs">
                  notchStyle=&quot;notch&quot;
                </Badge>
                <FloatingNotchTabs
                  defaultValue="create"
                  notchStyle="notch"
                  tone="rose"
                  displayMode="icon"
                  items={CORE_ICON_ITEMS}
                />
              </CardContent>
            </Card>
            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="violet" size="xs">
                  notchStyle=&quot;bubble&quot;
                </Badge>
                <FloatingNotchTabs
                  defaultValue="create"
                  notchStyle="bubble"
                  tone="violet"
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
          description="Consistent orb clearance and notch curvature across all three sizes."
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
                  <FloatingNotchTabs
                    defaultValue="explore"
                    tone="cyan"
                    notchStyle="notch"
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
      '[data-flow="floating-notch-hero"]',
    );
    await expect(hero).not.toBeNull();
    const scoped = within(hero as HTMLElement);
    const menuTab = scoped.getByRole("tab", { name: "Menu" });
    await userEvent.click(menuTab);
    await waitFor(async () => {
      await expect(menuTab).toHaveAttribute("data-state", "active");
      await expect(scoped.getByText(/Spicy Miso Ramen/)).toBeVisible();
    });
  },
});
