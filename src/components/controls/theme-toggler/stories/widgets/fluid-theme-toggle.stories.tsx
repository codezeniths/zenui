import { Droplets, Moon, Palette, Search, Sparkles, Sun } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Stage } from "#storybook/kit";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";
import { useOptionalTheme } from "#theme/theme-provider";

import {
  FluidLiquidToggle,
  type FluidLiquidToggleAccent,
  FluidThemeToggle,
  type FluidThemeToggleSize,
} from "../../widgets/fluid-theme-toggle";

const SIZES: FluidThemeToggleSize[] = ["xs", "sm", "md", "lg", "xl"];

const SIZE_SPECS = [
  { size: "xs", label: "xs (6px)", hint: "Compact bar" },
  { size: "sm", label: "sm (8px)", hint: "Toolbar" },
  { size: "md", label: "md (12px)", hint: "Default" },
  { size: "lg", label: "lg (18px)", hint: "Feature" },
  { size: "xl", label: "xl (27px)", hint: "Hero display" },
] as const;

const LIQUID_SIZE_SPECS = [
  { size: "xs", label: "xs (6px)", hint: "Compact bar" },
  { size: "sm", label: "sm (8px)", hint: "Toolbar" },
  { size: "md", label: "md (12px)", hint: "Default" },
  { size: "lg", label: "lg (18px)", hint: "Feature" },
  { size: "xl", label: "xl (30px)", hint: "Hero display" },
] as const;

const ACCENT_GALLERY: Array<{
  accent: FluidLiquidToggleAccent;
  label: string;
  token: string;
}> = [
  { accent: "primary", label: "Primary", token: "var(--primary)" },
  { accent: "secondary", label: "Secondary", token: "var(--secondary)" },
  { accent: "emerald", label: "Emerald", token: "var(--emerald)" },
  { accent: "amber", label: "Amber", token: "var(--amber)" },
  { accent: "rose", label: "Rose", token: "var(--rose)" },
  { accent: "violet", label: "Violet", token: "var(--violet)" },
];

function ModeStatusBadge() {
  const theme = useOptionalTheme();
  const resolved = theme?.resolvedMode ?? "light";
  const isDark = resolved === "dark";

  return (
    <div className="border-line bg-section inline-flex items-center gap-2 rounded-full border px-3 py-1">
      <Typography variant="caption" color="muted" family="mono">
        Active mode:
      </Typography>
      <Typography
        variant="caption"
        color="heading"
        family="mono"
        weight="semibold"
      >
        {resolved}
      </Typography>
      {isDark ? (
        <Moon aria-hidden="true" className="text-primary size-3.5" />
      ) : (
        <Sun aria-hidden="true" className="text-warning size-3.5" />
      )}
    </div>
  );
}

const meta = preview.meta({
  ...title("controls", "theme-toggler", "Widgets", "fluid-theme-toggle"),
  component: FluidThemeToggle,
  tags: ["!autodocs"],
  args: {
    size: "md",
  },
  argTypes: {
    size: {
      control: "select",
      options: SIZES,
    },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Fluid Theme Toggle",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Widgets"
        subtitle="Interactive preview"
        title="FluidThemeToggle playground"
        description="Move the pointer near the switch to awaken the SDF fluid tendrils. Click or press Enter/Space to toggle mode with a liquid wavefront transition."
        specs={[
          "data-slot=fluid-theme-toggle",
          "token-resolved GLSL uniforms",
          "reduced-motion safe",
        ]}
        surface="ambient"
        height="medium"
      >
        <div className="flex flex-col items-center gap-6 p-12">
          <ModeStatusBadge />
          <FluidThemeToggle {...args} />
        </div>
      </Stage>

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <Stage
          category="Showcase"
          subtitle="WebGL proportional scaling"
          title="FluidThemeToggle — Sizes (xs to xl)"
          description="Track width, knob radius, Verlet proximity zone, celestial SVG layers, and recoil spines scale purely through root em font sizing."
          specs={["xs: 6px", "sm: 8px", "md: 12px", "lg: 18px", "xl: 27px"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <div className="flex flex-col items-center gap-8 py-6">
            <div className="flex flex-wrap items-end justify-center gap-8">
              {SIZE_SPECS.map((item) => (
                <div
                  key={item.size}
                  className="flex flex-col items-center gap-3"
                >
                  <FluidThemeToggle
                    size={item.size}
                    aria-label={`Toggle theme ${item.size}`}
                  />
                  <div className="flex flex-col items-center text-center">
                    <Typography variant="caption" color="heading" family="mono">
                      {item.label}
                    </Typography>
                    <Typography variant="fineprint" color="muted">
                      {item.hint}
                    </Typography>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-line bg-section flex items-center gap-2 rounded-lg border px-4 py-2">
              <Sparkles
                aria-hidden="true"
                className="text-primary size-4 shrink-0"
              />
              <Typography variant="caption" color="muted">
                Hover near any switch to draw out fluid tendrils; click to snap
                and transition theme mode.
              </Typography>
            </div>
          </div>
        </Stage>

        <Stage
          category="Showcase"
          subtitle="SVG goo filter & relief lighting"
          title="FluidLiquidToggle — Monochrome scale"
          description="Dual-liquid choreography floods ink from the right for dark mode and pearl from the left for light mode with animated tendrils."
          specs={[
            "variant=monochrome",
            "feTurbulence + feColorMatrix",
            "1em = 30 SVG units",
          ]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <div className="flex flex-col items-center gap-8 py-6">
            <div className="flex flex-wrap items-end justify-center gap-8">
              {LIQUID_SIZE_SPECS.map((item) => (
                <div
                  key={item.size}
                  className="flex flex-col items-center gap-3"
                >
                  <FluidLiquidToggle
                    variant="monochrome"
                    size={item.size}
                    aria-label={`Toggle monochrome liquid switch ${item.size}`}
                  />
                  <div className="flex flex-col items-center text-center">
                    <Typography variant="caption" color="heading" family="mono">
                      {item.label}
                    </Typography>
                    <Typography variant="fineprint" color="muted">
                      {item.hint}
                    </Typography>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-line bg-section flex items-center gap-2 rounded-lg border px-4 py-2">
              <Droplets
                aria-hidden="true"
                className="text-foreground-muted size-4 shrink-0"
              />
              <Typography variant="caption" color="muted">
                Click any toggle to pour the opposite fluid across the track and
                trigger the viewport wavefront.
              </Typography>
            </div>
          </div>
        </Stage>

        <Stage
          category="Showcase"
          subtitle="Semantic accent roles"
          title="FluidLiquidToggle — Chromatic accents"
          description="Specular rim lighting and knob highlights resolve dynamically from computed CSS custom properties across every accent role."
          specs={[
            "variant=chromatic",
            "6 accent roles",
            "MutationObserver sync",
          ]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <div className="grid grid-cols-1 gap-6 py-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACCENT_GALLERY.map((item) => (
              <Card key={item.accent} variant="default" radius="xl">
                <CardHeader className="items-center text-center">
                  <Badge variant="tint" color={item.accent} size="xs">
                    <Palette aria-hidden="true" className="size-3" />
                    {item.label}
                  </Badge>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-3 py-4">
                  <FluidLiquidToggle
                    variant="chromatic"
                    accent={item.accent}
                    size="md"
                    aria-label={`Toggle chromatic ${item.label} switch`}
                  />
                  <Typography variant="caption" color="subtle" family="mono">
                    {item.token}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </div>
        </Stage>

        <Stage
          category="Showcase"
          subtitle="Header integration"
          title="Application chrome comparison"
          description="Compact xs switches placed inside standard header chrome alongside neighboring badges and search affordances."
          specs={["size=xs", "border-line", "semantic surfaces"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="flex flex-col gap-6">
            <div className="border-line bg-section overflow-hidden rounded-xl border">
              <div className="border-line bg-card flex items-center justify-between border-b px-6 py-3">
                <div className="flex items-center gap-3">
                  <div className="bg-primary-subtle text-primary-ink border-line flex size-8 items-center justify-center rounded-lg border">
                    <Sparkles aria-hidden="true" className="size-4" />
                  </div>
                  <Typography variant="label" color="heading" weight="semibold">
                    Workspace Console
                  </Typography>
                </div>

                <div className="flex items-center gap-4">
                  <div className="border-line bg-inset hidden items-center gap-2 rounded-lg border px-3 py-1.5 md:flex">
                    <Search
                      aria-hidden="true"
                      className="text-foreground-muted size-3.5"
                    />
                    <Typography variant="caption" color="subtle">
                      Search views...
                    </Typography>
                  </div>
                  <Badge variant="tint" color="success" size="xs">
                    Ready
                  </Badge>
                  <div className="border-line flex items-center border-l pl-3">
                    <FluidThemeToggle
                      size="xs"
                      aria-label="Toggle workspace theme"
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between p-6">
                <div className="flex flex-col gap-1">
                  <Typography variant="h5" color="heading">
                    Active workspace
                  </Typography>
                  <Typography variant="caption" color="muted">
                    Fluid WebGL switch paired with standard card and badge
                    tokens.
                  </Typography>
                </div>
                <Badge variant="outline" color="primary" size="xs">
                  12 items
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Card variant="elevated" radius="xl">
                <CardHeader className="items-center text-center">
                  <Badge variant="surface" size="xs">
                    monochrome
                  </Badge>
                  <CardTitle>Monochrome Relief</CardTitle>
                  <CardDescription>
                    Neutral light and dark fluid endpoints with subtle specular
                    highlights.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center py-4">
                  <FluidLiquidToggle
                    variant="monochrome"
                    size="lg"
                    aria-label="Monochrome comparison toggle"
                  />
                </CardContent>
              </Card>

              <Card variant="elevated" radius="xl">
                <CardHeader className="items-center text-center">
                  <Badge variant="tint" color="primary" size="xs">
                    chromatic
                  </Badge>
                  <CardTitle>Chromatic Relief</CardTitle>
                  <CardDescription>
                    Theme accent specular rims paired with dynamic token
                    lookups.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center py-4">
                  <FluidLiquidToggle
                    variant="chromatic"
                    accent="primary"
                    size="lg"
                    aria-label="Chromatic comparison toggle"
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </Stage>
      </div>
    </div>
  ),
});
