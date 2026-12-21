import { Compass, Layers, Search } from "lucide-react";
import { useState } from "react";

import {
  Nav,
  NavActions,
  NavBrand,
  NavContent,
  NavItem,
  type NavVariantProps,
} from "../index";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

type NavVariant = NonNullable<NavVariantProps["variant"]>;

const DESTINATIONS = [
  { id: "overview", label: "Overview", copy: "Summary and recent updates." },
  { id: "projects", label: "Projects", copy: "Active workspaces and folders." },
  { id: "docs", label: "Docs", copy: "Guides, conventions, and API notes." },
  { id: "pricing", label: "Pricing", copy: "Simple plan tiers and limits." },
] as const;

function NavVariantPreview({
  variant,
  itemVariant = "default",
  brand,
}: {
  variant: NavVariant;
  itemVariant?: "default" | "pill" | "subtle";
  brand: string;
}) {
  const [active, setActive] = useState("overview");
  const current = DESTINATIONS.find((d) => d.id === active) ?? DESTINATIONS[0];

  return (
    <div className="border-line bg-section flex min-h-48 w-full flex-col justify-between gap-6 rounded-2xl border p-6">
      <div
        className={variant === "floating" ? "flex justify-center" : "w-full"}
      >
        <Nav
          variant={variant}
          className={variant === "floating" ? undefined : "rounded-xl px-5"}
        >
          <NavBrand>
            <div className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-lg">
              {variant === "floating" ? (
                <Compass aria-hidden="true" className="size-4" />
              ) : (
                <Layers aria-hidden="true" className="size-4" />
              )}
            </div>
            <Typography as="span" className="text-sm font-semibold">
              {brand}
            </Typography>
          </NavBrand>

          <NavContent className={variant === "floating" ? "mx-4" : undefined}>
            {DESTINATIONS.map((dest) => (
              <NavItem
                key={dest.id}
                variant={itemVariant}
                active={active === dest.id}
                onClick={() => setActive(dest.id)}
              >
                {dest.label}
              </NavItem>
            ))}
          </NavContent>

          <NavActions>
            {variant === "floating" ? (
              <Button
                variant="ghost"
                size="icon-sm"
                className="rounded-full"
                aria-label="Search"
              >
                <Search aria-hidden="true" className="size-3.5" />
              </Button>
            ) : (
              <>
                <Button variant="ghost" size="sm">
                  Sign in
                </Button>
                <Button variant="primary" size="sm">
                  Get started
                </Button>
              </>
            )}
          </NavActions>
        </Nav>
      </div>

      <div className="border-line bg-card rounded-xl border px-5 py-4">
        <Typography
          variant="caption"
          className="text-primary-ink font-mono tracking-wider uppercase"
        >
          Active view: /{current.id}
        </Typography>
        <Typography
          variant="subtext"
          className="text-card-foreground-muted mt-0.5 block"
        >
          {current.copy}
        </Typography>
      </div>
    </div>
  );
}

const meta = preview.meta({
  ...title("navigation", "nav", "Base"),
  component: Nav,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Default header bar"
      title="Nav playground"
      description="Semantic header bar composing NavBrand, NavContent, NavItem, and NavActions with interactive active route state."
      specs={["default", "floating", "bordered", "minimal"]}
      surface="ambient"
      align="stretch"
      height="medium"
    >
      <NavVariantPreview variant="default" brand="Acme" />
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <Stage
        category="Variants"
        subtitle="Default bar"
        title="Default Nav Bar"
        description="Full-width background surface with bottom divider and default inset active item highlight."
        specs={["variant='default'", "NavItem variant='default'"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <NavVariantPreview variant="default" brand="Acme" />
      </Stage>

      <Stage
        category="Variants"
        subtitle="Floating capsule"
        title="Floating Island Nav"
        description="Centered rounded-2xl popover capsule paired with pill-style active navigation triggers."
        specs={["variant='floating'", "NavItem variant='pill'"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <NavVariantPreview
          variant="floating"
          itemVariant="pill"
          brand="Studio"
        />
      </Stage>

      <Stage
        category="Variants"
        subtitle="Bordered card surface"
        title="Bordered Nav Bar"
        description="Elevated card-surface navigation header suited for dashboard shells and app toolbars."
        specs={["variant='bordered'", "NavItem variant='subtle'"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <NavVariantPreview
          variant="bordered"
          itemVariant="subtle"
          brand="Workspace"
        />
      </Stage>

      <Stage
        category="Variants"
        subtitle="Minimal transparent"
        title="Minimal Nav Bar"
        description="Transparent frameless bar inheriting whatever canvas sits behind it with a clean bottom rule."
        specs={["variant='minimal'", "NavItem variant='default'"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <NavVariantPreview variant="minimal" brand="Docs" />
      </Stage>
    </div>
  ),
});
