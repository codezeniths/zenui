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

import { SplitNav, type SplitNavItem } from "../../widgets/split-nav";

const TEXT_ITEMS: SplitNavItem[] = [
  { name: "Home", href: "#home" },
  { name: "Platform", href: "#platform" },
  { name: "Solutions", href: "#solutions" },
  { name: "Resources", href: "#resources" },
  { name: "Pricing", href: "#pricing" },
];

const ICON_ITEMS: SplitNavItem[] = [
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

interface PlaygroundArgs {
  defaultPath: string;
  compact: boolean;
  showIcons: boolean;
  ariaLabel: string;
}

function SplitInteractiveStage() {
  const [active, setActive] = useState("#platform");
  const [compact, setCompact] = useState(false);

  return (
    <div
      data-flow="split-nav-hero"
      className="border-line bg-section flex min-h-48 w-full flex-col justify-between gap-6 rounded-2xl border p-6"
    >
      <div className="flex justify-center">
        <SplitNav
          items={ICON_ITEMS}
          value={active}
          onValueChange={setActive}
          compact={compact}
          ariaLabel="Split showcase navigation"
        />
      </div>

      <div className="border-line bg-card flex flex-wrap items-center justify-between gap-4 rounded-xl border px-5 py-4">
        <div className="flex flex-col gap-0.5">
          <Typography
            variant="caption"
            color="primary-ink"
            className="font-mono tracking-wider uppercase"
          >
            Active segment: {active}
          </Typography>
          <Typography variant="subtext" color="muted" className="block">
            {ROUTE_COPY[active]} Drag horizontally across items or use arrow
            keys, Home, and End to move focus.
          </Typography>
        </div>

        <div className="flex items-center gap-3">
          <Badge
            variant="tint"
            color={compact ? "primary" : "neutral"}
            size="xs"
          >
            {compact ? "compact on" : "compact off"}
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCompact((prev) => !prev)}
          >
            {compact ? "Disable compact" : "Enable compact"}
          </Button>
        </div>
      </div>
    </div>
  );
}

const meta = preview.type<{ args: PlaygroundArgs }>().meta({
  ...title("navigation", "nav", "Widgets", "split-nav"),
  component: SplitNav,
  tags: ["!autodocs"],
  args: {
    defaultPath: "#platform",
    compact: false,
    showIcons: true,
    ariaLabel: "Split Navigation",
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
  name: "Split Nav",
  render: (args) => {
    const key = `${args.defaultPath}-${args.compact ? "compact" : "full"}`;
    return (
      <div className="flex flex-col gap-6">
        <Stage
          category="Widgets"
          subtitle="SplitNav"
          title="Interactive Playground"
          description="Toggle icon slots, initial active segment, scroll-triggered compact folding, and accessible navigation label."
          specs={["pointer scrub", "split gap", "keyboard nav"]}
          surface="ambient"
          align="stretch"
          height="medium"
        >
          <div className="mx-auto flex w-full max-w-3xl justify-center">
            <SplitNav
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
            subtitle="Seamless joining & active split gap"
            title="Segmented split bar with spring physics"
            description="Adjacent unselected links fuse cleanly without dividing lines while the active item splits open with spring spacing, pointer scrubbing, and flick velocity projection."
            specs={["pointer scrub", "flick velocity", "corner caps"]}
            surface="ambient"
            align="stretch"
            height="fit"
          >
            <SplitInteractiveStage />
          </Stage>

          <Stage
            category="Stage 2"
            subtitle="Responsive split layout & nested path matching"
            title="Constrained container & longest-prefix match"
            description="Longest-prefix path matching keeps /docs highlighted for nested routes such as /docs/getting-started, while narrow containers scroll smoothly without wrapping."
            specs={["longest-prefix match", "overflow-x-auto", "compact fold"]}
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
                    <SplitNav
                      items={ICON_ITEMS}
                      defaultPath="#resources"
                      ariaLabel="Narrow split navigation"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card variant="default" className="h-full">
                <CardContent className="flex flex-col gap-4 p-6">
                  <div className="flex items-center justify-between gap-2">
                    <Typography variant="label" color="heading">
                      Nested route match
                    </Typography>
                    <Badge variant="tint" color="success" size="xs">
                      /docs/guides
                    </Badge>
                  </div>
                  <div className="border-line bg-section flex flex-col items-center gap-3 rounded-xl border p-4">
                    <SplitNav
                      items={[
                        { name: "Overview", href: "/" },
                        { name: "Docs", href: "/docs" },
                        { name: "API", href: "/api" },
                      ]}
                      defaultPath="/docs/guides"
                      ariaLabel="Nested route split navigation"
                    />
                    <Typography
                      variant="fineprint"
                      color="muted"
                      align="center"
                    >
                      Passing /docs/guides selects the Docs segment via longest
                      prefix matching.
                    </Typography>
                  </div>
                </CardContent>
              </Card>
            </Matrix>
          </Stage>

          <Stage
            category="Stage 3"
            subtitle="Text only vs icon & badge slots"
            title="Icon triggers and paired status badges"
            description="Render crisp icon-enhanced segments or minimal text-only links paired with semantic Badge indicators."
            specs={["icon slot", "text only", "Badge pairing"]}
            surface="ambient"
            align="stretch"
            height="fit"
          >
            <div className="border-line bg-section flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-6">
              <SplitNav
                items={TEXT_ITEMS}
                defaultPath="#home"
                ariaLabel="Text-only split navigation"
              />
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="tint" color="primary" size="sm">
                  Spring Physics
                </Badge>
                <Badge variant="tint" color="violet" size="sm">
                  Chevron Fold
                </Badge>
              </div>
            </div>
          </Stage>
        </div>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const hero = canvasElement.querySelector('[data-flow="split-nav-hero"]');
    await expect(hero).not.toBeNull();
    const scoped = within(hero as HTMLElement);
    const nav = scoped.getByRole("navigation", {
      name: "Split showcase navigation",
    });
    const navScope = within(nav);
    const solutions = navScope.getByRole("link", { name: "Solutions" });
    await userEvent.click(solutions);
    await waitFor(async () => {
      await expect(solutions).toHaveAttribute("aria-current", "page");
      await expect(
        scoped.getByText(/Active segment: #solutions/),
      ).toBeVisible();
    });
    solutions.focus();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(async () => {
      await expect(
        navScope.getByRole("link", { name: "Resources" }),
      ).toHaveFocus();
    });
  },
});
