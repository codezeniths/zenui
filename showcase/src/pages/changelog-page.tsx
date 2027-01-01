import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import { Mark, MarkerText } from "@codezeniths/zenui/typography/marker-text";

import { Badge } from "@codezeniths/zenui/badge";
import { Container } from "@codezeniths/zenui/container";
import { MorphPopover } from "@codezeniths/zenui/button/morph-popover";
import { ScrollProgress } from "@codezeniths/zenui/scroll-progress";
import { StripedPattern } from "@codezeniths/zenui/background/striped-pattern";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";

const RELEASES = [
  {
    date: "Jan 1, 2027",
    tag: "Postgres",
    color: "info" as const,
    title: "Branchable Postgres 17 is generally available",
    highlight: "1.8-second copy-on-write forks",
    body: "Every pull request can now boot a production-sized database branch in ap-south-1 without duplicating underlying storage.",
  },
  {
    date: "Dec 21, 2026",
    tag: "Delivery",
    color: "teal" as const,
    title: "Immutable container registry signing",
    highlight: "zero-config SBOM scanning",
    body: "Builds pushed to registry.internal attach cryptographic provenance and block critical CVEs before canary promotion.",
  },
  {
    date: "Dec 09, 2026",
    tag: "Terraform",
    color: "gold" as const,
    title: "Hourly drift detection alerts",
    highlight: "human-confirmed production applies",
    body: "Console changes that diverge from HCL state now surface inside your stack plan before the next deploy.",
  },
] as const;

export function ChangelogPage() {
  return (
    <div className="bg-background text-foreground relative">
      <ScrollProgress />

      <section className="relative overflow-hidden border-line border-b py-14 sm:py-20">
        <StripedPattern
          variant="subtle"
          fade="bottom"
          className="pointer-events-none absolute inset-0 size-full opacity-55"
        />
        <Container size="2xl" gutter="default" align="center" containerQuery={false} className="z-raised relative">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <Typography as="h1" variant="display">
                Changelog
              </Typography>
              <Typography as="p" variant="lead" color="muted">
                Weekly releases from engineering.
              </Typography>
            </div>
            <MorphPopover
              label="Send feedback"
              onSubmit={() => {
                toast.success("Release feedback received");
              }}
            />
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container size="2xl" gutter="default" align="center" containerQuery={false}>
          <div className="space-y-8">
            {RELEASES.map((rel) => (
              <Card key={rel.title}>
                <CardHeader>
                  <div className="flex items-center gap-2.5">
                    <Typography as="span" variant="caption" family="mono" color="muted">
                      {rel.date}
                    </Typography>
                    <Badge variant="tint" color={rel.color}>
                      {rel.tag}
                    </Badge>
                  </div>
                  <CardTitle>{rel.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <MarkerText>
                    <Typography as="p" variant="paragraph" color="muted">
                      Now shipping{" "}
                      <Mark type="highlight">{rel.highlight}</Mark>. {rel.body}
                    </Typography>
                  </MarkerText>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
