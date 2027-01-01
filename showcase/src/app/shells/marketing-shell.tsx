import { lazy, Suspense, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@codezeniths/zenui/navigation-menu";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@codezeniths/zenui/sheet";

import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { Container } from "@codezeniths/zenui/container";
import { Grid } from "@codezeniths/zenui/grid";
import { Menu } from "lucide-react";
import { MorphicNav } from "@codezeniths/zenui/nav/morphic-nav";
import { Separator } from "@codezeniths/zenui/separator";
import { ThemeToggler } from "@codezeniths/zenui/theme-toggler";
import { Typography } from "@codezeniths/zenui/typography";

import { BRAND_NAME, BRAND_TAGLINE, BrandLogo } from "@/brand";
import {
  type ServiceGroup,
  SERVICES_BY_GROUP,
} from "@/data/mock-world";
import { ThemePicker } from "@/app/theme-sync";

const FluidThemeToggle = lazy(() =>
  import("@codezeniths/zenui/theme-toggler/fluid-theme-toggle").then((m) => ({
    default: m.FluidThemeToggle,
  })),
);

const GROUPS: readonly ServiceGroup[] = [
  "Data",
  "Compute",
  "Delivery",
  "Network",
];

const NAV_ITEMS = [
  { name: "Pricing", href: "/pricing" },
  { name: "Docs", href: "/docs" },
  { name: "Status", href: "/status" },
  { name: "Sign in", href: "/sign-in" },
];

export function MarketingShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const activePath =
    NAV_ITEMS.find((item) => location.pathname.startsWith(item.href))?.href ??
    location.pathname;

  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <header className="border-line bg-background/90 z-header sticky top-0 border-b backdrop-blur-md">
        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
        >
          <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Link
                to="/"
                aria-label={`${BRAND_NAME} home`}
                className="focus-visible:outline-halo inline-flex items-center gap-2 rounded-lg focus-visible:outline-2"
              >
                <BrandLogo
                  variant="horizontal"
                  className="h-7 w-auto shrink-0 sm:h-8"
                  aria-hidden="true"
                />
              </Link>

              {/* Radix NavigationMenu sits as a sibling to MorphicNav (MorphicNav has no dropdown slot). */}
              <div className="hidden lg:block">
                <NavigationMenu>
                  <NavigationMenuList>
                    <NavigationMenuItem>
                      <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                      <NavigationMenuContent className="p-4 md:w-[680px]">
                        <Grid cols={2} gap="md">
                          {GROUPS.map((group) => (
                            <div key={group} className="space-y-2">
                              <Typography
                                as="p"
                                variant="caption"
                                color="muted"
                                transform="uppercase"
                                weight="semibold"
                                className="px-2 tracking-wider"
                              >
                                {group}
                              </Typography>
                              <div className="flex flex-col gap-1">
                                {SERVICES_BY_GROUP[group].map((svc) => (
                                  <NavigationMenuLink key={svc.id} asChild>
                                    <Link
                                      to={svc.route}
                                      className="hover:bg-highlight flex flex-col gap-0.5 rounded-lg px-2.5 py-2 transition-colors"
                                    >
                                      <div className="flex items-center gap-2">
                                        <Badge
                                          variant="tint"
                                          color={svc.accent}
                                          dot
                                          className="h-4 px-1.5"
                                        >
                                          {svc.shortName}
                                        </Badge>
                                        <Typography
                                          as="span"
                                          variant="fineprint"
                                          family="mono"
                                          color="muted"
                                        >
                                          {svc.latencyLabel}
                                        </Typography>
                                      </div>
                                      <Typography
                                        as="span"
                                        variant="caption"
                                        color="muted"
                                      >
                                        {svc.tagline}
                                      </Typography>
                                    </Link>
                                  </NavigationMenuLink>
                                ))}
                              </div>
                            </div>
                          ))}
                        </Grid>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  </NavigationMenuList>
                </NavigationMenu>
              </div>
            </div>

            <div className="hidden lg:flex lg:items-center">
              <MorphicNav
                items={NAV_ITEMS}
                value={activePath}
                compact={false}
                ariaLabel="Primary navigation"
                onSelect={(href) => {
                  void navigate(href);
                }}
              />
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <ThemePicker compact />
              <div className="hidden sm:inline-flex">
                <Suspense
                  fallback={
                    <ThemeToggler size="sm" aria-label="Toggle color mode" />
                  }
                >
                  <FluidThemeToggle size="xs" aria-label="Toggle color mode" />
                </Suspense>
              </div>
              <div className="inline-flex sm:hidden">
                <ThemeToggler size="sm" aria-label="Toggle color mode" />
              </div>
              <Button asChild size="sm" variant="primary" className="hidden sm:inline-flex">
                <Link to="/app">Console</Link>
              </Button>

              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon-sm"
                    className="lg:hidden"
                    aria-label="Open navigation menu"
                  >
                    <Menu className="size-4" aria-hidden="true" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" size="sm">
                  <SheetHeader>
                    <SheetTitle>{BRAND_NAME}</SheetTitle>
                  </SheetHeader>
                  <SheetBody className="space-y-6">
                    <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                      {NAV_ITEMS.map((item) => (
                        <Button
                          key={item.href}
                          asChild
                          variant="ghost"
                          className="justify-start"
                          onClick={() => setMobileOpen(false)}
                        >
                          <Link to={item.href}>{item.name}</Link>
                        </Button>
                      ))}
                      <Button
                        asChild
                        variant="primary"
                        className="mt-2 justify-center"
                        onClick={() => setMobileOpen(false)}
                      >
                        <Link to="/app">Open console</Link>
                      </Button>
                    </nav>
                    <Separator />
                    <div className="space-y-4">
                      {GROUPS.map((group) => (
                        <div key={group} className="space-y-1.5">
                          <Typography
                            as="p"
                            variant="caption"
                            color="muted"
                            weight="semibold"
                            transform="uppercase"
                            className="px-2 tracking-wider"
                          >
                            {group}
                          </Typography>
                          <div className="flex flex-col gap-0.5">
                            {SERVICES_BY_GROUP[group].map((svc) => (
                              <Button
                                key={svc.id}
                                asChild
                                variant="ghost"
                                size="sm"
                                className="justify-start"
                                onClick={() => setMobileOpen(false)}
                              >
                                <Link to={svc.route}>{svc.name}</Link>
                              </Button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </SheetBody>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </Container>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-line bg-section text-section-foreground border-t">
        <Container
          size="full"
          gutter="default"
          paddingY="compact"
          align="center"
          containerQuery={false}
        >
          <div className="mx-auto w-full max-w-7xl py-8">
            <Grid cols="none" gap="lg" className="grid-cols-2 md:grid-cols-5">
              <div className="col-span-2 space-y-3 md:col-span-1">
                <BrandLogo
                  variant="horizontal"
                  className="h-7 w-auto"
                  aria-hidden="true"
                />
                <Typography as="p" variant="caption" color="muted">
                  {BRAND_TAGLINE}.
                </Typography>
              </div>
              <div className="space-y-2.5">
                <Typography as="p" variant="label">
                  Data
                </Typography>
                <div className="flex flex-col gap-1.5">
                  {SERVICES_BY_GROUP.Data.map((s) => (
                    <Link
                      key={s.id}
                      to={s.route}
                      className="text-section-foreground-muted hover:text-section-foreground text-sm transition-colors"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="space-y-2.5">
                <Typography as="p" variant="label">
                  Compute
                </Typography>
                <div className="flex flex-col gap-1.5">
                  {SERVICES_BY_GROUP.Compute.map((s) => (
                    <Link
                      key={s.id}
                      to={s.route}
                      className="text-section-foreground-muted hover:text-section-foreground text-sm transition-colors"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="space-y-2.5">
                <Typography as="p" variant="label">
                  Platform
                </Typography>
                <div className="flex flex-col gap-1.5">
                  {[...SERVICES_BY_GROUP.Delivery, ...SERVICES_BY_GROUP.Network].map(
                    (s) => (
                      <Link
                        key={s.id}
                        to={s.route}
                        className="text-section-foreground-muted hover:text-section-foreground text-sm transition-colors"
                      >
                        {s.name}
                      </Link>
                    ),
                  )}
                </div>
              </div>
              <div className="space-y-2.5">
                <Typography as="p" variant="label">
                  Company
                </Typography>
                <div className="flex flex-col gap-1.5">
                  {(
                    [
                      ["Pricing", "/pricing"],
                      ["Launch Week", "/launch"],
                      ["Changelog", "/changelog"],
                      ["Customers", "/customers"],
                      ["About", "/about"],
                      ["Status", "/status"],
                      ["Docs", "/docs"],
                    ] as const
                  ).map(([label, href]) => (
                    <Link
                      key={href}
                      to={href}
                      className="text-section-foreground-muted hover:text-section-foreground text-sm transition-colors"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            </Grid>
            <Separator className="my-8" />
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Typography as="p" variant="caption" color="muted">
                {BRAND_NAME} · All metrics and accounts are simulated mock data.
              </Typography>
              <Typography as="p" variant="fineprint" family="mono" color="muted">
                ap-south-1 · 99.99% uptime
              </Typography>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
