import { Link, Outlet, useLocation, useNavigate } from "react-router";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@codezeniths/zenui/sheet";
import { useState } from "react";

import { Button } from "@codezeniths/zenui/button";
import { Container } from "@codezeniths/zenui/container";
import { Menu } from "lucide-react";
import { ScrollArea } from "@codezeniths/zenui/scrollable";
import { SplitNav } from "@codezeniths/zenui/nav/split-nav";
import { ThemeToggler } from "@codezeniths/zenui/theme-toggler";
import { Typography } from "@codezeniths/zenui/typography";

import { BRAND_NAME, BrandLogo } from "@/brand";
import { DOCS_TREE } from "@/data/mock-world";
import { ThemePicker } from "@/app/theme-sync";

const DOCS_NAV_ITEMS = [
  { name: "Docs", href: "/docs" },
  { name: "Quickstart", href: "/docs/postgres-quickstart" },
  { name: "Pricing", href: "/pricing" },
  { name: "Status", href: "/status" },
  { name: "Console", href: "/app" },
];

function DocsTree({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className="space-y-6" aria-label="Documentation sections">
      {DOCS_TREE.map((group) => (
        <div key={group.heading} className="space-y-1.5">
          <Typography
            as="p"
            variant="caption"
            color="muted"
            weight="semibold"
            transform="uppercase"
            className="px-2 tracking-wider"
          >
            {group.heading}
          </Typography>
          <div className="flex flex-col gap-0.5">
            {group.items.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "bg-primary-subtle text-primary-ink rounded-md px-2 py-1.5 text-sm font-medium transition-colors"
                      : "text-foreground-muted hover:bg-highlight hover:text-foreground rounded-md px-2 py-1.5 text-sm transition-colors"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

export function DocsShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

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
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon-sm"
                    className="lg:hidden"
                    aria-label="Open documentation menu"
                  >
                    <Menu className="size-4" aria-hidden="true" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" size="sm">
                  <SheetHeader>
                    <SheetTitle>Documentation</SheetTitle>
                  </SheetHeader>
                  <SheetBody>
                    <DocsTree
                      pathname={location.pathname}
                      onNavigate={() => setMobileOpen(false)}
                    />
                  </SheetBody>
                </SheetContent>
              </Sheet>

              <Link
                to="/"
                aria-label={`${BRAND_NAME} home`}
                className="focus-visible:outline-halo inline-flex items-center gap-2 rounded-md focus-visible:outline-2"
              >
                <BrandLogo
                  variant="horizontal"
                  className="h-7 w-auto"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="hidden md:block">
              <SplitNav
                items={DOCS_NAV_ITEMS}
                value={location.pathname}
                compact={false}
                ariaLabel="Documentation navigation"
                onSelect={(href) => {
                  void navigate(href);
                }}
              />
            </div>

            <div className="flex items-center gap-2">
              <ThemePicker compact />
              <ThemeToggler size="sm" aria-label="Toggle color mode" />
            </div>
          </div>
        </Container>
      </header>

      <Container
        size="full"
        gutter="default"
        align="center"
        containerQuery={false}
        className="flex-1"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 py-10 lg:grid-cols-[220px_minmax(0,1fr)_200px]">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <ScrollArea className="max-h-[calc(100vh-8rem)] pr-2">
                <DocsTree pathname={location.pathname} />
              </ScrollArea>
            </div>
          </aside>

          <main className="min-w-0">
            <Container
              size="prose"
              gutter="none"
              align="start"
              containerQuery={false}
            >
              <Outlet />
            </Container>
          </main>

          <aside className="hidden lg:block">
            <div className="border-line sticky top-24 space-y-2 border-l pl-4">
              <Typography
                as="p"
                variant="fineprint"
                color="muted"
                weight="semibold"
                transform="uppercase"
                className="tracking-wider"
              >
                On this page
              </Typography>
              <div className="flex flex-col gap-1.5">
                {["Overview", "Setup", "Examples", "Next steps"].map((label) => (
                  <a
                    key={label}
                    href={`#${label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-foreground-muted hover:text-foreground text-xs transition-colors"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
