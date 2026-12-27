import { Bell, Radio } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Section, Stage } from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { PulsatingButton } from "../../effects/pulsating-button";

const COLOR_ROLES = [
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

type ColorRole = (typeof COLOR_ROLES)[number];

const ROLE_TOKEN: Record<ColorRole, string> = {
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

const SEMANTIC_VARIANTS = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
  "outline",
  "subtle",
] as const;

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const DISTANCES = ["6px", "10px", "16px"] as const;
const DURATIONS = ["1s", "1.5s", "2.5s"] as const;

const meta = preview.meta({
  ...title("primitives", "button", "Effects", "pulsating-button"),
  component: PulsatingButton,
  tags: ["autodocs"],
  args: {
    children: "Go live",
    variant: "primary",
    pulseVariant: "pulse",
    pulseColor: "var(--primary)",
    pulseDuration: "1.5s",
    pulseDistance: "10px",
    size: "md",
    isLoading: false,
    disabled: false,
  },
  argTypes: {
    children: { control: "text" },
    variant: {
      control: "select",
      options: SEMANTIC_VARIANTS,
    },
    pulseVariant: {
      control: "inline-radio",
      options: ["pulse", "ripple"],
    },
    pulseColor: { control: "text" },
    pulseDuration: { control: "text" },
    pulseDistance: { control: "text" },
    size: {
      control: "select",
      options: SIZES,
    },
    isLoading: { control: "boolean" },
    disabled: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="PulsatingButton"
      title="Interactive Playground"
      description="Switch between aura and ripple box-shadow pulse rings, tune pulseColor, pulseDuration, pulseDistance, variant, size, and lifecycle states."
      specs={["box-shadow ring", "pulseDistance 10px", "aura / ripple"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <PulsatingButton
        {...args}
        leftIcon={<Radio aria-hidden="true" className="size-4" />}
      />
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Modes"
        subtitle="Aura vs. Ripple"
        title="Radiating Aura vs. Echoing Ripple Ring"
        description="Both modes animate a smooth registered box-shadow spread ring and automatically pause under prefers-reduced-motion."
        specs={["pulseVariant='pulse'", "pulseVariant='ripple'", "@property"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="flex flex-wrap items-center justify-center gap-8 py-4">
          <div className="flex flex-col items-center gap-3">
            <PulsatingButton
              pulseVariant="pulse"
              leftIcon={<Bell aria-hidden="true" className="size-4" />}
            >
              Aura wave
            </PulsatingButton>
            <Typography
              as="span"
              className="text-foreground-muted font-mono text-xs"
            >
              pulseVariant=&quot;pulse&quot;
            </Typography>
          </div>
          <div className="flex flex-col items-center gap-3">
            <PulsatingButton
              pulseVariant="ripple"
              variant="secondary"
              pulseColor="var(--secondary-ink)"
              leftIcon={<Radio aria-hidden="true" className="size-4" />}
            >
              Echo ring
            </PulsatingButton>
            <Typography
              as="span"
              className="text-foreground-muted font-mono text-xs"
            >
              pulseVariant=&quot;ripple&quot;
            </Typography>
          </div>
        </div>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="Aura mode"
        title="All 17 Color Roles (Aura)"
        description="Soft expanding box-shadow aura tinted across every semantic and categorical token."
        specs={["17 roles", "pulseVariant='pulse'"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardContent className="flex flex-wrap items-center justify-center gap-6 py-8">
            {COLOR_ROLES.map((role) => (
              <div key={role} className="flex flex-col items-center gap-2">
                <PulsatingButton
                  variant="outline"
                  pulseVariant="pulse"
                  pulseColor={ROLE_TOKEN[role]}
                  size="sm"
                >
                  {role}
                </PulsatingButton>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {role}
                </Typography>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="Ripple mode"
        title="All 17 Color Roles (Ripple)"
        description="Scale-echo box-shadow ring expanding outward across every semantic and categorical token."
        specs={["17 roles", "pulseVariant='ripple'"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardContent className="flex flex-wrap items-center justify-center gap-6 py-8">
            {COLOR_ROLES.map((role) => (
              <div key={role} className="flex flex-col items-center gap-2">
                <PulsatingButton
                  variant="subtle"
                  pulseVariant="ripple"
                  pulseColor={ROLE_TOKEN[role]}
                  size="sm"
                >
                  {role}
                </PulsatingButton>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {role}
                </Typography>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Motion"
        subtitle="Distance & duration"
        title="Expansion Distance & Duration Ladder"
        description="Control pulse reach via pulseDistance and cadence via pulseDuration with zero class-level CSS overrides."
        specs={["6px / 10px / 16px", "1s / 1.5s / 2.5s"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardContent className="py-8">
            <Matrix columns={2}>
              <Section
                title="Pulse Distance"
                description="Spread radius of the expanding box-shadow ring."
              >
                <div className="flex flex-wrap items-center gap-6">
                  {DISTANCES.map((distance) => (
                    <PulsatingButton
                      key={distance}
                      pulseColor="var(--info)"
                      pulseDistance={distance}
                      size="sm"
                    >
                      {distance}
                    </PulsatingButton>
                  ))}
                </div>
              </Section>

              <Section
                title="Pulse Duration"
                description="Animation cycle duration from urgent to calm."
              >
                <div className="flex flex-wrap items-center gap-6">
                  {DURATIONS.map((duration) => (
                    <PulsatingButton
                      key={duration}
                      pulseColor="var(--success)"
                      pulseDuration={duration}
                      size="sm"
                    >
                      {duration}
                    </PulsatingButton>
                  ))}
                </div>
              </Section>
            </Matrix>
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="States & Sizes"
        subtitle="Variants, sizes & lifecycle"
        title="Semantic Variants, Sizes, Loading & Disabled"
        description="Disabled buttons completely suppress the radiating pulse layer while loading buttons keep aria-busy and display a spinner."
        specs={["xs–xl", "variants", "isLoading", "disabled"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto grid w-full max-w-5xl gap-5">
          <Card>
            <CardHeader>
              <CardTitle>Semantic Variants</CardTitle>
              <CardDescription>
                Pair matching pulseColor tokens with solid, outlined, or subtle
                button variants.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-center gap-5 py-6">
              <PulsatingButton
                variant="primary"
                pulseColor="var(--primary)"
                size="sm"
              >
                Primary
              </PulsatingButton>
              <PulsatingButton
                variant="secondary"
                pulseColor="var(--secondary-ink)"
                size="sm"
              >
                Secondary
              </PulsatingButton>
              <PulsatingButton
                variant="success"
                pulseColor="var(--success)"
                size="sm"
              >
                Success
              </PulsatingButton>
              <PulsatingButton
                variant="warning"
                pulseColor="var(--warning)"
                size="sm"
              >
                Warning
              </PulsatingButton>
              <PulsatingButton
                variant="info"
                pulseColor="var(--info)"
                size="sm"
              >
                Info
              </PulsatingButton>
              <PulsatingButton
                variant="destructive"
                pulseColor="var(--destructive)"
                size="sm"
              >
                Destructive
              </PulsatingButton>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Size Ladder & Lifecycle</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-center gap-5 py-6">
              {SIZES.map((size) => (
                <PulsatingButton key={size} size={size}>
                  {size.toUpperCase()}
                </PulsatingButton>
              ))}
              <PulsatingButton isLoading loadingText="Polling..." size="sm" />
              <PulsatingButton disabled size="sm">
                Disabled
              </PulsatingButton>
            </CardContent>
          </Card>
        </div>
      </Stage>
    </div>
  ),
});
