import {
  BookOpen,
  Boxes,
  Compass,
  FileText,
  Layers,
  Wrench,
} from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "../index";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

function MegaMenuHeader() {
  return (
    <div className="border-line bg-section min-h-72 w-full rounded-2xl border p-6">
      <div className="border-line bg-card z-header relative flex flex-wrap items-center justify-between gap-4 rounded-xl border px-4 py-2.5 sm:flex-nowrap">
        <div className="flex shrink-0 items-center gap-2.5">
          <div className="bg-primary-subtle text-primary-ink flex size-8 items-center justify-center rounded-lg">
            <Layers aria-hidden="true" className="size-4" />
          </div>
          <Typography as="span" className="text-sm font-semibold">
            Studio
          </Typography>
        </div>

        <NavigationMenu className="z-header relative flex items-center justify-center">
          <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
              <NavigationMenuTrigger>Components</NavigationMenuTrigger>
              <NavigationMenuContent>
                <Grid cols={2} gap="sm" className="w-96 p-3">
                  <NavigationMenuLink variant="card" href="#core">
                    <div className="flex items-center gap-2">
                      <Boxes
                        aria-hidden="true"
                        className="text-primary-ink size-4"
                      />
                      <Typography variant="label">Core</Typography>
                    </div>
                    <Typography variant="fineprint" color="muted">
                      Buttons, badges, cards, and typography.
                    </Typography>
                  </NavigationMenuLink>

                  <NavigationMenuLink variant="card" href="#inputs">
                    <div className="flex items-center gap-2">
                      <Wrench
                        aria-hidden="true"
                        className="text-primary-ink size-4"
                      />
                      <Typography variant="label">Inputs</Typography>
                    </div>
                    <Typography variant="fineprint" color="muted">
                      Fields, selects, pickers, and forms.
                    </Typography>
                  </NavigationMenuLink>
                </Grid>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
              <NavigationMenuContent>
                <Grid cols={1} gap="none" className="w-80 gap-1.5 p-3">
                  <NavigationMenuLink variant="card" href="#guides">
                    <div className="flex items-center gap-2">
                      <BookOpen
                        aria-hidden="true"
                        className="text-secondary-ink size-4"
                      />
                      <Typography variant="label">Authoring Guides</Typography>
                    </div>
                    <Typography variant="fineprint" color="muted">
                      Patterns for tokens, surfaces, and accessibility.
                    </Typography>
                  </NavigationMenuLink>
                  <NavigationMenuLink variant="card" href="#changelog">
                    <div className="flex items-center gap-2">
                      <FileText
                        aria-hidden="true"
                        className="text-secondary-ink size-4"
                      />
                      <Typography variant="label">Release Notes</Typography>
                    </div>
                    <Typography variant="fineprint" color="muted">
                      Recent updates and migration guidance.
                    </Typography>
                  </NavigationMenuLink>
                </Grid>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink variant="trigger" href="#tokens">
                Tokens
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>

          <NavigationMenuViewport align="center" />
        </NavigationMenu>

        <div className="flex shrink-0 items-center gap-2">
          <Button variant="ghost" size="sm">
            Docs
          </Button>
          <Button variant="primary" size="sm">
            Start
          </Button>
        </div>
      </div>
    </div>
  );
}

function GuidesHeader() {
  return (
    <div className="border-line bg-section min-h-64 w-full rounded-2xl border p-6">
      <div className="border-line bg-card z-header relative flex flex-wrap items-center justify-between gap-4 rounded-xl border px-4 py-2.5 sm:flex-nowrap">
        <div className="flex shrink-0 items-center gap-2.5">
          <div className="bg-inset text-foreground border-line flex size-8 items-center justify-center rounded-lg border">
            <Compass aria-hidden="true" className="size-4" />
          </div>
          <Typography as="span" className="text-sm font-semibold">
            Handbook
          </Typography>
        </div>

        <NavigationMenu className="z-header relative flex items-center justify-center">
          <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
              <NavigationMenuTrigger>Sections</NavigationMenuTrigger>
              <NavigationMenuContent>
                <Grid cols={1} gap="none" className="w-80 gap-1.5 p-3">
                  <NavigationMenuLink variant="card" href="#intro">
                    <Typography variant="label">Getting Started</Typography>
                    <Typography variant="fineprint" color="muted">
                      Install packages and load shared CSS tokens.
                    </Typography>
                  </NavigationMenuLink>
                  <NavigationMenuLink variant="card" href="#layout">
                    <Typography variant="label">Layout &amp; Grids</Typography>
                    <Typography variant="fineprint" color="muted">
                      Responsive containers and spacing rhythm.
                    </Typography>
                  </NavigationMenuLink>
                </Grid>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink variant="trigger" href="#faq">
                FAQ
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>

          <NavigationMenuViewport align="center" />
        </NavigationMenu>

        <Button variant="outline" size="sm">
          Feedback
        </Button>
      </div>
    </div>
  );
}

const meta = preview.meta({
  ...title("navigation", "navigation-menu", "Base"),
  component: NavigationMenu,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Dropdown navigation menu"
      title="NavigationMenu playground"
      description="Accessible dropdown navigation built on Radix UI NavigationMenu with animated viewport panels and card links."
      specs={["NavigationMenuViewport", "variant='card'", "keyboard traversal"]}
      surface="ambient"
      align="stretch"
      height="medium"
    >
      <MegaMenuHeader />
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <Stage
        category="Variants"
        subtitle="Two-column mega menu"
        title="Mega Menu Header"
        description="Multi-column card grid paired with a single-column resources panel inside a centered animated viewport."
        specs={["grid-cols-2", "align='center'", "bg-popover"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <MegaMenuHeader />
      </Stage>

      <Stage
        category="Variants"
        subtitle="Compact guides header"
        title="Documentation Header"
        description="Minimal navigation header with one dropdown section menu and a direct trigger link."
        specs={["compact panel", "NavigationMenuLink"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <GuidesHeader />
      </Stage>
    </div>
  ),
});
