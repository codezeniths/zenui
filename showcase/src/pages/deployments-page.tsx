import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@codezeniths/zenui/alert-dialog";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import {
  ChevronDown,
  Filter,
  GitCommitHorizontal,
  RotateCcw,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@codezeniths/zenui/collapsible";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@codezeniths/zenui/pagination";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@codezeniths/zenui/popover";
import { useState } from "react";

import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { Checkbox } from "@codezeniths/zenui/checkbox";
import { DEPLOYMENTS } from "@/data/mock-world";
import { GlueyTabs } from "@codezeniths/zenui/tabs/gluey-tabs";
import { Label } from "@codezeniths/zenui/label";
import { MorphToast } from "@codezeniths/zenui/toast/morph-toast";
import { SlideToConfirm } from "@codezeniths/zenui/button/slide-to-confirm";
import { StatusSpinner } from "@codezeniths/zenui/spinner/status-spinner";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";
import { WorkflowLoader } from "@codezeniths/zenui/loader/workflow-loader";

type Env = "production" | "staging" | "preview";

const BUILD_STEPS = [
  "Installing dependencies (cached layer 94%)",
  "Running TypeScript check and production build",
  "Scanning container image for high CVEs (0 found)",
  "Shifting traffic across ap-south-1 replicas",
];

function renderDeployList(
  env: Env,
  showRolledBack: boolean,
  onRollback: (commit: string) => void,
) {
  const list = DEPLOYMENTS.filter(
    (d) =>
      d.environment === env && (showRolledBack || d.status !== "rolled-back"),
  );

  if (list.length === 0) {
    return (
      <Card>
        <CardContent className="py-10 text-center">
          <Typography as="p" variant="paragraph" color="muted">
            No deployments match the current filter in {env}.
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {list.map((dep) => {
        const spinnerState =
          dep.status === "live"
            ? "success"
            : dep.status === "building"
              ? "loading"
              : "warning";
        return (
          <Card key={dep.id}>
            <Collapsible>
              <CardHeader className="flex-row flex-wrap items-center justify-between gap-3 space-y-0">
                <div className="flex min-w-0 items-center gap-3">
                  <StatusSpinner
                    status={spinnerState}
                    size={20}
                    label={`Deployment ${dep.commit} status`}
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Typography as="span" variant="label" family="mono">
                        {dep.service}
                      </Typography>
                      <Badge variant="tint" color="teal" size="sm">
                        <GitCommitHorizontal
                          className="mr-1 size-3"
                          aria-hidden="true"
                        />
                        {dep.commit}
                      </Badge>
                    </div>
                    <Typography as="p" variant="caption" color="muted">
                      {dep.branch} · {dep.author} · {dep.deployedAt} ·{" "}
                      {dep.durationSec}s
                    </Typography>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        leftIcon={
                          <RotateCcw className="size-3.5" aria-hidden="true" />
                        }
                      >
                        Rollback
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Rollback {dep.service}?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          Traffic in {dep.environment} will revert to the
                          previous healthy revision immediately. Active requests
                          drain over 15 seconds.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => onRollback(dep.commit)}
                        >
                          Confirm rollback
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>

                  <CollapsibleTrigger asChild>
                    <Button type="button" variant="ghost" size="xs">
                      Build log
                      <ChevronDown className="ml-1 size-3.5" aria-hidden="true" />
                    </Button>
                  </CollapsibleTrigger>
                </div>
              </CardHeader>

              <CollapsibleContent>
                <CardContent className="border-line border-t pt-4">
                  <ul className="space-y-1.5 font-mono text-xs">
                    {BUILD_STEPS.map((line) => (
                      <li key={line} className="text-foreground-muted">
                        <span className="text-success mr-2">✓</span>
                        {line}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>
        );
      })}
    </div>
  );
}

export function DeploymentsPage() {
  const [showRolledBack, setShowRolledBack] = useState(true);
  const [banner, setBanner] = useState<{
    title: string;
    description: string;
    state: "success" | "warning";
  } | null>(null);

  const handleRollback = (commit: string) => {
    setBanner({
      title: `Rollback initiated from ${commit}`,
      description: "Previous healthy revision is draining traffic in ap-south-1.",
      state: "warning",
    });
    toast.warning(`Rolling back ${commit}`);
  };

  const tabs = [
    {
      id: "production",
      title: "Production",
      content: (
        <div className="pt-4">
          {renderDeployList("production", showRolledBack, handleRollback)}
        </div>
      ),
    },
    {
      id: "staging",
      title: "Staging",
      content: (
        <div className="pt-4">
          {renderDeployList("staging", showRolledBack, handleRollback)}
        </div>
      ),
    },
    {
      id: "preview",
      title: "Preview",
      content: (
        <div className="pt-4">
          {renderDeployList("preview", showRolledBack, handleRollback)}
        </div>
      ),
    },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Typography as="h1" variant="h2">
            Deployments
          </Typography>
          <Typography as="p" variant="paragraph" color="muted" className="mt-1">
            Review build pipelines, promote staging revisions, and roll back
            production traffic safely.
          </Typography>
        </div>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="sm"
              leftIcon={<Filter className="size-3.5" aria-hidden="true" />}
            >
              Filters
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-60 space-y-3">
            <Typography as="p" variant="label" color="heading">
              Visibility
            </Typography>
            <div className="flex items-center gap-2">
              <Checkbox
                id="dep-rolled-back"
                checked={showRolledBack}
                onCheckedChange={(v) => setShowRolledBack(v === true)}
              />
              <Label htmlFor="dep-rolled-back">Show rolled-back revisions</Label>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {banner ? (
        <MorphToast
          id="deploy-morph-banner"
          title={banner.title}
          description={banner.description}
          state={banner.state}
          color={banner.state === "success" ? "teal" : "warning"}
          closeButton
          onDismiss={() => setBanner(null)}
          className="max-w-full"
        />
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <GlueyTabs
            items={tabs}
            defaultValue="production"
            tone="teal"
            viscosity="medium"
          />
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Promote to production</CardTitle>
              <CardDescription>
                Slide to promote <span className="font-mono">77a0f1c</span> from
                staging to all ap-south-1 replicas.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <SlideToConfirm
                label="Slide to promote"
                doneLabel="Promoted to prod"
                onConfirm={() => {
                  setBanner({
                    title: "Promoted webhook-ingest@77a0f1c",
                    description:
                      "Canary rollout started across ap-south-1 edge nodes.",
                    state: "success",
                  });
                  toast.success("Production promotion started");
                }}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Active pipeline</CardTitle>
              <CardDescription>feat/tax-round · 84b1d9e</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center py-4">
              <WorkflowLoader
                variant="teal"
                mode="inline"
                label="Build in progress"
              />
              <Typography
                as="p"
                variant="caption"
                color="muted"
                className="mt-3 text-center"
              >
                Running container scan and preview deployment checks.
              </Typography>
            </CardContent>
          </Card>
        </div>
      </div>

      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#prev" onClick={(e) => e.preventDefault()} />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink
              href="#p1"
              isActive
              onClick={(e) => e.preventDefault()}
            >
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#p2" onClick={(e) => e.preventDefault()}>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#next" onClick={(e) => e.preventDefault()} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
