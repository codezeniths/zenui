import { ArrowUpRight } from "lucide-react";

import {
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../index";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type { CloudServiceCardData } from "./cloud-services";

import { Grid } from "#components/layout/grid";

export interface CloudServiceCardBodyProps {
  service: CloudServiceCardData;
  onPrimaryAction?: (() => void) | undefined;
  onSecondaryAction?: (() => void) | undefined;
}

/**
 * Shared cloud-platform card anatomy built strictly from base Card, Badge,
 * Button, and Typography primitives so every effect story showcases real,
 * fully themed service cards instead of placeholder text.
 */
export function CloudServiceCardBody({
  service,
  onPrimaryAction,
  onSecondaryAction,
}: CloudServiceCardBodyProps) {
  const Icon = service.icon;

  return (
    <>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-lg border",
                service.theme.iconBoxClass,
              )}
            >
              <Icon aria-hidden="true" className="size-5" />
            </div>
            <div className="flex min-w-0 flex-col gap-0.5">
              <Typography
                as="span"
                variant="fineprint"
                weight="semibold"
                className={cn(
                  "tracking-wider uppercase",
                  service.theme.accentTextClass,
                )}
              >
                {service.serviceKind}
              </Typography>
              <CardTitle className="truncate font-mono text-sm">
                {service.title}
              </CardTitle>
            </div>
          </div>
          <CardAction>
            <Badge variant="tint" color={service.tone} size="sm">
              {service.statusLabel}
            </Badge>
          </CardAction>
        </div>
        <CardDescription className="pt-1.5">
          {service.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        <Grid
          cols="none"
          gap="sm"
          className="border-line bg-card-inset grid-cols-3 rounded-lg border p-3"
        >
          {service.metrics.map((metric) => (
            <div key={metric.label} className="flex min-w-0 flex-col gap-0.5">
              <Typography
                as="span"
                variant="fineprint"
                color="muted"
                className="truncate"
              >
                {metric.label}
              </Typography>
              <Typography
                as="span"
                variant="caption"
                family="mono"
                weight="semibold"
                className={cn(
                  "truncate",
                  metric.highlight
                    ? service.theme.accentTextClass
                    : "text-card-foreground",
                )}
              >
                {metric.value}
              </Typography>
            </div>
          ))}
        </Grid>
        <Typography
          as="span"
          variant="fineprint"
          family="mono"
          color="muted"
          className="px-0.5"
        >
          Region · {service.region}
        </Typography>
      </CardContent>

      <CardFooter className="justify-between gap-2 bg-transparent">
        <Button
          type="button"
          variant="unstyled"
          size="sm"
          onClick={onSecondaryAction}
          className={cn(
            "cursor-pointer rounded-md border px-3 transition-colors",
            service.theme.secondaryButtonClass,
          )}
        >
          {service.secondaryAction}
        </Button>
        <Button
          type="button"
          variant="unstyled"
          size="sm"
          onClick={onPrimaryAction}
          className={cn(
            "cursor-pointer gap-1.5 rounded-md border px-3 transition-colors",
            service.theme.primaryButtonClass,
          )}
        >
          {service.primaryAction}
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </Button>
      </CardFooter>
    </>
  );
}
