import {
  Activity,
  Blocks,
  ChevronsUpDown,
  Cpu,
  CreditCard,
  Database,
  Globe,
  KeyRound,
  Layers,
  LayoutDashboard,
  Menu,
  Package,
  Plus,
  Rocket,
  Search,
  Settings,
  Users,
} from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@codezeniths/zenui/breadcrumb";
import {
  CommandPalette,
  type CommandPaletteItem,
} from "@codezeniths/zenui/command-menu/command-palette";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@codezeniths/zenui/dropdown-menu";
import { Kbd, Typography } from "@codezeniths/zenui/typography";
import { Link, Outlet, useLocation, useNavigate } from "react-router";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@codezeniths/zenui/sheet";
import { useEffect, useMemo, useState } from "react";

import type { ReactNode } from "react";

import { AccountMenu } from "@codezeniths/zenui/dropdown-menu/account-menu";
import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { ScrollArea } from "@codezeniths/zenui/scrollable";
import { Separator } from "@codezeniths/zenui/separator";
import { ThemeToggler } from "@codezeniths/zenui/theme-toggler";

import { BRAND_NAME, BrandLogo } from "@/brand";
import { CONSOLE_NAV, ORG, PROJECTS } from "@/data/mock-world";
import { ThemePicker } from "@/app/theme-sync";

const ICON_MAP: Record<string, ReactNode> = {
  "layout-dashboard": <LayoutDashboard className="size-4" aria-hidden="true" />,
  database: <Database className="size-4" aria-hidden="true" />,
  layers: <Layers className="size-4" aria-hidden="true" />,
  rocket: <Rocket className="size-4" aria-hidden="true" />,
  activity: <Activity className="size-4" aria-hidden="true" />,
  cpu: <Cpu className="size-4" aria-hidden="true" />,
  blocks: <Blocks className="size-4" aria-hidden="true" />,
  package: <Package className="size-4" aria-hidden="true" />,
  globe: <Globe className="size-4" aria-hidden="true" />,
  "key-round": <KeyRound className="size-4" aria-hidden="true" />,
  users: <Users className="size-4" aria-hidden="true" />,
  "credit-card": <CreditCard className="size-4" aria-hidden="true" />,
  settings: <Settings className="size-4" aria-hidden="true" />,
};

const ACCOUNTS = [
  {
    id: "acc_northwind",
    name: ORG.name,
    email: "aarav@northwindlabs.example",
    role: "Owner",
  },
  {
    id: "acc_sandbox",
    name: "Northwind Sandbox",
    email: "sandbox@northwindlabs.example",
    role: "Admin",
  },
];

function SidebarNav({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className="space-y-5 px-3 py-4" aria-label="Console navigation">
      {CONSOLE_NAV.map((section) => (
        <div key={section.heading} className="space-y-1">
          <Typography
            as="p"
            variant="fineprint"
            color="muted"
            weight="semibold"
            transform="uppercase"
            className="px-2.5 tracking-wider"
          >
            {section.heading}
          </Typography>
          <div className="flex flex-col gap-0.5">
            {section.items.map((item) => {
              const active =
                item.to === "/app"
                  ? pathname === "/app"
                  : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "bg-primary-subtle text-primary-ink flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors"
                      : "text-sidebar-foreground-muted hover:bg-highlight hover:text-sidebar-foreground flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors"
                  }
                >
                  {ICON_MAP[item.icon]}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

export function ConsoleShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [projectId, setProjectId] = useState(PROJECTS[0]!.id);
  const [accountId, setAccountId] = useState(ACCOUNTS[0]!.id);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentProject =
    PROJECTS.find((p) => p.id === projectId) ?? PROJECTS[0]!;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const commandItems = useMemo<CommandPaletteItem[]>(() => {
    const navItems = CONSOLE_NAV.flatMap((group) =>
      group.items.map((item) => ({
        id: `go-${item.to}`,
        label: item.label,
        category: group.heading,
        icon: ICON_MAP[item.icon],
        onSelect: () => {
          void navigate(item.to);
          setPaletteOpen(false);
        },
      })),
    );
    return [
      {
        id: "new-resource",
        label: "Create new resource",
        category: "Quick actions",
        shortcut: "N",
        icon: <Plus className="size-4" aria-hidden="true" />,
        onSelect: () => {
          void navigate("/app/new");
          setPaletteOpen(false);
        },
      },
      {
        id: "view-docs",
        label: "Open documentation",
        category: "Quick actions",
        onSelect: () => {
          void navigate("/docs");
          setPaletteOpen(false);
        },
      },
      ...navItems,
    ];
  }, [navigate]);

  const segments = location.pathname
    .replace(/^\/app\/?/, "")
    .split("/")
    .filter(Boolean);

  return (
    <div className="bg-background text-foreground flex min-h-screen">
      <aside className="border-line bg-sidebar text-sidebar-foreground hidden w-60 shrink-0 flex-col border-r md:flex">
        <div className="border-line flex h-14 items-center justify-between border-b px-4">
          <Link
            to="/"
            aria-label={`${BRAND_NAME} home`}
            className="focus-visible:outline-halo inline-flex items-center rounded-md focus-visible:outline-2"
          >
            <BrandLogo
              variant="horizontal"
              className="h-7 w-auto"
              aria-hidden="true"
            />
          </Link>
          <Badge variant="tint" color="info" className="font-mono">
            {currentProject.region}
          </Badge>
        </div>

        <ScrollArea className="flex-1">
          <SidebarNav pathname={location.pathname} />
        </ScrollArea>

        <div className="border-line border-t p-3">
          <Button
            asChild
            variant="primary"
            size="sm"
            className="w-full justify-center gap-2"
          >
            <Link to="/app/new">
              <Plus className="size-4" aria-hidden="true" />
              New resource
            </Link>
          </Button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-line bg-background z-header sticky top-0 flex h-14 items-center justify-between gap-3 border-b px-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon-sm"
                  className="md:hidden"
                  aria-label="Open console sidebar"
                >
                  <Menu className="size-4" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" size="sm" className="bg-sidebar p-0">
                <SheetHeader className="border-line border-b px-4 py-3">
                  <SheetTitle>{ORG.name}</SheetTitle>
                </SheetHeader>
                <SheetBody className="p-0">
                  <SidebarNav
                    pathname={location.pathname}
                    onNavigate={() => setMobileOpen(false)}
                  />
                </SheetBody>
              </SheetContent>
            </Sheet>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2 font-mono">
                  <span className="truncate">{currentProject.name}</span>
                  <ChevronsUpDown
                    className="text-foreground-muted size-3.5"
                    aria-hidden="true"
                  />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>{ORG.name}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {PROJECTS.map((project) => (
                  <DropdownMenuItem
                    key={project.id}
                    onSelect={() => setProjectId(project.id)}
                    className="flex items-center justify-between"
                  >
                    <span className="font-mono text-xs">{project.name}</span>
                    <Badge variant="tint" color={project.environment === "production" ? "success" : "secondary"}>
                      {project.environment}
                    </Badge>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Separator orientation="vertical" className="hidden h-5 sm:block" />

            <Breadcrumb className="hidden sm:block">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/app">Console</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                {segments.length === 0 ? (
                  <>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>Overview</BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                ) : (
                  segments.map((seg, idx) => {
                    const last = idx === segments.length - 1;
                    const label = seg.replace(/-/g, " ");
                    return (
                      <span key={`${seg}-${idx}`} className="contents">
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                          {last ? (
                            <BreadcrumbPage className="capitalize">
                              {label}
                            </BreadcrumbPage>
                          ) : (
                            <BreadcrumbLink asChild className="capitalize">
                              <Link to="/app">{label}</Link>
                            </BreadcrumbLink>
                          )}
                        </BreadcrumbItem>
                      </span>
                    );
                  })
                )}
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setPaletteOpen(true)}
              className="gap-2"
              aria-label="Open command menu"
            >
              <Search className="size-3.5 text-foreground-muted" aria-hidden="true" />
              <span className="hidden text-foreground-muted lg:inline">
                Jump to...
              </span>
              <Kbd className="hidden lg:inline-flex">⌘K</Kbd>
            </Button>
            <ThemePicker compact />
            <ThemeToggler size="sm" aria-label="Toggle color mode" />
            <div className="hidden sm:block">
              <AccountMenu
                accounts={ACCOUNTS}
                currentAccountId={accountId}
                onSelectAccount={(acc) => setAccountId(acc.id)}
                onManageAccount={() => void navigate("/app/settings")}
                onSignOut={() => void navigate("/sign-in")}
              />
            </div>
          </div>
        </header>

        <main className="bg-background flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>

      {/* portal={true} so CommandPalette escapes layout overflow/stacking contexts */}
      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        items={commandItems}
        portal
        placeholder="Jump to a service, setting, or action..."
      />
    </div>
  );
}
