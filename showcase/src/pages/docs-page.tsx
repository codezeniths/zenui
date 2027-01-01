import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";

import { AnimatedShinyText } from "@codezeniths/zenui/typography/animated-shiny-text";
import { ArrowRight } from "lucide-react";
import { Badge } from "@codezeniths/zenui/badge";
import { Grid } from "@codezeniths/zenui/grid";
import { GridPattern } from "@codezeniths/zenui/background/grid-pattern";
import { Link } from "react-router";
import { SearchInput } from "@codezeniths/zenui/search-input";
import { ShinyButton } from "@codezeniths/zenui/button/shiny-button";
import { Typography } from "@codezeniths/zenui/typography";
import { useState } from "react";

import { SERVICES } from "@/data/mock-world";

export function DocsPage() {
  const [query, setQuery] = useState("");
  const filtered = SERVICES.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.tagline.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="space-y-12">
      <div className="border-line relative overflow-hidden rounded-2xl border p-8 sm:p-10">
        <GridPattern
          variant="subtle"
          fade="bottom"
          className="pointer-events-none absolute inset-0 size-full opacity-50"
        />
        <div className="z-raised relative space-y-5">
          <div className="border-line bg-card inline-flex items-center gap-2 rounded-full border px-3 py-1">
            <AnimatedShinyText className="text-xs font-medium">
              New · Postgres 17 branching quickstart
            </AnimatedShinyText>
          </div>
          <Typography as="h1" variant="display">
            Documentation
          </Typography>
          <Typography as="p" variant="lead" color="muted">
            Guides, wire-protocol references, and architecture notes for every
            primitive.
          </Typography>
          <div className="flex flex-wrap items-center gap-3">
            <div className="w-full sm:w-72">
              <SearchInput
                value={query}
                onChange={setQuery}
                placeholder="Search service guides..."
              />
            </div>
            <ShinyButton asChild>
              <Link to="/docs/postgres-quickstart" className="inline-flex items-center gap-1.5">
                Open quickstart
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </ShinyButton>
          </div>
        </div>
      </div>

      <section id="overview" className="space-y-4">
        <Typography as="h2" variant="h3">
          Guides by service
        </Typography>
        <Grid cols={2} gap="md">
          {filtered.map((svc) => (
            <Link key={svc.id} to={svc.route} className="group block">
              <Card className="hover:border-control h-full transition-colors">
                <CardHeader>
                  <Badge variant="tint" color={svc.accent} dot className="w-fit">
                    {svc.shortName}
                  </Badge>
                  <CardTitle className="text-base">{svc.name}</CardTitle>
                  <CardDescription>{svc.tagline}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </Grid>
      </section>
    </div>
  );
}
