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
import { NeonWaveTabs } from "../../effects/neon-wave-tabs";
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

const STUDIO_ITEMS: TabEffectItem[] = [
  {
    id: "home",
    title: "Home",
    icon: <Home className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Signal Deck · 4 active audio channels connected at 48kHz.
        </Typography>
      </Card>
    ),
  },
  {
    id: "explore",
    title: "Explore",
    icon: <Compass className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Discover community presets, synth patches, and impulse responses.
        </Typography>
      </Card>
    ),
  },
  {
    id: "create",
    title: "Create",
    icon: <PlusCircle className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Start a blank arrangement or record directly from line-in.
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
          Cloud backups synced · 12.4 GB available in workspace storage.
        </Typography>
      </Card>
    ),
  },
];

const WAVE_HEIGHTS = [10, 14, 18] as const;
const SIZES: readonly TabsSize[] = ["sm", "md", "lg"];

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects", "neon-wave-tabs"),
  component: NeonWaveTabs,
  tags: ["!autodocs"],
  args: {
    defaultValue: "create",
    tone: "teal",
    displayMode: "both",
    waveHeight: 14,
    size: "md",
  },
  argTypes: {
    tone: { control: "select", options: [...TAB_EFFECT_TONES] },
    displayMode: { control: "inline-radio", options: ["both", "icon", "text"] },
    waveHeight: { control: { type: "range", min: 6, max: 24, step: 2 } },
    size: { control: "inline-radio", options: [...SIZES] },
    defaultValue: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Neon Wave Tabs",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="NeonWaveTabs"
        title="Interactive Playground"
        description="Tune wave crest height, palette tone, display mode, and rail size."
        specs={["data-effect='neon-wave'", "waveHeight", "17 tones"]}
        surface="ambient"
        align="stretch"
        height="medium"
      >
        <div className="mx-auto w-full max-w-2xl">
          <NeonWaveTabs {...args} items={STUDIO_ITEMS} />
        </div>
      </Stage>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Stage
          category="Stage 1"
          subtitle="Morphing top contour wave"
          title="Text + icon contour wave"
          description="Continuous glowing SVG perimeter arches into a radiant bell curve above the active trigger as it slides across the dock."
          specs={["waveHeight=14", "displayMode='both'", "live panels"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div data-flow="neon-wave-hero" className="mx-auto w-full max-w-3xl">
            <NeonWaveTabs
              defaultValue="create"
              tone="teal"
              waveHeight={14}
              items={STUDIO_ITEMS}
            />
          </div>
        </Stage>

        <Stage
          category="Stage 2"
          subtitle="Full 17-role semantic & categorical palette"
          title="All 17 tone roles"
          description="Every palette role drives the SVG wave stroke, ambient radial crest glow, and active trigger tint."
          specs={["17 colors", "TABS_TONE_TOKENS"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {TAB_EFFECT_TONES.map((tone) => (
              <Card key={tone} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <NeonWaveTabs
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
          description="Wave crest aligns smoothly to the active trigger center across all three display modes."
          specs={["both", "icon", "text"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="teal" size="xs">
                  displayMode=&quot;both&quot;
                </Badge>
                <NeonWaveTabs
                  defaultValue="explore"
                  tone="teal"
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
                <NeonWaveTabs
                  defaultValue="explore"
                  tone="primary"
                  waveHeight={16}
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
                <NeonWaveTabs
                  defaultValue="deployments"
                  tone="violet"
                  waveHeight={12}
                  displayMode="text"
                  items={TEXT_ONLY_ITEMS}
                />
              </CardContent>
            </Card>
          </Matrix>
        </Stage>

        <Stage
          category="Stage 4"
          subtitle="Wave crest height"
          title="waveHeight 10, 14, and 18"
          description="Scale the arch height from a subtle ripple crest to a pronounced neon peak."
          specs={["waveHeight=10", "waveHeight=14", "waveHeight=18"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {WAVE_HEIGHTS.map((height) => (
              <Card key={height} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <Badge variant="tint" color="cyan" size="xs">
                    waveHeight={height}
                  </Badge>
                  <NeonWaveTabs
                    defaultValue="create"
                    tone="cyan"
                    waveHeight={height}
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
          description="Wave perimeter adapts seamlessly to compact and spacious dock heights."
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
                  <NeonWaveTabs
                    defaultValue="explore"
                    tone="emerald"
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
    const hero = canvasElement.querySelector('[data-flow="neon-wave-hero"]');
    await expect(hero).not.toBeNull();
    const scoped = within(hero as HTMLElement);
    const exploreTab = scoped.getByRole("tab", { name: "Explore" });
    await userEvent.click(exploreTab);
    await waitFor(async () => {
      await expect(exploreTab).toHaveAttribute("data-state", "active");
      await expect(
        scoped.getByText(/Discover community presets/),
      ).toBeVisible();
    });
  },
});
