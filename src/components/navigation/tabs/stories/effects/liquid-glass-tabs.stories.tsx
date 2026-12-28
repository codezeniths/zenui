import {
  Bell,
  Compass,
  Home,
  Layers,
  Music,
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
import { LiquidGlassTabs } from "../../effects/liquid-glass-tabs";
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

const MUSIC_ITEMS: TabEffectItem[] = [
  {
    id: "listen",
    title: "Listen",
    icon: <Home className="size-4" />,
    content: (
      <Card variant="default" className="border-line border p-4">
        <Typography variant="subtext" color="base">
          Now Playing: Night Swim — Slow Motion (Lossless 24-bit / 96kHz).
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
          Explore synthwave, ambient midnight, and late-night acoustics.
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
          18 Curated Playlists · 42 Offline Albums Synced.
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
          2,418 Listening Minutes this month · Spatial Audio Enabled.
        </Typography>
      </Card>
    ),
  },
];

const LENS_VARIANTS = ["refract", "neon-lens"] as const;
const SIZES: readonly TabsSize[] = ["sm", "md", "lg"];

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects", "liquid-glass-tabs"),
  component: LiquidGlassTabs,
  tags: ["!autodocs"],
  args: {
    defaultValue: "listen",
    tone: "cyan",
    displayMode: "both",
    lensVariant: "refract",
    interactiveScrub: true,
    size: "md",
  },
  argTypes: {
    tone: { control: "select", options: [...TAB_EFFECT_TONES] },
    displayMode: { control: "inline-radio", options: ["both", "icon", "text"] },
    lensVariant: { control: "inline-radio", options: [...LENS_VARIANTS] },
    interactiveScrub: { control: "boolean" },
    size: { control: "inline-radio", options: [...SIZES] },
    defaultValue: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Liquid Glass Tabs",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="LiquidGlassTabs"
        title="Interactive Playground"
        description="Compare frosted specular glass and neon radial lenses, toggle pointer scrubbing, and switch across 17 palette roles."
        specs={[
          "data-effect='liquid-glass'",
          "refract / neon-lens",
          "interactiveScrub",
        ]}
        surface="ambient"
        align="stretch"
        height="medium"
      >
        <div className="mx-auto w-full max-w-2xl">
          <LiquidGlassTabs {...args} items={MUSIC_ITEMS} />
        </div>
      </Stage>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Stage
          category="Stage 1"
          subtitle="Frosted specular lens & live scrubbing"
          title="Text + icon — drag or tap tabs"
          description="Self-contained frosted glass lens glides and pointer-scrubs smoothly across triggers over an ambient luminous card backdrop while honoring reduced transparency."
          specs={[
            "lensVariant='refract'",
            "interactiveScrub={true}",
            "prefers-reduced-transparency",
          ]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div
            data-flow="liquid-glass-tabs-hero"
            className="border-line bg-card relative mx-auto w-full max-w-3xl overflow-hidden rounded-2xl border p-6"
          >
            <div
              aria-hidden="true"
              className="bg-primary pointer-events-none absolute -top-16 -left-16 size-56 rounded-full opacity-30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="bg-secondary pointer-events-none absolute -right-12 -bottom-16 size-56 rounded-full opacity-30 blur-3xl"
            />

            <div className="z-raised relative flex flex-col gap-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Music className="text-primary-ink size-4" />
                  <Typography variant="label" weight="semibold" color="heading">
                    Night Swim — Lossless Queue
                  </Typography>
                </div>
                <Badge variant="tint" color="primary" size="xs">
                  lensVariant=&quot;refract&quot;
                </Badge>
              </div>
              <LiquidGlassTabs
                defaultValue="listen"
                lensVariant="refract"
                items={MUSIC_ITEMS}
              />
            </div>
          </div>
        </Stage>

        <Stage
          category="Stage 2"
          subtitle="Full 17-role semantic & categorical palette"
          title="All 17 neon-lens tone roles"
          description="Every semantic and categorical token tints the radial neon lens halo, specular hairline, and active icon glow."
          specs={["17 colors", "lensVariant='neon-lens'"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            {TAB_EFFECT_TONES.map((tone) => (
              <Card key={tone} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6">
                  <LiquidGlassTabs
                    defaultValue="create"
                    lensVariant="neon-lens"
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
          description="Pointer scrubbing and spring magnification scale smoothly across every trigger width."
          specs={["both", "icon", "text"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="cyan" size="xs">
                  displayMode=&quot;both&quot;
                </Badge>
                <LiquidGlassTabs
                  defaultValue="explore"
                  lensVariant="refract"
                  tone="cyan"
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
                <LiquidGlassTabs
                  defaultValue="explore"
                  lensVariant="refract"
                  tone="primary"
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
                <LiquidGlassTabs
                  defaultValue="analytics"
                  lensVariant="neon-lens"
                  tone="teal"
                  displayMode="text"
                  items={TEXT_ONLY_ITEMS}
                />
              </CardContent>
            </Card>
          </Matrix>
        </Stage>

        <Stage
          category="Stage 4"
          subtitle="Lens variants & scrubbing"
          title="Refract vs neon-lens & interactiveScrub"
          description="Switch between neutral frosted glass refraction and luminous tinted neon lens, or lock scrubbing off for click-only navigation."
          specs={["refract", "neon-lens", "interactiveScrub"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={3}>
            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="info" size="xs">
                  refract
                </Badge>
                <LiquidGlassTabs
                  defaultValue="explore"
                  lensVariant="refract"
                  tone="info"
                  displayMode="icon"
                  items={CORE_ICON_ITEMS}
                />
              </CardContent>
            </Card>
            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="violet" size="xs">
                  neon-lens
                </Badge>
                <LiquidGlassTabs
                  defaultValue="create"
                  lensVariant="neon-lens"
                  tone="violet"
                  displayMode="icon"
                  items={CORE_ICON_ITEMS}
                />
              </CardContent>
            </Card>
            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Badge variant="tint" color="secondary" size="xs">
                  interactiveScrub=false
                </Badge>
                <LiquidGlassTabs
                  defaultValue="home"
                  lensVariant="neon-lens"
                  tone="secondary"
                  interactiveScrub={false}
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
          description="Lens height and specular bevel highlights align cleanly across all three sizes."
          specs={["sm", "md", "lg"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
            {SIZES.map((size) => (
              <Card key={size} variant="section">
                <CardContent className="flex flex-col items-center gap-3 py-5">
                  <Badge variant="tint" color="teal" size="xs">
                    size=&quot;{size}&quot;
                  </Badge>
                  <LiquidGlassTabs
                    defaultValue="explore"
                    tone="teal"
                    lensVariant="neon-lens"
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
      '[data-flow="liquid-glass-tabs-hero"]',
    );
    await expect(hero).not.toBeNull();
    const scoped = within(hero as HTMLElement);
    const libraryTab = scoped.getByRole("tab", { name: "Library" });
    await userEvent.click(libraryTab);
    await waitFor(async () => {
      await expect(libraryTab).toHaveAttribute("data-state", "active");
      await expect(scoped.getByText(/18 Curated Playlists/)).toBeVisible();
    });
  },
});
