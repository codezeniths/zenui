import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@codezeniths/zenui/context-menu";
import {
  Copy,
  Database,
  Download,
  GitBranch,
  Play,
  RefreshCw,
  Settings2,
  Table2,
  Trash2,
} from "lucide-react";
import {
  MarkingMenu,
  type MarkingMenuItem,
} from "@codezeniths/zenui/marking-menu";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@codezeniths/zenui/menubar";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@codezeniths/zenui/resizable";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@codezeniths/zenui/table";
import { useState } from "react";

import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { FloatingNotchTabs } from "@codezeniths/zenui/tabs/floating-notch-tabs";
import { Input } from "@codezeniths/zenui/input";
import { Label } from "@codezeniths/zenui/label";
import { LiquidWaveProgressLoader } from "@codezeniths/zenui/progress-loader/liquid-wave-progress-loader";
import { Spoiler } from "@codezeniths/zenui/typography/spoiler-text";
import { Switch } from "@codezeniths/zenui/switch";
import { Textarea } from "@codezeniths/zenui/textarea";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";

const BACKUPS = [
  { id: "bkp_01", label: "Daily snapshot", takenAt: "Today 02:00 IST", size: "184 GB", status: "verified" },
  { id: "bkp_02", label: "Pre-migration checkpoint", takenAt: "Yesterday 19:14 IST", size: "181 GB", status: "verified" },
  { id: "bkp_03", label: "Weekly archive", takenAt: "Dec 26 02:00 IST", size: "176 GB", status: "verified" },
] as const;

const SAMPLE_ROWS = [
  { id: "ord_90142", customer: "meera.iyer@example.com", total: "$148.00", status: "captured", region: "ap-south-1" },
  { id: "ord_90141", customer: "dev.patel@example.com", total: "$84.50", status: "captured", region: "ap-south-1" },
  { id: "ord_90140", customer: "sara.khan@example.com", total: "$312.00", status: "pending", region: "ap-southeast-1" },
  { id: "ord_90139", customer: "arjun.rao@example.com", total: "$62.00", status: "refunded", region: "eu-central-1" },
] as const;

export function DatabaseDetailPage() {
  const [sql, setSql] = useState(
    "SELECT id, customer, total, status\nFROM orders\nORDER BY created_at DESC\nLIMIT 25;",
  );
  const [lastAction, setLastAction] = useState("Ready");
  const [pitrEnabled, setPitrEnabled] = useState(true);
  const [pgBouncer, setPgBouncer] = useState(true);
  const [maxConns, setMaxConns] = useState("250");

  const runQuery = () => {
    setLastAction("Executed 4 rows in 2.4 ms");
    toast.success("Query returned 4 rows in 2.4 ms");
  };

  const radialItems: MarkingMenuItem[] = [
    {
      id: "run",
      label: "Run SQL",
      icon: Play,
      shortcut: "⌘↵",
      onSelect: runQuery,
    },
    {
      id: "copy",
      label: "Copy rows",
      icon: Copy,
      onSelect: () => {
        setLastAction("Copied 4 rows as CSV");
        toast.success("Copied sample rows");
      },
    },
    {
      id: "export",
      label: "Export CSV",
      icon: Download,
      onSelect: () => {
        setLastAction("Export queued");
        toast.info("CSV export prepared");
      },
    },
    {
      id: "refresh",
      label: "Refresh",
      icon: RefreshCw,
      onSelect: () => {
        setLastAction("Refreshed table view");
        toast.success("Table data refreshed");
      },
    },
  ];

  const tabs = [
    {
      id: "overview",
      title: "Overview",
      icon: <Database className="size-4" aria-hidden="true" />,
      content: (
        <div className="space-y-6 pt-4">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Connection credentials</CardTitle>
                <CardDescription>
                  Click or press Enter to reveal the pooled connection URI.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-line bg-inset flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3.5">
                  <Typography
                    as="span"
                    variant="caption"
                    family="mono"
                    className="min-w-0 break-all"
                  >
                    <Spoiler label="Reveal Postgres connection URI">
                      postgresql://app_rw:nw_live_84c91f@orders-db.ap-south-1.vfy.internal:6432/orders?sslmode=require
                    </Spoiler>
                  </Typography>
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    leftIcon={<Copy className="size-3.5" aria-hidden="true" />}
                    onClick={() => toast.success("Pooled URI copied")}
                  >
                    Copy
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { label: "Engine", value: "Postgres 17" },
                    { label: "Connections", value: "148 / 250" },
                    { label: "Read p99", value: "2.4 ms" },
                    { label: "Branches", value: "4 active" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="border-line bg-card rounded-lg border p-3"
                    >
                      <Typography as="p" variant="fineprint" color="muted">
                        {stat.label}
                      </Typography>
                      <Typography
                        as="p"
                        variant="label"
                        family="mono"
                        className="mt-1 tabular-nums"
                      >
                        {stat.value}
                      </Typography>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Storage capacity</CardTitle>
                <CardDescription>184 GB of 250 GB NVMe volume</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center py-2">
                <LiquidWaveProgressLoader
                  value={74}
                  size="lg"
                  tint="info"
                  label="Storage used"
                />
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0">
              <div>
                <CardTitle>Backups & point-in-time recovery</CardTitle>
                <CardDescription>
                  Automated WAL archiving retains 30 days of restore points.
                </CardDescription>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => toast.success("Manual snapshot queued")}
              >
                Create snapshot
              </Button>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Snapshot</TableHead>
                    <TableHead>Taken at</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {BACKUPS.map((b) => (
                    <TableRow key={b.id}>
                      <TableCell className="font-medium">{b.label}</TableCell>
                      <TableCell className="font-mono text-xs">
                        {b.takenAt}
                      </TableCell>
                      <TableCell className="font-mono text-xs tabular-nums">
                        {b.size}
                      </TableCell>
                      <TableCell>
                        <Badge variant="tint" color="success" size="sm">
                          {b.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          type="button"
                          variant="ghost"
                          size="xs"
                          onClick={() =>
                            toast.info(`Restore branch opened from ${b.id}`)
                          }
                        >
                          Restore to branch
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      ),
    },
    {
      id: "data",
      title: "Data",
      icon: <Table2 className="size-4" aria-hidden="true" />,
      content: (
        <div className="space-y-4 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Menubar>
              <MenubarMenu>
                <MenubarTrigger>Query</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem onSelect={runQuery}>
                    Run query <MenubarShortcut>⌘↵</MenubarShortcut>
                  </MenubarItem>
                  <MenubarItem
                    onSelect={() => setSql("SELECT count(*) FROM orders;")}
                  >
                    Insert count template
                  </MenubarItem>
                  <MenubarSeparator />
                  <MenubarItem onSelect={() => setSql("")}>
                    Clear editor
                  </MenubarItem>
                </MenubarContent>
              </MenubarMenu>
              <MenubarMenu>
                <MenubarTrigger>Branch</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem
                    onSelect={() =>
                      toast.success("Created branch orders-db/scratch")
                    }
                  >
                    New branch from main
                  </MenubarItem>
                  <MenubarItem
                    onSelect={() => toast.info("Diffing against production")}
                  >
                    Compare schema diff
                  </MenubarItem>
                </MenubarContent>
              </MenubarMenu>
              <MenubarMenu>
                <MenubarTrigger>Export</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem
                    onSelect={() => toast.success("Exported orders.csv")}
                  >
                    Download CSV
                  </MenubarItem>
                  <MenubarItem
                    onSelect={() => toast.success("Exported orders.json")}
                  >
                    Download JSON
                  </MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
            <Typography as="span" variant="fineprint" family="mono" color="muted">
              {lastAction}
            </Typography>
          </div>

          <Card className="overflow-hidden">
            <ResizablePanelGroup
              orientation="horizontal"
              className="min-h-[340px]"
            >
              <ResizablePanel defaultSize={40} minSize={25}>
                <div className="flex h-full flex-col gap-3 p-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="sql-editor">SQL editor</Label>
                    <Button
                      type="button"
                      variant="primary"
                      size="xs"
                      leftIcon={<Play className="size-3.5" aria-hidden="true" />}
                      onClick={runQuery}
                    >
                      Run
                    </Button>
                  </div>
                  <Textarea
                    id="sql-editor"
                    value={sql}
                    onChange={(e) => setSql(e.target.value)}
                    className="min-h-[240px] flex-1 font-mono text-xs leading-relaxed"
                  />
                </div>
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={60} minSize={30}>
                <MarkingMenu items={radialItems} className="h-full w-full">
                  <ContextMenu>
                    <ContextMenuTrigger asChild>
                      <div className="h-full overflow-x-auto p-4">
                        <div className="mb-3 flex items-center justify-between">
                          <Typography as="span" variant="caption" color="muted">
                            public.orders (press &amp; drag or right-click for
                            quick actions)
                          </Typography>
                        </div>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>id</TableHead>
                              <TableHead>customer</TableHead>
                              <TableHead>total</TableHead>
                              <TableHead>status</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {SAMPLE_ROWS.map((row) => (
                              <TableRow key={row.id}>
                                <TableCell className="font-mono text-xs">
                                  {row.id}
                                </TableCell>
                                <TableCell className="text-xs">
                                  {row.customer}
                                </TableCell>
                                <TableCell className="font-mono text-xs tabular-nums">
                                  {row.total}
                                </TableCell>
                                <TableCell>
                                  <Badge
                                    variant="tint"
                                    color={
                                      row.status === "captured"
                                        ? "success"
                                        : row.status === "pending"
                                          ? "warning"
                                          : "destructive"
                                    }
                                    size="sm"
                                  >
                                    {row.status}
                                  </Badge>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </ContextMenuTrigger>
                    <ContextMenuContent>
                      <ContextMenuItem onSelect={runQuery}>
                        Run SQL
                      </ContextMenuItem>
                      <ContextMenuItem
                        onSelect={() => toast.success("Copied sample rows")}
                      >
                        Copy rows
                      </ContextMenuItem>
                      <ContextMenuItem
                        onSelect={() => toast.info("CSV export prepared")}
                      >
                        Export CSV
                      </ContextMenuItem>
                    </ContextMenuContent>
                  </ContextMenu>
                </MarkingMenu>
              </ResizablePanel>
            </ResizablePanelGroup>
          </Card>
        </div>
      ),
    },
    {
      id: "settings",
      title: "Settings",
      icon: <Settings2 className="size-4" aria-hidden="true" />,
      content: (
        <div className="space-y-4 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Pooling & durability</CardTitle>
              <CardDescription>
                Tune connection limits and automated recovery windows.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Typography as="p" variant="label" color="heading">
                    Point-in-time recovery (PITR)
                  </Typography>
                  <Typography as="p" variant="caption" color="muted">
                    Keep 30 days of continuous WAL segments for instant restore.
                  </Typography>
                </div>
                <Switch
                  checked={pitrEnabled}
                  onCheckedChange={setPitrEnabled}
                  aria-label="Toggle point-in-time recovery"
                />
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Typography as="p" variant="label" color="heading">
                    Managed PgBouncer pooler
                  </Typography>
                  <Typography as="p" variant="caption" color="muted">
                    Transaction-mode pooling on port 6432.
                  </Typography>
                </div>
                <Switch
                  checked={pgBouncer}
                  onCheckedChange={setPgBouncer}
                  aria-label="Toggle PgBouncer pooler"
                />
              </div>
              <div className="max-w-xs space-y-2">
                <Label htmlFor="db-max-conns">Max connections</Label>
                <Input
                  id="db-max-conns"
                  value={maxConns}
                  onChange={(e) => setMaxConns(e.target.value)}
                  className="font-mono"
                />
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={() => toast.success("Database settings saved")}
                >
                  Save changes
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  leftIcon={<Trash2 className="size-3.5" aria-hidden="true" />}
                  onClick={() =>
                    toast.warning("Use Settings → Danger zone to delete databases")
                  }
                >
                  Delete instance
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      ),
    },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <Typography as="h1" variant="h2" family="mono">
              orders-db
            </Typography>
            <Badge variant="tint" color="success" size="sm">
              Healthy
            </Badge>
            <Badge variant="tint" color="info" size="sm">
              Postgres 17
            </Badge>
          </div>
          <Typography as="p" variant="caption" family="mono" color="muted">
            ap-south-1 · 4 vCPU · 16 GB RAM · HA standby active
          </Typography>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          leftIcon={<GitBranch className="size-3.5" aria-hidden="true" />}
          onClick={() => toast.success("Created branch orders-db/preview")}
        >
          New branch
        </Button>
      </div>

      <FloatingNotchTabs
        items={tabs}
        defaultValue="overview"
        tone="info"
        notchStyle="notch"
      />
    </div>
  );
}
