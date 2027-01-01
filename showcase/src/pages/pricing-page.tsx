import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@codezeniths/zenui/accordion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@codezeniths/zenui/table";

import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { CardFlip } from "@codezeniths/zenui/card/card-flip";
import { Check } from "lucide-react";
import { Container } from "@codezeniths/zenui/container";
import { Grid } from "@codezeniths/zenui/grid";
import { HoverBorderGradient } from "@codezeniths/zenui/button/hover-border-gradient";
import { Link } from "react-router";
import { LiquidSlider } from "@codezeniths/zenui/slider/liquid-slider";
import { Spotlight } from "@codezeniths/zenui/background/spotlight";
import { StickerTabs } from "@codezeniths/zenui/tabs/sticker-tabs";
import { Switch } from "@codezeniths/zenui/switch";
import { Typography } from "@codezeniths/zenui/typography";
import { useState } from "react";

const PLANS = [
  {
    name: "Free",
    monthly: 0,
    yearly: 0,
    summary: "Side projects and schema experiments.",
    features: ["1 Postgres branch", "500 MB storage", "100k function invokes"],
    quotas: ["Shared CPU", "7-day logs", "Community support"],
  },
  {
    name: "Pro",
    monthly: 29,
    yearly: 24,
    featured: true,
    summary: "Production teams shipping daily.",
    features: ["Unlimited branches", "20 GB Postgres HA", "Zero-egress CDN"],
    quotas: ["4 vCPU burst", "30-day logs", "Email support"],
  },
  {
    name: "Scale",
    monthly: 199,
    yearly: 165,
    summary: "Northwind Labs tier with HA & SLAs.",
    features: ["Multi-AZ failover", "Managed Kubernetes", "Terraform drift alerts"],
    quotas: ["Dedicated nodes", "90-day audit log", "99.99% SLA"],
  },
] as const;

export function PricingPage() {
  const [yearly, setYearly] = useState(false);
  const [computeUnits, setComputeUnits] = useState(35);
  const estimatedUsd = 29 + Math.round(computeUnits * 2.4);

  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden py-16 sm:py-24">
        <Spotlight
          variant="primary"
          className="pointer-events-none absolute inset-0 size-full opacity-55"
        />
        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
          className="z-raised relative"
        >
          <div className="mx-auto max-w-6xl space-y-10">
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
              <Badge variant="tint" color="primary" className="font-mono">
                Transparent usage billing
              </Badge>
              <Typography as="h1" variant="display" className="text-balance">
                Simple plans that scale with traffic
              </Typography>
              <Typography as="p" variant="lead" color="muted">
                Start free, upgrade seamlessly, and never pay egress penalties.
              </Typography>
              <div className="inline-flex items-center gap-3 pt-2">
                <span className={!yearly ? "font-medium" : "text-foreground-muted"}>
                  Monthly
                </span>
                <Switch
                  id="billing-cycle"
                  checked={yearly}
                  onCheckedChange={setYearly}
                  aria-label="Toggle yearly billing"
                />
                <span className={yearly ? "font-medium" : "text-foreground-muted"}>
                  Yearly <Badge variant="tint" color="success">-17%</Badge>
                </span>
              </div>
            </div>

            <Grid
              cols="none"
              gap="lg"
              className="grid-cols-1 justify-items-center lg:grid-cols-3"
            >
              {PLANS.map((plan) => {
                const price = yearly ? plan.yearly : plan.monthly;
                return (
                  <CardFlip
                    key={plan.name}
                    label={`${plan.name} plan details`}
                    faceClassName="border-line bg-card rounded-2xl border p-6"
                    front={
                      <div className="flex h-full flex-col justify-between">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <Typography as="h2" variant="h4">
                              {plan.name}
                            </Typography>
                            {"featured" in plan && plan.featured ? (
                              <Badge variant="tint" color="primary">
                                Popular
                              </Badge>
                            ) : null}
                          </div>
                          <div className="flex items-baseline gap-1">
                            <Typography as="span" variant="h1" family="mono" className="tabular-nums">
                              ${price}
                            </Typography>
                            <Typography as="span" variant="caption" color="muted">
                              /mo
                            </Typography>
                          </div>
                          <Typography as="p" variant="caption" color="muted">
                            {plan.summary}
                          </Typography>
                          <ul className="space-y-2 text-xs">
                            {plan.features.map((f) => (
                              <li key={f} className="flex items-center gap-2">
                                <Check className="text-success-ink size-3.5 shrink-0" aria-hidden="true" />
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="space-y-2">
                          {"featured" in plan && plan.featured ? (
                            <HoverBorderGradient asChild className="w-full justify-center">
                              <Link to="/sign-up">Choose {plan.name}</Link>
                            </HoverBorderGradient>
                          ) : (
                            <Button asChild variant="outline" className="w-full">
                              <Link to="/sign-up">Choose {plan.name}</Link>
                            </Button>
                          )}
                          <Typography as="p" variant="fineprint" color="muted" align="center">
                            Click or flip card for quotas
                          </Typography>
                        </div>
                      </div>
                    }
                    back={
                      <div className="flex h-full flex-col justify-between">
                        <div className="space-y-4">
                          <Typography as="h3" variant="h5">
                            {plan.name} quotas
                          </Typography>
                          <ul className="space-y-2.5 text-sm">
                            {plan.quotas.map((q) => (
                              <li key={q} className="border-line border-b pb-2 font-mono text-xs">
                                {q}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <Typography as="p" variant="caption" color="muted">
                          Click to flip back
                        </Typography>
                      </div>
                    }
                  />
                );
              })}
            </Grid>
          </div>
        </Container>
      </section>

      {/* Usage estimator with LiquidSlider */}
      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="space-y-4">
              <Typography as="h2" variant="h2">
                Estimate monthly compute
              </Typography>
              <Typography as="p" variant="paragraph" color="muted">
                Dial projected container and database capacity to preview your invoice.
              </Typography>
              <Card>
                <CardHeader>
                  <CardDescription>Projected total</CardDescription>
                  <CardTitle className="font-mono text-4xl tabular-nums">
                    ${estimatedUsd}
                    <span className="text-foreground-muted text-sm font-normal"> /mo</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="font-mono text-xs text-foreground-muted">
                  Includes Pro base ($29) + {computeUnits} compute units
                </CardContent>
              </Card>
            </div>
            <div className="flex justify-center">
              <LiquidSlider
                value={computeUnits}
                onValueChange={setComputeUnits}
                min={0}
                max={100}
                label="Compute units"
                className="h-72"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Comparison & FAQ */}
      <section className="py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-4xl space-y-12">
            <StickerTabs
              tone="primary"
              defaultValue="compare"
              items={[
                {
                  id: "compare",
                  title: "Comparison",
                  content: (
                    <Card className="mt-4 overflow-hidden">
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Capability</TableHead>
                              <TableHead>Free</TableHead>
                              <TableHead>Pro</TableHead>
                              <TableHead>Scale</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {[
                              ["Postgres branching", "1", "Unlimited", "Unlimited"],
                              ["Edge CDN egress", "10 GB", "Zero fee", "Zero fee"],
                              ["Managed Kubernetes", "—", "Add-on", "Included"],
                              ["Audit retention", "7 days", "30 days", "90 days"],
                            ].map(([cap, f, p, s]) => (
                              <TableRow key={cap}>
                                <TableCell>{cap}</TableCell>
                                <TableCell className="font-mono text-xs">{f}</TableCell>
                                <TableCell className="font-mono text-xs">{p}</TableCell>
                                <TableCell className="font-mono text-xs">{s}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </Card>
                  ),
                },
                {
                  id: "limits",
                  title: "Add-ons",
                  content: (
                    <Card className="mt-4 p-6 text-sm text-foreground-muted">
                      Read replicas ($45/mo), dedicated IPs ($12/mo), and SSO/SAML seats ($8/seat).
                    </Card>
                  ),
                },
              ]}
            />

            <div className="space-y-4">
              <Typography as="h2" variant="h3">
                Frequently asked questions
              </Typography>
              <Accordion type="single" collapsible>
                <AccordionItem value="q1">
                  <AccordionTrigger>Do you charge bandwidth egress fees?</AccordionTrigger>
                  <AccordionContent>
                    No. Object storage and edge CDN reads include zero egress fees across all paid plans.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="q2">
                  <AccordionTrigger>Can I start on Containers and upgrade to Kubernetes later?</AccordionTrigger>
                  <AccordionContent>
                    Yes. Every container service exports clean Kubernetes manifests with matching secrets and private DNS.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="q3">
                  <AccordionTrigger>Where are atlas-prod databases hosted?</AccordionTrigger>
                  <AccordionContent>
                    Default deployments run in Mumbai (ap-south-1), with Singapore, Frankfurt, Virginia, and Oregon available.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
