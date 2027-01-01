import {
  ArrowRight,
  Copy,
  Database,
  GitBranch,
  History,
  Layers,
  ShieldCheck,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import {
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@codezeniths/zenui/carousel";

import { Badge } from "@codezeniths/zenui/badge";
import { BorderBeamCard } from "@codezeniths/zenui/card/border-beam";
import { Button } from "@codezeniths/zenui/button";
import { Container } from "@codezeniths/zenui/container";
import { DotPattern } from "@codezeniths/zenui/background/dot-pattern";
import { Grid } from "@codezeniths/zenui/grid";
import { Link } from "react-router";
import { ScaleCarousel } from "@codezeniths/zenui/carousel/scale-carousel";
import { toast } from "@codezeniths/zenui/toast";
import { TrackTabs } from "@codezeniths/zenui/tabs/track-tabs";
import { TypingAnimation } from "@codezeniths/zenui/typography/typing-animation";
import { Typography } from "@codezeniths/zenui/typography";
import { useState } from "react";

const BRANCHES = [
  {
    id: "main",
    name: "main",
    role: "Primary · HA",
    connections: "148 / 250",
    storage: "184 GB",
    lag: "0 ms",
    status: "Active",
  },
  {
    id: "feat-gst",
    name: "feat/gst-split",
    role: "Preview branch",
    connections: "6 / 100",
    storage: "184 GB (CoW)",
    lag: "12 ms",
    status: "Idle",
  },
  {
    id: "staging",
    name: "staging",
    role: "Staging mirror",
    connections: "22 / 150",
    storage: "184 GB (CoW)",
    lag: "4 ms",
    status: "Active",
  },
] as const;

const BACKUPS = [
  { id: "snap_019", label: "Hourly WAL archive", time: "14:00 IST", size: "1.4 GB" },
  { id: "snap_018", label: "Daily full snapshot", time: "02:00 IST", size: "184 GB" },
  { id: "snap_017", label: "Pre-migration checkpoint", time: "Yesterday", size: "182 GB" },
] as const;

const SNIPPETS = [
  {
    value: "sql",
    label: "SQL",
    code: `CREATE INDEX CONCURRENTLY idx_orders_created
  ON orders (account_id, created_at DESC)
  WHERE status IN ('paid', 'fulfilling');`,
  },
  {
    value: "ts",
    label: "TypeScript",
    code: `import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const { rows } = await pool.query(
  "SELECT id, total_cents FROM orders WHERE region = $1 LIMIT 20",
  ["ap-south-1"]
);`,
  },
  {
    value: "go",
    label: "Go",
    code: `rows, err := pool.Query(ctx,
  "SELECT id, status FROM orders WHERE account_id = $1",
  accountID,
)
if err != nil {
  return err
}`,
  },
  {
    value: "python",
    label: "Python",
    code: `with psycopg.connect(os.environ["DATABASE_URL"]) as conn:
    cur = conn.execute(
        "SELECT count(*) FROM orders WHERE created_at > now() - interval '1 hour'"
    )
    print(cur.fetchone()[0])`,
  },
] as const;

const USE_CASES = [
  {
    title: "Multi-tenant SaaS",
    metric: "2.4 ms p95",
    summary:
      "Isolate noisy tenants with pooled connections and row-level policies across regional read replicas.",
  },
  {
    title: "Transactional commerce",
    metric: "99.99% HA",
    summary:
      "Synchronous standby failover and continuous WAL archiving keep orders durable during regional faults.",
  },
  {
    title: "Preview databases per PR",
    metric: "1.8 s branch",
    summary:
      "Fork copy-on-write databases for every pull request without duplicating 184 GB of production storage.",
  },
  {
    title: "Analytical read replicas",
    metric: "4 ms lag",
    summary:
      "Offload BI queries and export jobs to dedicated read nodes without touching primary write latency.",
  },
] as const;

const BENEFITS = [
  {
    icon: <GitBranch className="text-info-ink size-5" aria-hidden="true" />,
    title: "Instant copy-on-write branching",
    description:
      "Fork full production schemas in under two seconds for migrations, staging, and pull requests.",
  },
  {
    icon: <History className="text-info-ink size-5" aria-hidden="true" />,
    title: "Continuous point-in-time recovery",
    description:
      "Restore orders-db to any second within the retention window with verified WAL integrity.",
  },
  {
    icon: <Layers className="text-info-ink size-5" aria-hidden="true" />,
    title: "Built-in PgBouncer pooling",
    description:
      "Absorb thousands of serverless and edge connections safely without exhausting backend slots.",
  },
] as const;

export function PostgresPage() {
  const [branchId, setBranchId] = useState<string>(BRANCHES[0].id);
  const currentBranch =
    BRANCHES.find((b) => b.id === branchId) ?? BRANCHES[0];

  const handleCopy = (label: string, code: string) => {
    void navigator.clipboard?.writeText(code);
    toast.success(`${label} snippet copied`);
  };

  return (
    <div className="bg-background text-foreground">
      {/* Split Hero with DotPattern + BorderBeam psql terminal */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <DotPattern
          variant="info"
          fade="radial"
          className="pointer-events-none absolute inset-0 size-full opacity-60"
        />

        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
          className="z-raised relative"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <Badge variant="tint" color="info" dot className="font-mono">
                Postgres 17 · ap-south-1
              </Badge>
              <Typography as="h1" variant="display" className="text-balance">
                Postgres that branches like your code
              </Typography>
              <Typography as="p" variant="lead" color="muted">
                Production-grade HA clusters with copy-on-write branches,
                continuous WAL backups, and built-in transaction pooling.
              </Typography>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" variant="primary">
                  <Link to="/app/databases/orders-db" className="inline-flex items-center gap-2">
                    Inspect orders-db
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/docs/postgres-quickstart">Read quickstart</Link>
                </Button>
              </div>
            </div>

            <BorderBeamCard
              tone="info"
              className="bg-card shadow-float border-line gap-0 border p-0"
            >
              <div className="border-line bg-section flex items-center justify-between gap-2 border-b px-4 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <Database className="text-info-ink size-4 shrink-0" aria-hidden="true" />
                  <Typography as="span" variant="caption" family="mono" className="truncate">
                    psql · orders-db
                  </Typography>
                </div>
                <Badge variant="tint" color="success" dot className="shrink-0">
                  connected
                </Badge>
              </div>
              <div className="bg-card-inset space-y-3 p-5 font-mono text-xs leading-relaxed sm:text-sm">
                <div className="text-foreground-muted">
                  $ psql &quot;$DATABASE_URL&quot;
                </div>
                <div className="text-info-ink">
                  <TypingAnimation
                    words={[
                      "SELECT region, count(*) FROM orders GROUP BY region;",
                      "\\dt+ public.*",
                      "SHOW pool_mode;",
                    ]}
                    loop
                    typeSpeed={45}
                    pauseDelay={1800}
                    as="span"
                    family="mono"
                  />
                </div>
                <div className="border-line text-foreground-muted border-t pt-3">
                  <div>  region     | count</div>
                  <div>-------------+---------</div>
                  <div> ap-south-1  | 148,920</div>
                  <div> eu-central  |  42,108</div>
                  <div> us-east-1   |  19,440</div>
                  <div className="text-success-ink mt-1.5">
                    (3 rows) — Time: 2.418 ms
                  </div>
                </div>
              </div>
            </BorderBeamCard>
          </div>
        </Container>
      </section>

      {/* Live-looking orders-db panel */}
      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
        >
          <div className="mx-auto max-w-7xl space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <Typography as="h2" variant="h2">
                  Live branch &amp; backup overview
                </Typography>
                <Typography as="p" variant="paragraph" color="muted">
                  Inspect how orders-db runs inside Northwind Labs / atlas-prod.
                </Typography>
              </div>
              <div className="flex flex-wrap gap-2">
                {BRANCHES.map((branch) => (
                  <Button
                    key={branch.id}
                    type="button"
                    size="sm"
                    variant={branch.id === branchId ? "primary" : "outline"}
                    onClick={() => setBranchId(branch.id)}
                    className="font-mono"
                  >
                    {branch.name}
                  </Button>
                ))}
              </div>
            </div>

            <Grid cols={3} gap="md">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="font-mono">
                      {currentBranch.name}
                    </CardTitle>
                    <Badge
                      variant="tint"
                      color={
                        currentBranch.status === "Active" ? "success" : "secondary"
                      }
                      dot
                    >
                      {currentBranch.status}
                    </Badge>
                  </div>
                  <CardDescription>{currentBranch.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Grid cols={3} gap="md">
                    <div className="border-line bg-card-inset rounded-lg border p-4">
                      <Typography as="p" variant="caption" color="muted">
                        Pooled connections
                      </Typography>
                      <Typography
                        as="p"
                        variant="h5"
                        family="mono"
                        className="mt-1 tabular-nums"
                      >
                        {currentBranch.connections}
                      </Typography>
                    </div>
                    <div className="border-line bg-card-inset rounded-lg border p-4">
                      <Typography as="p" variant="caption" color="muted">
                        Storage footprint
                      </Typography>
                      <Typography
                        as="p"
                        variant="h5"
                        family="mono"
                        className="mt-1 tabular-nums"
                      >
                        {currentBranch.storage}
                      </Typography>
                    </div>
                    <div className="border-line bg-card-inset rounded-lg border p-4">
                      <Typography as="p" variant="caption" color="muted">
                        Replica lag
                      </Typography>
                      <Typography
                        as="p"
                        variant="h5"
                        family="mono"
                        className="mt-1 tabular-nums"
                      >
                        {currentBranch.lag}
                      </Typography>
                    </div>
                  </Grid>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <ShieldCheck
                      className="text-info-ink size-4"
                      aria-hidden="true"
                    />
                    Recovery snapshots
                  </CardTitle>
                  <CardDescription>Verified in ap-south-1</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {BACKUPS.map((snap) => (
                    <div
                      key={snap.id}
                      className="border-line flex items-center justify-between gap-2 border-b pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <Typography as="p" variant="caption" weight="medium">
                          {snap.label}
                        </Typography>
                        <Typography
                          as="p"
                          variant="fineprint"
                          family="mono"
                          color="muted"
                        >
                          {snap.time}
                        </Typography>
                      </div>
                      <Typography
                        as="span"
                        variant="fineprint"
                        family="mono"
                        color="muted"
                        className="tabular-nums"
                      >
                        {snap.size}
                      </Typography>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </Grid>
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="py-16 sm:py-24">
        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
        >
          <div className="mx-auto max-w-7xl">
            <Grid cols={3} gap="lg">
              {BENEFITS.map((b) => (
                <Card key={b.title}>
                  <CardHeader>
                    <div className="bg-info-subtle mb-2 inline-flex size-10 items-center justify-center rounded-lg">
                      {b.icon}
                    </div>
                    <CardTitle>{b.title}</CardTitle>
                    <CardDescription>{b.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </Grid>
          </div>
        </Container>
      </section>

      {/* Language snippets with TrackTabs */}
      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
        >
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="space-y-2 text-center">
              <Typography as="h2" variant="h2">
                Connect with any Postgres driver
              </Typography>
              <Typography as="p" variant="paragraph" color="muted">
                Standard wire protocol, TLS enforced, zero proprietary SDKs.
              </Typography>
            </div>

            <TrackTabs
              tone="info"
              defaultValue="sql"
              items={SNIPPETS.map((s) => ({
                id: s.value,
                title: s.label,
                content: (
                  <Card className="mt-4">
                    <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
                      <Typography
                        as="span"
                        variant="caption"
                        family="mono"
                        color="muted"
                      >
                        {s.label}
                      </Typography>
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        onClick={() => handleCopy(s.label, s.code)}
                        className="gap-1.5"
                      >
                        <Copy className="size-3.5" aria-hidden="true" />
                        Copy
                      </Button>
                    </CardHeader>
                    <CardContent>
                      <pre className="border-line bg-card-inset overflow-x-auto rounded-lg border p-4 font-mono text-xs leading-relaxed sm:text-sm">
                        <code>{s.code}</code>
                      </pre>
                    </CardContent>
                  </Card>
                ),
              }))}
            />
          </div>
        </Container>
      </section>

      {/* Use cases ScaleCarousel */}
      <section className="py-16 sm:py-24">
        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
        >
          <div className="mx-auto max-w-6xl space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <Typography as="h2" variant="h2">
                  Built for demanding workloads
                </Typography>
                <Typography as="p" variant="paragraph" color="muted">
                  From checkout ledgers to preview environments on every PR.
                </Typography>
              </div>
            </div>

            <div className="relative overflow-hidden sm:overflow-visible sm:px-12">
              <ScaleCarousel>
                <CarouselContent className="-ml-4">
                  {USE_CASES.map((uc) => (
                    <CarouselItem
                      key={uc.title}
                      className="pl-4 md:basis-1/2 lg:basis-1/2"
                    >
                      <Card className="h-full">
                        <CardHeader>
                          <Badge variant="tint" color="info" className="w-fit font-mono">
                            {uc.metric}
                          </Badge>
                          <CardTitle>{uc.title}</CardTitle>
                          <CardDescription>{uc.summary}</CardDescription>
                        </CardHeader>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:inline-flex" />
                <CarouselNext className="hidden sm:inline-flex" />
              </ScaleCarousel>
            </div>
          </div>
        </Container>
      </section>

      {/* Closing CTA */}
      <section className="border-line bg-section border-t py-16 sm:py-20">
        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
        >
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
            <Typography as="h2" variant="h2">
              Provision your first branch in seconds
            </Typography>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" variant="primary">
                <Link to="/app/new">Create Postgres database</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/docs/postgres-quickstart">Quickstart guide</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
