import { AlertTriangle, CheckCircle2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";

import { Badge } from "@codezeniths/zenui/badge";
import { BellButton } from "@codezeniths/zenui/button/bell-button";
import { Container } from "@codezeniths/zenui/container";
import { DotsRingSpinner } from "@codezeniths/zenui/spinner/dots-ring-spinner";
import { Ripple } from "@codezeniths/zenui/background/ripple";
import { Typography } from "@codezeniths/zenui/typography";

import { INCIDENTS, SERVICES } from "@/data/mock-world";

const UPTIME_BARS = Array.from({ length: 30 }).map((_, i) => i === 27 ? "degraded" : "ok");

export function StatusPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden py-16 sm:py-24">
        <Ripple
          variant="success"
          mainCircleOpacity={0.18}
          className="pointer-events-none absolute inset-0 size-full"
        />
        <Container size="full" gutter="default" align="center" containerQuery={false} className="z-raised relative">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
            <Badge variant="tint" color="warning" dot className="font-mono">
              1 minor incident monitoring · INC-2026-142
            </Badge>
            <Typography as="h1" variant="display" className="text-balance">
              System Status
            </Typography>
            <div className="text-foreground-muted inline-flex items-center gap-2 text-xs font-mono">
              <DotsRingSpinner size={18} color="success" />
              Checking all 5 regional PoPs every 30s
            </div>
            <BellButton />
          </div>
        </Container>
      </section>

      <section className="border-line bg-section border-t py-14 sm:py-20">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-4xl space-y-10">
            <Card>
              <CardHeader>
                <CardTitle>90-day uptime by service</CardTitle>
                <CardDescription>Region: ap-south-1 and global edge</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {SERVICES.map((svc) => (
                  <div key={svc.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 font-medium">
                        {svc.status === "healthy" ? (
                          <CheckCircle2 className="text-success-ink size-3.5" aria-hidden="true" />
                        ) : (
                          <AlertTriangle className="text-warning-ink size-3.5" aria-hidden="true" />
                        )}
                        {svc.name}
                      </span>
                      <span className="font-mono text-foreground-muted tabular-nums">
                        {svc.uptime90d}
                      </span>
                    </div>
                    <div className="flex gap-1" aria-hidden="true">
                      {UPTIME_BARS.map((bar, idx) => (
                        <div
                          key={idx}
                          className={
                            svc.status === "degraded" && bar === "degraded"
                              ? "bg-warning h-5 flex-1 rounded-xs"
                              : "bg-success/75 h-5 flex-1 rounded-xs"
                          }
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Typography as="h2" variant="h3">
                Incident history
              </Typography>
              {INCIDENTS.map((inc) => (
                <Card key={inc.id}>
                  <CardHeader>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant="tint"
                        color={inc.status === "monitoring" ? "warning" : "success"}
                        dot
                      >
                        {inc.status}
                      </Badge>
                      <span className="font-mono text-xs text-foreground-muted">
                        {inc.id} · {inc.startedAt}
                      </span>
                    </div>
                    <CardTitle className="text-base">{inc.title}</CardTitle>
                    <CardDescription>{inc.summary}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
