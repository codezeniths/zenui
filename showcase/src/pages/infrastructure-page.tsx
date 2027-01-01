import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@codezeniths/zenui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@codezeniths/zenui/collapsible";
import {
  StackPanel,
  StackPanelHeader,
  StackPanelPage,
  StackPanelRow,
} from "@codezeniths/zenui/stack-panel";

import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { ChevronDown } from "lucide-react";
import { SlideToConfirm } from "@codezeniths/zenui/button/slide-to-confirm";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";
import { useState } from "react";

export function InfrastructurePage() {
  const [applied, setApplied] = useState(false);

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Typography as="h1" variant="h3">
            Infrastructure stacks
          </Typography>
          <Badge variant="tint" color="gold" dot className="font-mono">
            Terraform 1.11
          </Badge>
        </div>
        <Typography as="p" variant="caption" color="muted">
          Remote state locking, plan diffs, drift alerts, and confirmed production applies.
        </Typography>
      </div>

      {!applied ? (
        <Alert color="warning">
          <AlertTitle>Pending plan on prod-core-stack</AlertTitle>
          <AlertDescription>
            1 resource drifted out of band (max_replicas changed 16 -&gt; 24 on checkout-api).
          </AlertDescription>
        </Alert>
      ) : (
        <Alert color="success">
          <AlertTitle>Stack applied cleanly</AlertTitle>
          <AlertDescription>
            prod-core-stack state v42 committed with zero drift.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="text-base">Managed stacks</CardTitle>
            <CardDescription>Click a stack to inspect recent state versions</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <StackPanel initialPage="root">
              <StackPanelPage id="root">
                <StackPanelHeader title="atlas-prod stacks" />
                <StackPanelRow
                  label="prod-core-stack"
                  detail="v41 · 1 pending"
                  to="prod-core"
                />
                <StackPanelRow
                  label="prod-data-stack"
                  detail="v28 · in sync"
                  to="prod-data"
                />
              </StackPanelPage>
              <StackPanelPage id="prod-core">
                <StackPanelHeader title="prod-core-stack" />
                <StackPanelRow label="v41 · Current" detail="Rohan Desai" />
                <StackPanelRow label="v40" detail="Aarav Mehta" />
              </StackPanelPage>
              <StackPanelPage id="prod-data">
                <StackPanelHeader title="prod-data-stack" />
                <StackPanelRow label="v28 · Current" detail="Nisha Kulkarni" />
              </StackPanelPage>
            </StackPanel>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Apply plan to production</CardTitle>
            <CardDescription>
              Plan: 1 to add, 1 to change, 0 to destroy
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Collapsible defaultOpen>
              <CollapsibleTrigger asChild>
                <Button variant="outline" size="sm" className="w-full justify-between">
                  <span className="font-mono text-xs">View plan diff (atlas.tfplan)</span>
                  <ChevronDown className="size-4" aria-hidden="true" />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="pt-3">
                <pre className="border-line bg-card-inset overflow-x-auto rounded-lg border p-3 font-mono text-xs leading-relaxed">
{`~ vfy_container.checkout_api
    ~ max_replicas = 16 -> 24
+ vfy_postgres_branch.gst_split
    + parent       = "orders-db/main"`}
                </pre>
              </CollapsibleContent>
            </Collapsible>

            <div className="pt-2">
              <SlideToConfirm
                label={applied ? "Applied (v42)" : "Slide to apply plan"}
                confirmingLabel="Applying..."
                doneLabel="Applied v42"
                onConfirm={() => {
                  setApplied(true);
                  toast.success("prod-core-stack applied (v42)");
                }}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
