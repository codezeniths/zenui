import type { CSSProperties } from "react";
import { Radio } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import preview from "#.storybook/preview";
import { Stage } from "#storybook/kit";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import type { ButtonVariant } from "../../button.variants";
import { PulsatingButton } from "../../effects/pulsating-button";

const SEMANTIC_ROLES = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
] as const;

const CATEGORICAL_ROLES = [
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

const COLOR_ROLES = [...SEMANTIC_ROLES, ...CATEGORICAL_ROLES] as const;

type ColorRole = (typeof COLOR_ROLES)[number];
type SemanticRole = (typeof SEMANTIC_ROLES)[number];

const SEMANTIC_ROLE_SET = new Set<string>(SEMANTIC_ROLES);

function isSemanticRole(role: ColorRole): role is SemanticRole {
  return SEMANTIC_ROLE_SET.has(role);
}

const ROLE_PULSE_COLOR: Record<ColorRole, string> = {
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

function getSolidProps(role: ColorRole): {
  variant: ButtonVariant;
  style?: CSSProperties;
} {
  if (isSemanticRole(role)) {
    return { variant: role };
  }
  return {
    variant: "primary",
    style: {
      background: `var(--${role})`,
      color: `var(--${role}-foreground)`,
      borderColor: "transparent",
    },
  };
}

function getTintedProps(role: ColorRole): {
  variant: ButtonVariant;
  style?: CSSProperties;
} {
  if (isSemanticRole(role)) {
    return { variant: `${role}-tint` as ButtonVariant };
  }
  return {
    variant: "primary-tint",
    style: {
      background: `var(--${role}-subtle)`,
      color: `var(--${role}-ink)`,
      borderColor: `color-mix(in oklab, var(--${role}) 30%, transparent)`,
    },
  };
}

const SEMANTIC_VARIANTS = [
  "primary",
  "primary-tint",
  "secondary",
  "secondary-tint",
  "success",
  "success-tint",
  "warning",
  "warning-tint",
  "info",
  "info-tint",
  "destructive",
  "destructive-tint",
  "outline",
  "subtle",
] as const;

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;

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
        category="Solid"
        subtitle="17 color roles"
        title="Solid Variants (All 17 Color Roles)"
        description="Each button uses its role's solid fill and matching foreground ink paired with a pulse ring matched to the same color role."
        specs={["17 roles", "solid fill", "matched pulseColor"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>Solid Fill + Matching Pulse</CardTitle>
            <CardDescription>
              Semantic roles use built-in solid Button variants; categorical
              roles map to their semantic solid and foreground tokens.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-6 py-8">
            {COLOR_ROLES.map((role) => {
              const { variant, style } = getSolidProps(role);
              return (
                <div key={role} className="flex flex-col items-center gap-2">
                  <PulsatingButton
                    variant={variant}
                    style={style}
                    pulseColor={ROLE_PULSE_COLOR[role]}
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
              );
            })}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Tinted"
        subtitle="17 color roles"
        title="Tinted Variants (All 17 Color Roles)"
        description="Each button uses its role's subtle tinted surface, high-contrast ink, and soft role-matched border with a pulse ring matched to the same color role."
        specs={["17 roles", "tinted surface", "matched pulseColor"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>Tinted Fill + Matching Pulse</CardTitle>
            <CardDescription>
              Semantic roles use built-in tinted Button variants; categorical
              roles map to their subtle, ink, and tinted border tokens.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-6 py-8">
            {COLOR_ROLES.map((role) => {
              const { variant, style } = getTintedProps(role);
              return (
                <div key={role} className="flex flex-col items-center gap-2">
                  <PulsatingButton
                    variant={variant}
                    style={style}
                    pulseColor={ROLE_PULSE_COLOR[role]}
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
              );
            })}
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
});
