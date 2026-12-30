import { BookOpen, Compass, CreditCard, Home, Layers } from "lucide-react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { MorphicNav, type MorphicNavItem } from "../widgets/morphic-nav";
import { SplitNav, type SplitNavItem } from "../widgets/split-nav";

const NAV_ITEMS: MorphicNavItem[] & SplitNavItem[] = [
  { name: "Home", href: "#home", icon: <Home className="size-3.5" /> },
  {
    name: "Platform",
    href: "#platform",
    icon: <Layers className="size-3.5" />,
  },
  {
    name: "Solutions",
    href: "#solutions",
    icon: <Compass className="size-3.5" />,
  },
  {
    name: "Resources",
    href: "#resources",
    icon: <BookOpen className="size-3.5" />,
  },
  {
    name: "Pricing",
    href: "#pricing",
    icon: <CreditCard className="size-3.5" />,
  },
];

const meta = preview.meta({
  ...title("navigation", "nav", "Widgets"),
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Widgets"
      subtitle="Interactive navigation compositions"
      title="Nav widgets gallery"
      description="Autonomous navigation widgets with spring-morphing indicators, pointer scrubbing, keyboard navigation, and reduced-motion support. Open each widget in the sidebar for full Controls and multi-stage showcases."
      specs={["MorphicNav", "SplitNav", "keyboard nav", "reduced-motion"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Matrix columns={1}>
        <Card variant="elevated">
          <CardContent className="flex flex-col items-center gap-4 py-6">
            <div className="flex w-full items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                MorphicNav
              </Typography>
              <Badge variant="tint" color="primary" size="xs">
                morphic-nav
              </Badge>
            </div>
            <MorphicNav
              items={NAV_ITEMS}
              defaultPath="#home"
              compact={false}
              ariaLabel="Gallery morphic navigation"
            />
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardContent className="flex flex-col items-center gap-4 py-6">
            <div className="flex w-full items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                SplitNav
              </Typography>
              <Badge variant="tint" color="info" size="xs">
                split-nav
              </Badge>
            </div>
            <SplitNav
              items={NAV_ITEMS}
              defaultPath="#platform"
              ariaLabel="Gallery split navigation"
            />
          </CardContent>
        </Card>
      </Matrix>
    </Stage>
  ),
});
