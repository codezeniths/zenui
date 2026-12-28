import { BookOpen, Compass, CreditCard, Home, Layers } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { MorphicNav, type MorphicNavItem } from "../../widgets/morphic-nav";

const TEXT_ITEMS: MorphicNavItem[] = [
  { name: "Home", href: "#home" },
  { name: "Platform", href: "#platform" },
  { name: "Solutions", href: "#solutions" },
  { name: "Resources", href: "#resources" },
  { name: "Pricing", href: "#pricing" },
];

const ICON_ITEMS: MorphicNavItem[] = [
  {
    name: "Home",
    href: "#home",
    icon: <Home aria-hidden="true" className="size-3.5" />,
  },
  {
    name: "Platform",
    href: "#platform",
    icon: <Layers aria-hidden="true" className="size-3.5" />,
  },
  {
    name: "Solutions",
    href: "#solutions",
    icon: <Compass aria-hidden="true" className="size-3.5" />,
  },
  {
    name: "Resources",
    href: "#resources",
    icon: <BookOpen aria-hidden="true" className="size-3.5" />,
  },
  {
    name: "Pricing",
    href: "#pricing",
    icon: <CreditCard aria-hidden="true" className="size-3.5" />,
  },
];

const ROUTE_COPY: Readonly<Record<string, string>> = {
  "#home": "Workspace overview, quick actions, and recent activity feed.",
  "#platform": "Core infrastructure, API gateways, and SDK reference.",
  "#solutions": "Patterns for product teams, design systems, and workflows.",
  "#resources": "Guides, migration checklists, and release changelogs.",
  "#pricing": "Flexible plans for solo builders and growing teams.",
};

const ROUTE_BADGES: Readonly<
  Record<
    string,
    {
      label: string;
      tone: "primary" | "info" | "success" | "warning" | "violet";
    }
  >
> = {
  "#home": { label: "Live", tone: "success" },
  "#platform": { label: "v2.4", tone: "info" },
  "#solutions": { label: "12 guides", tone: "primary" },
  "#resources": { label: "Updated", tone: "warning" },
  "#pricing": { label: "Pro", tone: "violet" },
};

interface PlaygroundArgs {
  defaultPath: string;
  compact: boolean;
  showIcons: boolean;
  ariaLabel: string;
}

function MorphicInteractiveStage() {
  const [active, setActive] = useState("#home");
  const badge = ROUTE_BADGES[active] ?? {
    label: "Live",
    tone: "primary" as const,
  };

  return (
    <div
      data-flow="morphic-nav-hero"
      className="border-line bg-section flex min-h-48 w-full flex-col justify-between gap-6 rounded-2xl border p-6"
    >
      <div className="flex flex-wrap items-center justify-center gap-4">
        <MorphicNav
          items={TEXT_ITEMS}
          value={active}
          onValueChange={setActive}
          compact={false}
          ariaLabel="Morphic showcase navigation"
        />
      </div>

      <div className="border-line bg-card flex flex-wrap items-center justify-between gap-4 rounded-xl border px-5 py-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Typography
              variant="caption"
              color="primary-ink"
              className="font-mono tracking-wider uppercase"
            >
              Active route: {active}
            </Typography>
            <Badge variant="tint" color={badge.tone} size="xs">
              {badge.label}
            </Badge>
          </div>
          <Typography variant="subtext" color="muted" className="block">
            {ROUTE_COPY[active]}
          </Typography>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {TEXT_ITEMS.slice(0, 3).map((item) => (
            <Button
              key={item.href}
              variant={active === item.href ? "primary" : "outline"}
              size="sm"
              onClick={() => setActive(item.href ?? "#home")}
            >
              {item.name}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}

const meta = preview.type<{ args: PlaygroundArgs }>().meta({
  ...title("navigation", "nav", "Widgets", "morphic-nav"),
  component: MorphicNav,
  tags: ["!autodocs"],
  args: {
    defaultPath: "#home",
    compact: false,
    showIcons: true,
    ariaLabel: "Morphic Navigation",
  } satisfies PlaygroundArgs,
  argTypes: {
    defaultPath: {
      control: "select",
      options: ["#home", "#platform", "#solutions", "#resources", "#pricing"],
    },
    compact: { control: "boolean" },
    showIcons: { control: "boolean" },
    ariaLabel: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Morphic Nav",
  render: (args) => {
    const key = `${args.defaultPath}-${args.compact ? "compact" : "full"}`;
    return (
      <div className="flex flex-col gap-6">
        <Stage
          category="Widgets"
          subtitle="MorphicNav"
          title="Interactive Playground"
          description="Toggle icon slots, initial active route, scroll-triggered compact mode, and accessible nav label."
          specs={["layoutId pill", "scroll compact", "keyboard nav"]}
          surface="ambient"
          align="stretch"
          height="medium"
        >
          <div className="mx-auto flex w-full max-w-3xl justify-center">
            <MorphicNav
              key={key}
              items={args.showIcons ? ICON_ITEMS : TEXT_ITEMS}
              defaultPath={args.defaultPath}
              compact={args.compact}
              ariaLabel={args.ariaLabel}
            />
          </div>
        </Stage>

        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Stage
            category="Stage 1"
            subtitle="Active pill morphing"
            title="Controlled floating pill indicator"
            description="Clicking links or external controls morphs the instance-scoped spring pill indicator smoothly to the active route and updates aria-current."
            specs={["layoutId pill", "controlled", "Arrow / Home / End"]}
            surface="ambient"
            align="stretch"
            height="fit"
          >
            <MorphicInteractiveStage />
          </Stage>

          <Stage
            category="Stage 2"
            subtitle="Responsive collapse & narrow viewports"
            title="Horizontal scroll overflow & compact mode"
            description="On constrained viewports the pill bar scrolls horizontally without clipping, and when compact={true} page scroll beyond 80px folds the bar down to an expandable active indicator."
            specs={["compact={true}", "overflow-x-auto", "hover/click expand"]}
            surface="flat"
            align="stretch"
            height="fit"
          >
            <Matrix columns={2}>
              <Card variant="default" className="h-full">
                <CardContent className="flex flex-col gap-4 p-6">
                  <div className="flex items-center justify-between gap-2">
                    <Typography variant="label" color="heading">
                      Constrained container (mobile width)
                    </Typography>
                    <Badge variant="tint" color="info" size="xs">
                      max-w-xs
                    </Badge>
                  </div>
                  <div className="border-line bg-section mx-auto w-full max-w-xs rounded-xl border p-4">
                    <MorphicNav
                      items={ICON_ITEMS}
                      defaultPath="#solutions"
                      compact={false}
                      ariaLabel="Narrow morphic navigation"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card variant="default" className="h-full">
                <CardContent className="flex flex-col gap-4 p-6">
                  <div className="flex items-center justify-between gap-2">
                    <Typography variant="label" color="heading">
                      Scroll-compact enabled
                    </Typography>
                    <Badge variant="tint" color="primary" size="xs">
                      compact=true
                    </Badge>
                  </div>
                  <div className="border-line bg-section flex flex-col items-center gap-3 rounded-xl border p-4">
                    <MorphicNav
                      items={TEXT_ITEMS}
                      defaultPath="#platform"
                      compact
                      ariaLabel="Compact morphic navigation"
                    />
                    <Typography
                      variant="fineprint"
                      color="muted"
                      align="center"
                    >
                      Folds into a pulsing active indicator once window.scrollY
                      exceeds 80px and expands on hover or click.
                    </Typography>
                  </div>
                </CardContent>
              </Card>
            </Matrix>
          </Stage>

          <Stage
            category="Stage 3"
            subtitle="Icon & badge slots"
            title="Icons inside triggers with paired status badges"
            description="Pass any Lucide icon via the item icon slot and pair the floating bar with semantic Badge labels for release status or counts."
            specs={["icon slot", "Badge pairing", "Record / array items"]}
            surface="ambient"
            align="stretch"
            height="fit"
          >
            <div className="border-line bg-section flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-6">
              <MorphicNav
                items={ICON_ITEMS}
                defaultPath="#resources"
                compact={false}
                ariaLabel="Icon morphic navigation"
              />
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="tint" color="success" size="sm">
                  API Healthy
                </Badge>
                <Badge variant="tint" color="info" size="sm">
                  v2.4 Docs
                </Badge>
              </div>
            </div>
          </Stage>
        </div>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const hero = canvasElement.querySelector('[data-flow="morphic-nav-hero"]');
    await expect(hero).not.toBeNull();
    const scoped = within(hero as HTMLElement);
    const nav = scoped.getByRole("navigation", {
      name: "Morphic showcase navigation",
    });
    const navScope = within(nav);
    const pricing = navScope.getByRole("button", { name: "Pricing" });
    await userEvent.click(pricing);
    await waitFor(async () => {
      await expect(pricing).toHaveAttribute("aria-current", "page");
      await expect(scoped.getByText(/Active route: #pricing/)).toBeVisible();
    });
    pricing.focus();
    await userEvent.keyboard("{Home}");
    await waitFor(async () => {
      await expect(
        navScope.getByRole("button", { name: "Home" }),
      ).toHaveFocus();
    });
  },
});
