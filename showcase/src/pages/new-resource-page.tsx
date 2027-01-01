import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import {
  CheckCircle2,
  Database,
  HardDrive,
  Layers,
  Server,
  Zap,
} from "lucide-react";
import {
  RadioGroup,
  RadioGroupCard,
  RadioGroupPill,
} from "@codezeniths/zenui/radio";
import { useEffect, useState } from "react";

import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { FormGrid } from "@codezeniths/zenui/form";
import { Input } from "@codezeniths/zenui/input";
import { Label } from "@codezeniths/zenui/label";
import { Link } from "react-router";
import { MultiStepLoader } from "@codezeniths/zenui/progress-loader/multi-step-loader";
import type { ProgressStep } from "@codezeniths/zenui/progress-loader";
import { Slider } from "@codezeniths/zenui/slider";
import { StatusButton } from "@codezeniths/zenui/button/status-button";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";

import { REGIONS, SERVICES } from "@/data/mock-world";

const CREATABLE_IDS = ["postgres", "redis", "kafka", "storage", "containers"];

const SERVICE_ICONS: Record<string, typeof Database> = {
  postgres: Database,
  redis: Zap,
  kafka: Layers,
  storage: HardDrive,
  containers: Server,
};

const PLANS = [
  {
    id: "starter",
    title: "Starter",
    description: "1 vCPU · 2 GB RAM · single zone",
    badge: "$18 / mo",
    baseUsd: 18,
  },
  {
    id: "standard",
    title: "Standard HA",
    description: "4 vCPU · 16 GB RAM · multi-zone failover",
    badge: "$118 / mo",
    baseUsd: 118,
  },
  {
    id: "dedicated",
    title: "Dedicated",
    description: "8 vCPU · 32 GB RAM · isolated compute",
    badge: "$264 / mo",
    baseUsd: 264,
  },
] as const;

const PROVISION_STEPS: ProgressStep[] = [
  {
    id: "allocate",
    label: "Allocating compute node",
    detail: "Reserving isolated microVM in selected availability zone",
  },
  {
    id: "network",
    label: "Attaching private VPC subnet",
    detail: "Configuring TLS leaf certificate and PgBouncer/service mesh route",
  },
  {
    id: "storage",
    label: "Initializing encrypted volume",
    detail: "Formatting NVMe block storage and enabling PITR snapshots",
  },
  {
    id: "health",
    label: "Running readiness checks",
    detail: "Verifying latency, DNS propagation, and metrics scraping",
  },
];

export function NewResourcePage() {
  const services = SERVICES.filter((s) => CREATABLE_IDS.includes(s.id));
  const [selectedServiceId, setSelectedServiceId] = useState("postgres");
  const [name, setName] = useState("analytics-db");
  const [planId, setPlanId] = useState<string>("standard");
  const [regionId, setRegionId] = useState<string>("ap-south-1");
  const [storageGb, setStorageGb] = useState<number[]>([250]);
  const [testState, setTestState] = useState<"idle" | "loading" | "success">(
    "idle",
  );
  const [provisioning, setProvisioning] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [done, setDone] = useState(false);

  const selectedService =
    services.find((s) => s.id === selectedServiceId) ?? services[0]!;
  const selectedPlan = PLANS.find((p) => p.id === planId) ?? PLANS[1];
  const storageCost = Math.round((storageGb[0] ?? 250) * 0.14);
  const totalUsd = selectedPlan.baseUsd + storageCost;

  useEffect(() => {
    if (!provisioning) return;
    const timer = window.setInterval(() => {
      setStepIndex((idx) => {
        if (idx >= PROVISION_STEPS.length - 1) {
          window.clearInterval(timer);
          setProvisioning(false);
          setDone(true);
          toast.success(`${name} is ready in ${regionId}`);
          return idx;
        }
        return idx + 1;
      });
    }, 900);
    return () => window.clearInterval(timer);
  }, [provisioning, name, regionId]);

  const runConnectionTest = () => {
    setTestState("loading");
    window.setTimeout(() => {
      setTestState("success");
      toast.success("Network route verified (11 ms RTT)");
    }, 700);
  };

  const handleProvision = () => {
    setDone(false);
    setStepIndex(0);
    setProvisioning(true);
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Typography as="h1" variant="h2">
            Create a resource
          </Typography>
          <Typography as="p" variant="paragraph" color="muted" className="mt-1">
            Select a managed service, choose sizing and region, and estimate
            monthly cost before provisioning.
          </Typography>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link to="/app">Back to overview</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>1. Service type</CardTitle>
              <CardDescription>
                Pick the infrastructure component to deploy into atlas-prod.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((svc) => {
                  const active = svc.id === selectedServiceId;
                  const SvcIcon = SERVICE_ICONS[svc.id] ?? Database;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setSelectedServiceId(svc.id)}
                      className={`flex flex-col items-start gap-2 rounded-lg border p-3.5 text-left transition-colors ${
                        active
                          ? "border-primary bg-primary/10"
                          : "border-line bg-card hover:bg-inset"
                      }`}
                    >
                      <SvcIcon className="size-4" aria-hidden="true" />
                      <div>
                        <Typography as="p" variant="label" color="heading">
                          {svc.name}
                        </Typography>
                        <Typography as="p" variant="fineprint" color="muted">
                          {svc.latencyLabel} typical
                        </Typography>
                      </div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>2. Configuration</CardTitle>
              <CardDescription>
                Instance naming, compute tier, region, and allocated storage.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormGrid cols={2} className="gap-4">
                <div className="space-y-2">
                  <Label htmlFor="new-res-name">Resource name</Label>
                  <Input
                    id="new-res-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="analytics-db"
                    className="font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-res-svc">Service family</Label>
                  <Input
                    id="new-res-svc"
                    value={selectedService.name}
                    readOnly
                    className="bg-inset"
                  />
                </div>
              </FormGrid>

              <div className="space-y-2">
                <Label>Compute tier</Label>
                <RadioGroup
                  value={planId}
                  onValueChange={setPlanId}
                  className="grid grid-cols-1 gap-3 sm:grid-cols-3"
                >
                  {PLANS.map((plan) => (
                    <RadioGroupCard
                      key={plan.id}
                      value={plan.id}
                      title={plan.title}
                      description={plan.description}
                      badge={plan.badge}
                    />
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label>Region</Label>
                <RadioGroup
                  value={regionId}
                  onValueChange={setRegionId}
                  className="flex flex-wrap gap-2"
                >
                  {REGIONS.map((region) => (
                    <RadioGroupPill key={region.id} value={region.id}>
                      {region.label} ({region.latencyMs}ms)
                    </RadioGroupPill>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Label htmlFor="new-res-storage">Allocated storage</Label>
                  <Typography
                    as="span"
                    variant="caption"
                    family="mono"
                    className="tabular-nums"
                  >
                    {storageGb[0]} GB
                  </Typography>
                </div>
                <Slider
                  id="new-res-storage"
                  min={50}
                  max={2000}
                  step={50}
                  value={storageGb}
                  onValueChange={setStorageGb}
                  aria-label="Allocated storage in gigabytes"
                />
                <div className="flex justify-between">
                  <Typography as="span" variant="fineprint" color="muted">
                    50 GB
                  </Typography>
                  <Typography as="span" variant="fineprint" color="muted">
                    2,000 GB
                  </Typography>
                </div>
              </div>
            </CardContent>
          </Card>

          {provisioning || done ? (
            <Card>
              <CardHeader className="flex-row items-center justify-between gap-2 space-y-0">
                <div>
                  <CardTitle>
                    {done ? "Provisioning complete" : "Provisioning resource"}
                  </CardTitle>
                  <CardDescription>
                    {name} · {selectedService.name} · {regionId}
                  </CardDescription>
                </div>
                {done ? (
                  <Badge variant="tint" color="success" size="sm">
                    <CheckCircle2 className="mr-1 size-3.5" aria-hidden="true" />
                    Healthy
                  </Badge>
                ) : null}
              </CardHeader>
              <CardContent>
                <MultiStepLoader
                  steps={PROVISION_STEPS}
                  currentStepIndex={stepIndex}
                  status={done ? "success" : "loading"}
                  indicator="linear"
                  tint={selectedService.accent}
                  mode="list"
                />
              </CardContent>
            </Card>
          ) : null}
        </div>

        <aside className="lg:sticky lg:top-20 lg:self-start">
          <Card>
            <CardHeader>
              <CardTitle>Monthly estimate</CardTitle>
              <CardDescription>
                Billed hourly against actual uptime and stored snapshots.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-line space-y-2 border-b pb-4">
                <div className="flex justify-between text-sm">
                  <Typography as="span" variant="caption" color="muted">
                    {selectedPlan.title} compute
                  </Typography>
                  <Typography
                    as="span"
                    variant="caption"
                    family="mono"
                    className="tabular-nums"
                  >
                    ${selectedPlan.baseUsd}.00
                  </Typography>
                </div>
                <div className="flex justify-between text-sm">
                  <Typography as="span" variant="caption" color="muted">
                    NVMe storage ({storageGb[0]} GB)
                  </Typography>
                  <Typography
                    as="span"
                    variant="caption"
                    family="mono"
                    className="tabular-nums"
                  >
                    ${storageCost}.00
                  </Typography>
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <Typography as="span" variant="label" color="heading">
                  Estimated total
                </Typography>
                <Typography
                  as="span"
                  variant="h3"
                  family="mono"
                  className="tabular-nums"
                >
                  ${totalUsd}
                  <span className="text-foreground-muted text-xs font-normal">
                    /mo
                  </span>
                </Typography>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <StatusButton
                  type="button"
                  variant="outline"
                  status={testState}
                  statusText={{
                    loading: "Testing route...",
                    success: "Route verified (11 ms)",
                  }}
                  onClick={runConnectionTest}
                  className="w-full"
                >
                  Test VPC connection
                </StatusButton>
                <Button
                  type="button"
                  variant="primary"
                  disabled={provisioning || !name.trim()}
                  onClick={handleProvision}
                  className="w-full"
                >
                  {provisioning ? "Provisioning..." : `Create ${name || "resource"}`}
                </Button>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
