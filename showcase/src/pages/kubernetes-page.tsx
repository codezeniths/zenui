import { ArrowRight, Cpu } from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";

import { Badge } from "@codezeniths/zenui/badge";
import { BorderBeamCard } from "@codezeniths/zenui/card/border-beam";
import { Button } from "@codezeniths/zenui/button";
import { Container } from "@codezeniths/zenui/container";
import { Grid } from "@codezeniths/zenui/grid";
import { GridPattern } from "@codezeniths/zenui/background/grid-pattern";
import { Link } from "react-router";
import { TypingAnimation } from "@codezeniths/zenui/typography/typing-animation";
import { Typography } from "@codezeniths/zenui/typography";

import { CodeCard, ServiceClosingCta } from "@/sections/product-helpers";

const NODES = [
  { name: "pool-core-01", role: "system", pods: "18/32", cpu: "38%" },
  { name: "pool-core-02", role: "system", pods: "14/32", cpu: "31%" },
  { name: "pool-api-01", role: "autoscale", pods: "24/48", cpu: "62%" },
  { name: "pool-api-02", role: "autoscale", pods: "22/48", cpu: "58%" },
] as const;

export function KubernetesPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden py-16 sm:py-24">
        <GridPattern
          variant="emerald"
          fade="bottom"
          className="pointer-events-none absolute inset-0 size-full opacity-45"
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
              <Badge variant="tint" color="emerald" dot className="font-mono">
                Kubernetes 1.32 · atlas-k8s-01 · ap-south-1
              </Badge>
              <Typography as="h1" variant="display" className="text-balance">
                Managed Kubernetes without control-plane tax
              </Typography>
              <Typography as="p" variant="lead" color="muted">
                Autoscaling node pools, private VPC routing, and a clean upgrade
                path whenever your container services outgrow single-app deploys.
              </Typography>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" variant="primary">
                  <Link to="/app/clusters" className="inline-flex items-center gap-2">
                    Open clusters
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/containers">Start with Containers</Link>
                </Button>
              </div>
            </div>

            <BorderBeamCard tone="emerald" className="gap-0 p-0">
              <div className="border-line bg-section flex items-center justify-between border-b px-4 py-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold">
                  <Cpu className="text-emerald-ink size-4" aria-hidden="true" />
                  atlas-k8s-01 · cluster map
                </span>
                <Badge variant="tint" color="success" dot>
                  4/4 ready
                </Badge>
              </div>
              <div className="space-y-4 p-5">
                <Grid cols={2} gap="sm">
                  {NODES.map((n) => (
                    <div
                      key={n.name}
                      className="border-line bg-card-inset rounded-lg border p-3 font-mono text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">{n.name}</span>
                        <span className="text-emerald-ink">{n.cpu}</span>
                      </div>
                      <div className="text-foreground-muted mt-1">
                        {n.role} · pods {n.pods}
                      </div>
                    </div>
                  ))}
                </Grid>
                <div className="border-line bg-card-inset rounded-lg border px-3 py-2 font-mono text-xs">
                  <TypingAnimation
                    words={[
                      "kubectl get nodes -o wide",
                      "kubectl scale deploy/checkout-api --replicas=12",
                    ]}
                    loop
                    typeSpeed={45}
                    pauseDelay={1800}
                    as="span"
                    family="mono"
                  />
                </div>
              </div>
            </BorderBeamCard>
          </div>
        </Container>
      </section>

      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-7xl space-y-8">
            <Grid cols={3} gap="md">
              {[
                {
                  title: "Autoscaling node pools",
                  body: "Scale spot and on-demand pools independently based on pod scheduling pressure.",
                },
                {
                  title: "Zero-downtime upgrades",
                  body: "Surged rolling updates drain workloads gracefully with PDB checks enforced.",
                },
                {
                  title: "Upgrade path from Containers",
                  body: "Export any container service directly to a clean Deployment manifest when needed.",
                },
              ].map((b) => (
                <Card key={b.title}>
                  <CardHeader>
                    <CardTitle>{b.title}</CardTitle>
                    <CardDescription>{b.body}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </Grid>

            <Grid cols={2} gap="md">
              <CodeCard
                label="checkout-api.yaml"
                code={`apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: checkout-api\nspec:\n  replicas: 12\n  template:\n    spec:\n      containers:\n        - name: api\n          image: registry.internal/checkout-api:91f4c2a`}
              />
              <CodeCard
                label="kubectl"
                code={`$ vfy kubeconfig get atlas-k8s-01 --merge\n$ kubectl get pods -n production\nNAME                            READY   STATUS\ncheckout-api-6d9b4f8c7-k4x2p    1/1     Running\ncheckout-api-6d9b4f8c7-m9p1r    1/1     Running`}
              />
            </Grid>
          </div>
        </Container>
      </section>

      <ServiceClosingCta
        title="Provision an HA cluster in three minutes"
        primaryLabel="Manage clusters"
        primaryTo="/app/clusters"
      />
    </div>
  );
}
