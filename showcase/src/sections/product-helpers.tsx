import { ArrowRight, Copy } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
} from "@codezeniths/zenui/card";

import { Button } from "@codezeniths/zenui/button";
import { Container } from "@codezeniths/zenui/container";
import { Grid } from "@codezeniths/zenui/grid";
import { Link } from "react-router";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";

import type { ColorRole } from "@/types/roles";

export function CodeCard({
  label,
  code,
  className,
}: {
  label: string;
  code: string;
  className?: string;
}) {
  return (
    <Card className={className}>
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
        <Typography as="span" variant="caption" family="mono" color="muted">
          {label}
        </Typography>
        <Button
          type="button"
          variant="outline"
          size="xs"
          className="gap-1.5"
          onClick={() => {
            void navigator.clipboard?.writeText(code);
            toast.success(`${label} snippet copied`);
          }}
        >
          <Copy className="size-3.5" aria-hidden="true" />
          Copy
        </Button>
      </CardHeader>
      <CardContent>
        <pre className="border-line bg-card-inset overflow-x-auto rounded-lg border p-4 font-mono text-xs leading-relaxed sm:text-sm">
          <code>{code}</code>
        </pre>
      </CardContent>
    </Card>
  );
}

export function ServiceClosingCta({
  title,
  primaryLabel,
  primaryTo,
  secondaryLabel = "Read documentation",
  secondaryTo = "/docs",
}: {
  title: string;
  primaryLabel: string;
  primaryTo: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}) {
  return (
    <section className="border-line bg-section border-t py-16 sm:py-20">
      <Container
        size="full"
        gutter="default"
        align="center"
        containerQuery={false}
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <Typography as="h2" variant="h2" className="text-balance">
            {title}
          </Typography>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="primary">
              <Link to={primaryTo} className="inline-flex items-center gap-2">
                {primaryLabel}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to={secondaryTo}>{secondaryLabel}</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function MetricTiles({
  items,
  accent: _accent,
}: {
  items: readonly { label: string; value: string; hint?: string }[];
  accent?: ColorRole;
}) {
  void _accent;
  return (
    <Grid
      cols="none"
      gap="md"
      className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="border-line bg-card rounded-xl border p-4"
        >
          <Typography as="p" variant="caption" color="muted">
            {item.label}
          </Typography>
          <Typography
            as="p"
            variant="h3"
            family="mono"
            className="mt-1 tabular-nums"
          >
            {item.value}
          </Typography>
          {item.hint ? (
            <Typography as="p" variant="fineprint" family="mono" color="muted">
              {item.hint}
            </Typography>
          ) : null}
        </div>
      ))}
    </Grid>
  );
}
