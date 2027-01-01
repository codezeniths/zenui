import { ArrowRight, Globe, Lock, Shield } from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";

import { BackgroundBeams } from "@codezeniths/zenui/background/background-beams";
import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { Container } from "@codezeniths/zenui/container";
import { GradientWashCard } from "@codezeniths/zenui/card/gradient-wash";
import { Grid } from "@codezeniths/zenui/grid";
import { Link } from "react-router";
import { Typography } from "@codezeniths/zenui/typography";

import { REGIONS } from "@/data/mock-world";
import { ServiceClosingCta } from "@/sections/product-helpers";

export function NetworkPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden py-16 sm:py-24">
        <BackgroundBeams
          variant="olive"
          pathOpacity={0.16}
          className="pointer-events-none absolute inset-0 size-full"
        />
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
              <Badge variant="tint" color="olive" dot className="font-mono">
                Edge Network · Anycast · 9 ms global
              </Badge>
              <Typography as="h1" variant="display" className="text-balance">
                Global DNS, TLS, and edge routing in one layer
              </Typography>
              <Typography as="p" variant="lead" color="muted">
                Automatic certificates, CDN cache purge, load balancing, and
                per-path firewall rules across every region.
              </Typography>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" variant="primary">
                  <Link to="/app/domains" className="inline-flex items-center gap-2">
                    Manage domains
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/status">View network status</Link>
                </Button>
              </div>
            </div>

            <GradientWashCard tone="olive" className="p-6">
              <div className="flex items-center justify-between pb-4">
                <span className="inline-flex items-center gap-2 font-mono text-sm font-semibold">
                  <Globe className="text-olive-ink size-4" aria-hidden="true" />
                  Regional PoPs
                </span>
                <Badge variant="tint" color="success" dot>
                  100.0% uptime
                </Badge>
              </div>
              <div className="space-y-2">
                {REGIONS.map((r) => (
                  <div
                    key={r.id}
                    className="border-line bg-card flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-mono font-medium">
                      {r.id} · {r.label}
                    </span>
                    <span className="text-olive-ink font-mono tabular-nums">
                      {r.latencyMs} ms
                    </span>
                  </div>
                ))}
              </div>
            </GradientWashCard>
          </div>
        </Container>
      </section>

      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-7xl">
            <Grid cols={3} gap="lg">
              {[
                {
                  icon: <Globe className="text-olive-ink size-5" aria-hidden="true" />,
                  title: "Domains & Anycast DNS",
                  body: "Instant propagation for A, AAAA, CNAME, TXT, and alias records tied directly to services.",
                },
                {
                  icon: <Lock className="text-olive-ink size-5" aria-hidden="true" />,
                  title: "Zero-touch TLS",
                  body: "Automated root issuance and renewals — zero dropped handshakes on rotation.",
                },
                {
                  icon: <Shield className="text-olive-ink size-5" aria-hidden="true" />,
                  title: "CDN cache & firewall",
                  body: "Purge by path or tag, enforce IP allowlists, and rate-limit abusive traffic at the edge.",
                },
              ].map((c) => (
                <Card key={c.title}>
                  <CardHeader>
                    <div className="bg-olive-subtle mb-2 inline-flex size-10 items-center justify-center rounded-lg">
                      {c.icon}
                    </div>
                    <CardTitle>{c.title}</CardTitle>
                    <CardDescription>{c.body}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </Grid>
          </div>
        </Container>
      </section>

      <ServiceClosingCta
        title="Protect and accelerate every custom domain"
        primaryLabel="Open domains & TLS"
        primaryTo="/app/domains"
      />
    </div>
  );
}
