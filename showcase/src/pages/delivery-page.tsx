import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";

import { ArrowRight } from "lucide-react";

import { BackgroundPaths } from "@codezeniths/zenui/background/background-paths";
import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { Container } from "@codezeniths/zenui/container";
import { Grid } from "@codezeniths/zenui/grid";
import { Link } from "react-router";
import { ShineBorderCard } from "@codezeniths/zenui/card/shine-border";
import { Typography } from "@codezeniths/zenui/typography";
import { WorkflowLoader } from "@codezeniths/zenui/loader/workflow-loader";

import { ServiceClosingCta } from "@/sections/product-helpers";

export function DeliveryPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden py-16 sm:py-24">
        <BackgroundPaths
          variant="teal"
          className="pointer-events-none absolute inset-0 size-full opacity-55"
        >
          {null}
        </BackgroundPaths>
        <div
          aria-hidden="true"
          className="from-background via-background/30 pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t to-transparent"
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
              <Badge variant="tint" color="teal" dot className="font-mono">
                Delivery · checkout-pipeline · 22 s builds
              </Badge>
              <Typography as="h1" variant="display" className="text-balance">
                From git push to verified production
              </Typography>
              <Typography as="p" variant="lead" color="muted">
                Signed container builds, private registry scanning, isolated PR
                previews, and instant rollbacks in one unified workflow.
              </Typography>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" variant="primary">
                  <Link to="/app/deployments" className="inline-flex items-center gap-2">
                    Open deployments
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/app/registry">Browse registry</Link>
                </Button>
              </div>
            </div>

            <ShineBorderCard tone="teal" className="p-6">
              <WorkflowLoader
                color="teal"
                steps={[
                  "Cloning checkout-api@91f4c2a",
                  "Building signed container image",
                  "Scanning SBOM & CVEs",
                  "Promoting canary to ap-south-1",
                ]}
              />
            </ShineBorderCard>
          </div>
        </Container>
      </section>

      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-7xl">
            <Grid cols={3} gap="lg">
              {[
                {
                  title: "Private container registry",
                  body: "Immutable tags, provenance signing, and automated vulnerability reports on every push.",
                },
                {
                  title: "Preview environments",
                  body: "Every pull request spins up a live HTTPS URL paired with its own Postgres branch.",
                },
                {
                  title: "One-step rollbacks",
                  body: "Shift traffic back to any previous healthy revision in seconds with full audit trails.",
                },
              ].map((item) => (
                <Card key={item.title}>
                  <CardHeader>
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription>{item.body}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </Grid>
          </div>
        </Container>
      </section>

      <ServiceClosingCta
        title="Ship safer builds with every merge"
        primaryLabel="View deployments"
        primaryTo="/app/deployments"
      />
    </div>
  );
}
