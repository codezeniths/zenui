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

import { InteractiveHoverButton } from "../../effects/interactive-hover-button";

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

const ROLE_TOKENS: Record<
  ColorRole,
  {
    dotColor: string;
    hoverColor: string;
    hoverTextColor: string;
  }
> = {
  primary: {
    dotColor: "var(--primary)",
    hoverColor: "var(--primary)",
    hoverTextColor: "var(--primary-foreground)",
  },
  secondary: {
    dotColor: "var(--secondary-ink)",
    hoverColor: "var(--secondary-ink)",
    hoverTextColor: "var(--background)",
  },
  success: {
    dotColor: "var(--success)",
    hoverColor: "var(--success)",
    hoverTextColor: "var(--success-foreground)",
  },
  warning: {
    dotColor: "var(--warning)",
    hoverColor: "var(--warning)",
    hoverTextColor: "var(--warning-foreground)",
  },
  info: {
    dotColor: "var(--info)",
    hoverColor: "var(--info)",
    hoverTextColor: "var(--info-foreground)",
  },
  destructive: {
    dotColor: "var(--destructive)",
    hoverColor: "var(--destructive)",
    hoverTextColor: "var(--destructive-foreground)",
  },
  rose: {
    dotColor: "var(--rose)",
    hoverColor: "var(--rose)",
    hoverTextColor: "var(--rose-foreground)",
  },
  orange: {
    dotColor: "var(--orange)",
    hoverColor: "var(--orange)",
    hoverTextColor: "var(--orange-foreground)",
  },
  amber: {
    dotColor: "var(--amber)",
    hoverColor: "var(--amber)",
    hoverTextColor: "var(--amber-foreground)",
  },
  gold: {
    dotColor: "var(--gold)",
    hoverColor: "var(--gold)",
    hoverTextColor: "var(--gold-foreground)",
  },
  olive: {
    dotColor: "var(--olive)",
    hoverColor: "var(--olive)",
    hoverTextColor: "var(--olive-foreground)",
  },
  emerald: {
    dotColor: "var(--emerald)",
    hoverColor: "var(--emerald)",
    hoverTextColor: "var(--emerald-foreground)",
  },
  teal: {
    dotColor: "var(--teal)",
    hoverColor: "var(--teal)",
    hoverTextColor: "var(--teal-foreground)",
  },
  cyan: {
    dotColor: "var(--cyan)",
    hoverColor: "var(--cyan)",
    hoverTextColor: "var(--cyan-foreground)",
  },
  indigo: {
    dotColor: "var(--indigo)",
    hoverColor: "var(--indigo)",
    hoverTextColor: "var(--indigo-foreground)",
  },
  violet: {
    dotColor: "var(--violet)",
    hoverColor: "var(--violet)",
    hoverTextColor: "var(--violet-foreground)",
  },
  fuchsia: {
    dotColor: "var(--fuchsia)",
    hoverColor: "var(--fuchsia)",
    hoverTextColor: "var(--fuchsia-foreground)",
  },
};

function makeRoleBorder(role: ColorRole): string {
  const token = ROLE_TOKENS[role].dotColor;
  const weight = role === "secondary" ? 25 : 30;
  return `color-mix(in oklab, ${token} ${weight}%, transparent)`;
}

const VARIANTS = [
  "subtle",
  "outline",
  "ghost",
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
] as const;

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const RADII = ["full", "default", "sm", "xs", "none"] as const;

const meta = preview.meta({
  ...title("primitives", "button", "Effects", "interactive-hover-button"),
  component: InteractiveHoverButton,
  tags: ["autodocs"],
  args: {
    children: "Continue",
    variant: "subtle",
    size: "md",
    radius: "full",
    isLoading: false,
    disabled: false,
  },
  argTypes: {
    children: { control: "text" },
    variant: {
      control: "select",
      options: VARIANTS,
    },
    size: {
      control: "select",
      options: SIZES,
    },
    radius: {
      control: "select",
      options: RADII,
    },
    dotColor: { control: "text" },
    hoverColor: { control: "text" },
    textColor: { control: "text" },
    hoverTextColor: { control: "text" },
    isLoading: { control: "boolean" },
    disabled: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="InteractiveHoverButton"
      title="Interactive Playground"
      description="Hover or focus the button to expand the clipped flood reveal and slide in the trailing action label and arrow."
      specs={["clip-path flood", "focus-visible", "reduced motion"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <InteractiveHoverButton {...args} />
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
        subtitle="Dot-flood & arrow slide"
        title="Default Hover Flood Reveal"
        description="Neutral resting buttons where only the indicator dot hints at the accent color; hovering or focusing floods the surface with solid color and slides in the arrow."
        specs={["hover flood", "arrow reveal", "token-driven"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <InteractiveHoverButton>Continue</InteractiveHoverButton>
          <InteractiveHoverButton variant="outline">
            Read docs
          </InteractiveHoverButton>
          <InteractiveHoverButton variant="ghost">
            Learn more
          </InteractiveHoverButton>
        </div>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="Color Roles — Dot at Rest, Solid Flood on Hover"
        description="Buttons stay neutral at rest with no solid role background fill. Only the indicator dot carries each color role until hover expands it into a full solid fill."
        specs={["17 roles", "neutral resting", "solid hover flood"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto grid w-full max-w-5xl gap-5">
          <Card>
            <CardHeader>
              <CardTitle>Outline Resting Surface</CardTitle>
              <CardDescription>
                Transparent interior with a subtle border; only the dot shows
                the role color until hover fills the button.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
              {COLOR_ROLES.map((role) => (
                <div key={role} className="flex flex-col items-center gap-2">
                  <InteractiveHoverButton
                    variant="outline"
                    size="sm"
                    dotColor={ROLE_TOKENS[role].dotColor}
                    hoverColor={ROLE_TOKENS[role].hoverColor}
                    hoverTextColor={ROLE_TOKENS[role].hoverTextColor}
                    style={{ borderColor: makeRoleBorder(role) }}
                  >
                    {role}
                  </InteractiveHoverButton>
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

          <Card>
            <CardHeader>
              <CardTitle>Subtle Resting Surface</CardTitle>
              <CardDescription>
                Default neutral button surface with colored indicator dots that
                flood to full solid color on hover.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
              {COLOR_ROLES.map((role) => (
                <div key={role} className="flex flex-col items-center gap-2">
                  <InteractiveHoverButton
                    variant="subtle"
                    size="sm"
                    dotColor={ROLE_TOKENS[role].dotColor}
                    hoverColor={ROLE_TOKENS[role].hoverColor}
                    hoverTextColor={ROLE_TOKENS[role].hoverTextColor}
                  >
                    {role}
                  </InteractiveHoverButton>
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
        </div>
      </Stage>

      <Stage
        category="States"
        subtitle="Radii & lifecycle"
        title="Border Radii & Lifecycle States"
        description="Full support for base Button radius tokens plus loading and disabled states."
        specs={["full / default / sm / xs / none", "isLoading", "disabled"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>Radius Options & Lifecycle States</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-4 py-5">
            {RADII.map((radius) => (
              <InteractiveHoverButton
                key={radius}
                variant="outline"
                radius={radius}
                size="sm"
              >
                {radius}
              </InteractiveHoverButton>
            ))}
            <InteractiveHoverButton
              isLoading
              loadingText="Sending..."
              size="sm"
            />
            <InteractiveHoverButton disabled size="sm">
              Disabled
            </InteractiveHoverButton>
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
});
