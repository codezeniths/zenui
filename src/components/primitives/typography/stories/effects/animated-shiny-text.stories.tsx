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

import { AnimatedShinyText } from "../../effects/animated-shiny-text";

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

const WIDTHS = [60, 100, 160, 220] as const;
const DURATIONS = [3, 5, 8, 12] as const;
const VARIANTS = [
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "lead",
  "paragraph",
  "subtext",
  "label",
  "caption",
] as const;
const TAGS = [
  "span",
  "h1",
  "h2",
  "h3",
  "h4",
  "p",
  "div",
  "label",
  "small",
] as const;

const meta = preview.meta({
  ...title("primitives", "typography", "Effects", "animated-shiny-text"),
  component: AnimatedShinyText,
  tags: ["autodocs"],
  args: {
    children: "Introducing design system release notes",
    shimmerWidth: 100,
    shineColor: "var(--foreground-emphasis)",
    duration: 8,
    variant: "h4",
    as: "span",
  },
  argTypes: {
    children: { control: "text" },
    shimmerWidth: { control: { type: "number", min: 40, max: 300, step: 10 } },
    shineColor: { control: "text" },
    duration: { control: { type: "number", min: 1, max: 16, step: 0.5 } },
    variant: { control: "select", options: VARIANTS },
    as: { control: "select", options: TAGS },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="AnimatedShinyText"
      title="Interactive Playground"
      description="Tune shimmer beam width, specular highlight token, cycle duration, typography variant, and rendered element tag."
      specs={["CSS keyframes", "--shiny-width", "reduced-motion safe"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <AnimatedShinyText {...args} weight="semibold" />
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Base"
        subtitle="Default metallic sheen"
        title="Specular Shimmer on Muted Text"
        description="Travelling CSS-keyframe sheen passing over muted copy while staying legible when animations are disabled."
        specs={["animate-shiny-text", "100px width", "8s cycle"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <AnimatedShinyText variant="h2" weight="semibold" shimmerWidth={140}>
          Quiet precision across every surface
        </AnimatedShinyText>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 shine tint roles"
        title="All 17 Specular Tint Tokens"
        description="Pass any semantic or categorical token to shineColor to tint the travelling highlight beam."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={4}>
            {ROLES.map((role) => (
              <Card key={role} className="h-full">
                <CardContent className="flex flex-col items-start gap-2 py-5">
                  <Badge variant="subtle" color={role} size="xs">
                    {role}
                  </Badge>
                  <AnimatedShinyText
                    variant="h6"
                    weight="semibold"
                    shineColor={ROLE_TOKEN[role]}
                    duration={5}
                  >
                    Specular glint
                  </AnimatedShinyText>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Tuning"
        subtitle="Width & speed ladder"
        title="Beam Width & Cycle Duration"
        description="Narrow beams feel sharp and metallic; wider beams wash gently across longer lines."
        specs={["60px–220px", "3s–12s"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Width Ladder</CardTitle>
              <CardDescription>
                Controls --shiny-width in pixels.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {WIDTHS.map((width) => (
                <div
                  key={width}
                  className="border-line bg-inset flex items-center justify-between gap-4 rounded-lg border px-4 py-3"
                >
                  <Badge variant="surface" size="xs" className="font-mono">
                    {width}px
                  </Badge>
                  <AnimatedShinyText
                    variant="label"
                    weight="semibold"
                    shimmerWidth={width}
                    duration={5}
                  >
                    Travelling sheen sweep
                  </AnimatedShinyText>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Speed Ladder</CardTitle>
              <CardDescription>
                Controls --shiny-duration in seconds.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {DURATIONS.map((duration) => (
                <div
                  key={duration}
                  className="border-line bg-inset flex items-center justify-between gap-4 rounded-lg border px-4 py-3"
                >
                  <Badge variant="surface" size="xs" className="font-mono">
                    {duration}s
                  </Badge>
                  <AnimatedShinyText
                    variant="label"
                    weight="semibold"
                    shineColor="var(--primary)"
                    duration={duration}
                  >
                    Cadence comparison
                  </AnimatedShinyText>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </Stage>

      <Stage
        category="Context"
        subtitle="Headings vs. subtext & badges"
        title="Composing Across UI Contexts"
        description="Use AnimatedShinyText inside display headings, supporting subtext, or inline announcement pills."
        specs={["headings", "subtext", "badges"]}
        surface="flat"
        align="center"
        height="fit"
      >
        <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
          <Badge variant="outline" color="primary" size="md">
            <AnimatedShinyText
              variant="caption"
              weight="medium"
              shineColor="var(--primary)"
              shimmerWidth={80}
              duration={4}
            >
              Release v2.4 available now
            </AnimatedShinyText>
          </Badge>
          <AnimatedShinyText variant="h2" weight="bold" shimmerWidth={160}>
            Design systems built for longevity
          </AnimatedShinyText>
          <AnimatedShinyText variant="subtext" shimmerWidth={120} duration={7}>
            Consistent semantics, contrast-checked pairs, and optional visual
            flourishes that respect user preferences.
          </AnimatedShinyText>
        </div>
      </Stage>
    </div>
  ),
});
