import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "../../typography";

import {
  Mark,
  MarkerText,
  MarkerTextDemo,
  type MarkType,
} from "../../widgets/marker-text";

const ROLES = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
  "rose",
  "orange",
  "amber",
  "gold",
  "olive",
  "emerald",
  "teal",
  "cyan",
  "indigo",
  "violet",
  "fuchsia",
] as const;

const ROLE_TOKEN: Record<(typeof ROLES)[number], string> = {
  primary: "var(--primary)",
  secondary: "var(--secondary-ink)",
  success: "var(--success)",
  warning: "var(--warning)",
  info: "var(--info)",
  destructive: "var(--destructive)",
  rose: "var(--rose)",
  orange: "var(--orange)",
  amber: "var(--amber)",
  gold: "var(--gold)",
  olive: "var(--olive)",
  emerald: "var(--emerald)",
  teal: "var(--teal)",
  cyan: "var(--cyan)",
  indigo: "var(--indigo)",
  violet: "var(--violet)",
  fuchsia: "var(--fuchsia)",
};

const MARK_TYPES: readonly MarkType[] = [
  "highlight",
  "underline",
  "circle",
  "box",
  "strike",
];

const meta = preview.meta({
  ...title("primitives", "typography", "Widgets", "marker-text"),
  component: MarkerText,
  tags: ["autodocs"],
  args: {
    show: true,
    gap: 140,
  },
  argTypes: {
    show: { control: "boolean" },
    gap: { control: { type: "number", min: 0, max: 600, step: 20 } },
  },
});

export default meta;

export const Playground = meta.story({
  args: {
    children: null,
  },
  parameters: { controls: { exclude: ["children"] } },
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="MarkerText"
      title="Interactive Playground"
      description="Toggle stroke visibility and adjust the sequential pause between nested Mark annotations."
      specs={["5 mark types", "reading order", "reduced-motion safe"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <Card className="w-full max-w-xl">
        <CardContent className="py-8">
          <MarkerText {...args}>
            <Typography variant="h4" color="heading" weight="semibold">
              Keep docs <Mark type="highlight">scannable</Mark>,{" "}
              <Mark type="underline" color="var(--primary)">
                consistent
              </Mark>
              , and free of{" "}
              <Mark type="strike" color="var(--destructive)">
                guesswork
              </Mark>
              .
            </Typography>
          </MarkerText>
        </CardContent>
      </Card>
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Editorial"
        subtitle="Replayable specimen"
        title="Hand-Drawn Marker Sequence"
        description="Demonstrates all five mark shapes drawing sequentially in natural reading order with a replay control."
        specs={["highlight / underline", "circle / box / strike"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <Card variant="elevated" className="w-full max-w-2xl">
          <CardContent className="flex justify-center py-6">
            <MarkerTextDemo />
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Shapes"
        subtitle="5 annotation styles"
        title="Every Mark Geometry"
        description="Compare highlight, underline, circle, box, and strike strokes using semantic HTML tags where appropriate."
        specs={["mark", "s", "SVG mask"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={4}>
            {MARK_TYPES.map((type) => (
              <Card key={type} className="h-full">
                <CardHeader>
                  <CardTitle className="font-mono text-sm">{type}</CardTitle>
                  <CardDescription>Hand-drawn {type} mark.</CardDescription>
                </CardHeader>
                <CardContent className="py-4">
                  <MarkerText show>
                    <Typography variant="label" color="heading">
                      <Mark type={type}>Annotated</Mark>
                    </Typography>
                  </MarkerText>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 highlighter colors"
        title="All 17 Semantic & Categorical Highlighter Roles"
        description="Every design-system token works cleanly as a marker color across light and dark modes."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={4}>
            {ROLES.map((role) => (
              <Card key={role} className="h-full">
                <CardContent className="flex flex-col items-start gap-2 py-5">
                  <Badge variant="tint" color={role} size="xs">
                    {role}
                  </Badge>
                  <MarkerText show>
                    <Typography variant="label" color="heading" weight="medium">
                      <Mark type="highlight" color={ROLE_TOKEN[role]}>
                        Key phrase
                      </Mark>
                    </Typography>
                  </MarkerText>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
