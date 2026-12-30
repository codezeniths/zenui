import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  LOADER_COLOR_ROLES,
  type LoaderEffectColor,
} from "../../effects/_shared/loader-colors";
import { GyroLoader } from "../../effects/gyro-loader";

const ALL_COLORS: readonly LoaderEffectColor[] = [
  ...LOADER_COLOR_ROLES,
  "neutral",
];

const meta = preview.meta({
  ...title("feedback", "loader", "Effects", "gyro-loader"),
  component: GyroLoader,
  tags: ["!autodocs"],
  args: {
    size: "md",
    title: "Configuring environment...",
    subtitle: "Please wait while we prepare everything for you",
    label: "Loading",
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    color: { control: "select", options: [...ALL_COLORS] },
    speed: { control: { type: "range", min: 0.4, max: 5, step: 0.2 } },
    title: { control: "text" },
    subtitle: { control: "text" },
    label: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Gyro Loader",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="GyroLoader"
        title="Interactive Playground"
        description="Pure replica of the 4-ring radially-masked conic gyro donut loader with full semantic and categorical color roles."
        specs={["4 conic rings", "radial masks", "17 roles + neutral"]}
        surface="ambient"
        align="center"
        height="medium"
      >
        <GyroLoader {...args} />
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles + neutral"
        title="All Semantic & Categorical Roles"
        description="Conic laser rings inherit currentColor cleanly across every theme and both light and dark modes."
        specs={["18 colors", "OKLab tokens"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {ALL_COLORS.map((color) => (
              <Card key={color} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-2 py-5 text-center">
                  <GyroLoader
                    size="sm"
                    color={color}
                    title=""
                    subtitle=""
                    label={`${color} gyro loader`}
                    className="p-2"
                  />
                  <Badge variant="tint" color={color} size="xs">
                    {color}
                  </Badge>
                  <Typography variant="fineprint" family="mono" color="muted">
                    {color === "neutral"
                      ? "var(--foreground)"
                      : `var(--${color})`}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
