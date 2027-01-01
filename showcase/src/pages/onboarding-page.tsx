import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Database,
  FolderKanban,
  Globe2,
  Layers,
  Server,
  Zap,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import { Link, useNavigate } from "react-router";
import {
  type StepDefinition,
  StepperNavigation,
  StepperPanel,
  StepperProgress,
  useStepperContext,
} from "@codezeniths/zenui/stepper";
import { useState } from "react";

import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { FormGrid } from "@codezeniths/zenui/form";
import { GlowStepper } from "@codezeniths/zenui/stepper/glow-stepper";
import { Icon } from "@codezeniths/zenui/icon";
import { Input } from "@codezeniths/zenui/input";
import { Label } from "@codezeniths/zenui/label";
import { RippleButton } from "@codezeniths/zenui/button/ripple-button";
import { Typography } from "@codezeniths/zenui/typography";

import { BRAND_NAME, BrandLogo } from "@/brand";
import { ORG, REGIONS, SERVICES } from "@/data/mock-world";
import { ThemePicker } from "@/app/theme-sync";

const ONBOARDING_STEPS: StepDefinition[] = [
  {
    id: "org",
    title: "Organization",
    description: "Name your workspace",
    icon: <Building2 className="size-4" aria-hidden="true" />,
  },
  {
    id: "project",
    title: "Project",
    description: "Set up an environment",
    icon: <FolderKanban className="size-4" aria-hidden="true" />,
  },
  {
    id: "region",
    title: "Region",
    description: "Pick primary placement",
    icon: <Globe2 className="size-4" aria-hidden="true" />,
  },
  {
    id: "service",
    title: "First service",
    description: "Provision starter infra",
    icon: <Database className="size-4" aria-hidden="true" />,
  },
];

const STARTER_SERVICE_IDS = ["postgres", "redis", "kafka", "containers"];

const SERVICE_ICONS: Record<string, typeof Database> = {
  postgres: Database,
  redis: Zap,
  kafka: Layers,
  containers: Server,
};

function OnboardingFooter({
  onFinish,
}: {
  onFinish: () => void;
}) {
  const { methods } = useStepperContext();
  return (
    <div className="border-line mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5">
      <Button
        type="button"
        variant="outline"
        size="md"
        disabled={methods.isFirst}
        leftIcon={<ArrowLeft className="size-4" aria-hidden="true" />}
        onClick={() => void methods.prev()}
      >
        Back
      </Button>
      <Typography
        as="span"
        variant="caption"
        family="mono"
        color="muted"
        className="tabular-nums"
      >
        Step {methods.currentIndex + 1} of {methods.steps.length}
      </Typography>
      {methods.isLast ? (
        <RippleButton
          type="button"
          variant="primary"
          size="md"
          rightIcon={<CheckCircle2 className="size-4" aria-hidden="true" />}
          onClick={onFinish}
        >
          Launch workspace
        </RippleButton>
      ) : (
        <RippleButton
          type="button"
          variant="primary"
          size="md"
          rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
          onClick={() => void methods.next()}
        >
          Continue
        </RippleButton>
      )}
    </div>
  );
}

export function OnboardingPage() {
  const navigate = useNavigate();
  const [orgName, setOrgName] = useState<string>(ORG.name);
  const [orgSlug, setOrgSlug] = useState<string>(ORG.slug);
  const [projectName, setProjectName] = useState("atlas-prod");
  const [environment, setEnvironment] = useState<"production" | "staging">(
    "production",
  );
  const [regionId, setRegionId] = useState<string>(ORG.defaultRegion);
  const [serviceId, setServiceId] = useState<string>("postgres");

  const starterServices = SERVICES.filter((s) =>
    STARTER_SERVICE_IDS.includes(s.id),
  );
  const selectedRegion = REGIONS.find((r) => r.id === regionId) ?? REGIONS[0];
  const selectedService =
    starterServices.find((s) => s.id === serviceId) ?? starterServices[0]!;

  const handleFinish = () => {
    void navigate("/app");
  };

  return (
    <div className="bg-canvas flex min-h-screen flex-col overflow-x-clip">
      <header className="border-line bg-header sticky top-0 z-20 flex h-16 items-center justify-between border-b px-4 sm:px-6">
        <Link to="/" className="inline-flex items-center gap-2.5">
          <BrandLogo className="size-6" />
          <Typography
            as="span"
            variant="label"
            weight="semibold"
            color="heading"
          >
            {BRAND_NAME}
          </Typography>
        </Link>
        <div className="flex items-center gap-2">
          <ThemePicker />
          <Button asChild variant="ghost" size="sm">
            <Link to="/app">Skip to console</Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8 text-center">
          <Badge variant="tint" color="primary" size="sm">
            Workspace Setup
          </Badge>
          <Typography as="h1" variant="h2" className="mt-3 text-balance">
            Configure your first cloud project
          </Typography>
          <Typography
            as="p"
            variant="paragraph"
            color="muted"
            className="mx-auto mt-2 max-w-xl"
          >
            Set your organization details, default region, and initial managed
            service. Everything can be changed later from project settings.
          </Typography>
        </div>

        <GlowStepper
          steps={ONBOARDING_STEPS}
          initialStep="org"
          variant="default"
          color="primary"
          className="border-line bg-card border p-5 sm:p-8"
        >
          <StepperProgress className="mb-5" />
          <StepperNavigation className="mb-6 hidden sm:flex" />

          <StepperPanel forStep="org">
            <Card className="border-line bg-inset/40">
              <CardHeader>
                <CardTitle>Organization details</CardTitle>
                <CardDescription>
                  Create the billing and access boundary for your team.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FormGrid cols={2} className="gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="onb-org-name">Organization name</Label>
                    <Input
                      id="onb-org-name"
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="Northwind Labs"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="onb-org-slug">Workspace slug</Label>
                    <Input
                      id="onb-org-slug"
                      value={orgSlug}
                      onChange={(e) => setOrgSlug(e.target.value)}
                      placeholder="northwind-labs"
                      className="font-mono"
                    />
                  </div>
                </FormGrid>
              </CardContent>
            </Card>
          </StepperPanel>

          <StepperPanel forStep="project">
            <Card className="border-line bg-inset/40">
              <CardHeader>
                <CardTitle>Default project</CardTitle>
                <CardDescription>
                  Group related databases, queues, and services under a shared
                  private network.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="onb-project-name">Project name</Label>
                  <Input
                    id="onb-project-name"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="atlas-prod"
                    className="font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Environment profile</Label>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {(["production", "staging"] as const).map((env) => {
                      const active = environment === env;
                      return (
                        <button
                          key={env}
                          type="button"
                          onClick={() => setEnvironment(env)}
                          className={`rounded-lg border p-3 text-left transition-colors ${
                            active
                              ? "border-primary bg-primary/10"
                              : "border-line bg-card hover:bg-inset"
                          }`}
                        >
                          <Typography
                            as="p"
                            variant="label"
                            color="heading"
                            className="capitalize"
                          >
                            {env}
                          </Typography>
                          <Typography as="p" variant="caption" color="muted">
                            {env === "production"
                              ? "High-availability defaults and PITR backups."
                              : "Cost-optimized single-node sizing with auto-sleep."}
                          </Typography>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </StepperPanel>

          <StepperPanel forStep="region">
            <Card className="border-line bg-inset/40">
              <CardHeader>
                <CardTitle>Primary region</CardTitle>
                <CardDescription>
                  Choose the region closest to your users for low-latency writes.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {REGIONS.map((region) => {
                    const active = regionId === region.id;
                    return (
                      <button
                        key={region.id}
                        type="button"
                        onClick={() => setRegionId(region.id)}
                        className={`flex items-center justify-between gap-3 rounded-lg border p-3.5 text-left transition-colors ${
                          active
                            ? "border-primary bg-primary/10"
                            : "border-line bg-card hover:bg-inset"
                        }`}
                      >
                        <div className="min-w-0">
                          <Typography as="p" variant="label" color="heading">
                            {region.label}
                          </Typography>
                          <Typography
                            as="p"
                            variant="fineprint"
                            family="mono"
                            color="muted"
                          >
                            {region.id}
                          </Typography>
                        </div>
                        <Badge variant="tint" color="emerald" size="sm">
                          {region.latencyMs} ms
                        </Badge>
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </StepperPanel>

          <StepperPanel forStep="service">
            <Card className="border-line bg-inset/40">
              <CardHeader>
                <CardTitle>First managed service</CardTitle>
                <CardDescription>
                  Provision a starter resource inside{" "}
                  <span className="font-mono">{projectName}</span> (
                  {selectedRegion.id}).
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {starterServices.map((svc) => {
                    const active = serviceId === svc.id;
                    const SvcIcon = SERVICE_ICONS[svc.id] ?? Database;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => setServiceId(svc.id)}
                        className={`flex items-start gap-3 rounded-lg border p-3.5 text-left transition-colors ${
                          active
                            ? "border-primary bg-primary/10"
                            : "border-line bg-card hover:bg-inset"
                        }`}
                      >
                        <Icon
                          frame="tinted"
                          color={svc.accent}
                          size="sm"
                          className="shrink-0"
                        >
                          <SvcIcon className="size-4" aria-hidden="true" />
                        </Icon>
                        <div className="min-w-0">
                          <Typography as="p" variant="label" color="heading">
                            {svc.name}
                          </Typography>
                          <Typography as="p" variant="caption" color="muted">
                            {svc.tagline}
                          </Typography>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="border-line bg-card flex flex-wrap items-center justify-between gap-2 rounded-lg border px-4 py-3">
                  <Typography as="span" variant="caption" color="muted">
                    Summary
                  </Typography>
                  <Typography as="span" variant="caption" family="mono">
                    {orgSlug}/{projectName} · {selectedRegion.id} ·{" "}
                    {selectedService.defaultResource}
                  </Typography>
                </div>
              </CardContent>
            </Card>
          </StepperPanel>

          <OnboardingFooter onFinish={handleFinish} />
        </GlowStepper>
      </main>
    </div>
  );
}
