import { ArrowRight } from "lucide-react";

import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { CardSpotlight } from "@codezeniths/zenui/card/card-spotlight";
import { Container } from "@codezeniths/zenui/container";
import { Grid } from "@codezeniths/zenui/grid";
import { Link } from "react-router";
import { StripedPattern } from "@codezeniths/zenui/background/striped-pattern";
import { TypingAnimation } from "@codezeniths/zenui/typography/typing-animation";
import { Typography } from "@codezeniths/zenui/typography";

import { CodeCard, ServiceClosingCta } from "@/sections/product-helpers";

const HCL = `resource "vfy_postgres" "orders" {
  name    = "orders-db"
  region  = "ap-south-1"
  plan    = "ha-4vcpu-16gb"
  backups = true
}`;

export function TerraformPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden py-16 sm:py-24">
        <StripedPattern
          variant="gold"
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
          <div className="mx-auto max-w-7xl space-y-10">
            <div className="max-w-3xl space-y-5">
              <Badge variant="tint" color="gold" dot className="font-mono">
                Terraform Provider · prod-core-stack
              </Badge>
              <Typography as="h1" variant="display" className="text-balance">
                Infrastructure as code with drift guardrails
              </Typography>
              <Typography as="p" variant="lead" color="muted">
                Encrypted remote state, automatic locking, reusable modules, and
                human-confirmed applies wired straight into your control plane.
              </Typography>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" variant="primary">
                  <Link to="/app/infrastructure" className="inline-flex items-center gap-2">
                    Inspect stacks
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/docs">Provider docs</Link>
                </Button>
              </div>
            </div>

            <Grid cols={2} gap="md">
              <CodeCard label="main.tf" code={HCL} />
              <div className="border-line bg-card shadow-float flex flex-col justify-between rounded-xl border p-5 font-mono text-xs leading-relaxed">
                <div className="space-y-2">
                  <div className="text-foreground-muted">
                    $ <TypingAnimation
                      words={["terraform plan -out=atlas.tfplan"]}
                      typeSpeed={40}
                      as="span"
                      family="mono"
                    />
                  </div>
                  <div className="text-gold-ink pt-2">
                    ~ vfy_container.checkout_api
                  </div>
                  <div className="pl-3 text-foreground-muted">
                    ~ max_replicas = 16 -&gt; 24
                  </div>
                  <div className="text-success-ink pt-1">
                    + vfy_postgres_branch.gst_split
                  </div>
                  <div className="border-line text-foreground border-t pt-3">
                    Plan: 1 to add, 1 to change, 0 to destroy.
                  </div>
                </div>
              </div>
            </Grid>
          </div>
        </Container>
      </section>

      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-7xl">
            <Grid cols={3} gap="lg">
              {[
                {
                  title: "Private module registry",
                  body: "Version hardened Postgres, Redis, and VPC modules shared across Northwind Labs.",
                },
                {
                  title: "Remote state & locking",
                  body: "Encrypted state backend with automatic lease locking prevents concurrent apply races.",
                },
                {
                  title: "Continuous drift detection",
                  body: "Hourly plan runs alert immediately if console or CLI changes diverge from HCL.",
                },
              ].map((m) => (
                <CardSpotlight key={m.title} tone="gold" className="p-6">
                  <Typography as="h3" variant="h5">
                    {m.title}
                  </Typography>
                  <Typography as="p" variant="caption" color="muted" className="mt-2">
                    {m.body}
                  </Typography>
                </CardSpotlight>
              ))}
            </Grid>
          </div>
        </Container>
      </section>

      <ServiceClosingCta
        title="Review plans before anything touches production"
        primaryLabel="Open infrastructure"
        primaryTo="/app/infrastructure"
      />
    </div>
  );
}
