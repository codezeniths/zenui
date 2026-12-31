import { BookOpen, Compass, CreditCard, Home, Layers } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { SplitNav, type SplitNavItem } from "../../widgets/split-nav";

const ROUTE_OPTIONS = [
  { value: "#home", label: "Home" },
  { value: "#platform", label: "Platform" },
  { value: "#solutions", label: "Solutions" },
  { value: "#resources", label: "Resources" },
  { value: "#pricing", label: "Pricing" },
] as const;

const TEXT_ITEMS: SplitNavItem[] = ROUTE_OPTIONS.map((r) => ({
  name: r.label,
  href: r.value,
}));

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

const ROUTE_COPY: Record<string, string> = {
  "#home": "Global cluster overview, incidents, and rollout timeline.",
  "#platform": "Compute fleets, managed databases, and edge routing.",
  "#solutions": "Reference architectures for multi-AZ and hybrid workloads.",
  "#resources": "API docs, SDK changelogs, and operational runbooks.",
  "#pricing": "Transparent usage tiers for teams and dedicated clusters.",
};

function SplitNavWorkbench() {
  const [active, setActive] = useState<string>("#platform");
  const [showIcons, setShowIcons] = useState(true);
  const [compact, setCompact] = useState(false);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-14"
      controls={
        <>
          <BackgroundEffectTabs
            label="Active segment"
            value={active}
            options={ROUTE_OPTIONS}
            onValueChange={setActive}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Options">
            <BackgroundEffectToggle
              pressed={showIcons}
              onPressedChange={setShowIcons}
            >
              Icons
            </BackgroundEffectToggle>
            <BackgroundEffectToggle
              pressed={compact}
              onPressedChange={setCompact}
            >
              Scroll compact
            </BackgroundEffectToggle>
          </BackgroundEffectField>
        </>
      }
    >
      <div className="flex w-full max-w-3xl flex-col items-center gap-6">
        <SplitNav
          items={showIcons ? ICON_ITEMS : TEXT_ITEMS}
          value={active}
          onValueChange={setActive}
          compact={compact}
          ariaLabel="Split cloud navigation"
        />

        <div className="border-line bg-card flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border px-5 py-4">
          <div className="flex flex-col gap-0.5">
            <Typography
              as="span"
              variant="caption"
              family="mono"
              weight="semibold"
              className="text-primary-ink"
            >
              Segment: {active}
            </Typography>
            <Typography as="span" variant="subtext" color="muted">
              {ROUTE_COPY[active]} Drag horizontally or use arrow keys to scrub.
            </Typography>
          </div>
          <Badge
            variant="tint"
            color={compact ? "primary" : "neutral"}
            size="xs"
          >
            {compact ? "compact on (>80px scroll)" : "always expanded"}
          </Badge>
        </div>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("navigation", "nav", "Widgets", "split-nav"),
  component: SplitNav,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Split Nav",
  render: () => <SplitNavWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByRole("navigation", {
      name: "Split cloud navigation",
    });
    const solutions = within(nav).getByRole("link", { name: "Solutions" });
    await userEvent.click(solutions);
    await waitFor(async () => {
      await expect(solutions).toHaveAttribute("aria-current", "page");
      await expect(canvas.getByText("Segment: #solutions")).toBeVisible();
    });
  },
});
