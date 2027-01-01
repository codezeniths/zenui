import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import type { EmblaCarouselType } from "embla-carousel";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import {
  CarouselAutoplayToggle,
  CarouselDots,
  CarouselNext,
  CarouselPrevious,
} from "../../index";
import { cn, type ColorRole } from "#lib/cn";
import { AspectRatio } from "#components/layout/aspect-ratio";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";

import { Typography } from "#components/primitives/typography";

import type { CarouselRoleTheme, CloudCarouselSlide } from "./cloud-slides";

import { Grid } from "#components/layout/grid";

export type CarouselArrowsMode = "outside" | "inside" | "inline" | "off";
export type CarouselDotsMode = "bullets" | "bars" | "fraction";

export const ARROWS_OPTIONS = [
  { value: "outside", label: "Outside" },
  { value: "inside", label: "Inside" },
  { value: "inline", label: "Inline" },
  { value: "off", label: "Off" },
] as const satisfies ReadonlyArray<{
  value: CarouselArrowsMode;
  label: string;
}>;

export const DOTS_OPTIONS = [
  { value: "bullets", label: "Bullets" },
  { value: "bars", label: "Bars" },
  { value: "fraction", label: "Fraction" },
] as const satisfies ReadonlyArray<{
  value: CarouselDotsMode;
  label: string;
}>;

export function useWorkbenchCarousel(autoplay: boolean, delay = 2000) {
  const [api, setApi] = useState<EmblaCarouselType | undefined>(undefined);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const advanceOnAutoplayRef = useRef(false);

  const syncState = useCallback((embla: EmblaCarouselType) => {
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
  }, []);

  useEffect(() => {
    if (!api) return;
    const rafId = requestAnimationFrame(() => {
      syncState(api);
      if (advanceOnAutoplayRef.current) {
        advanceOnAutoplayRef.current = false;
        if (api.canScrollNext()) {
          api.scrollNext();
        } else {
          api.scrollTo(0);
        }
      }
    });
    api.on("select", syncState);
    api.on("reInit", syncState);

    return () => {
      cancelAnimationFrame(rafId);
      api.off("select", syncState);
      api.off("reInit", syncState);
    };
  }, [api, autoplay, syncState]);

  const triggerAutoplayAdvance = () => {
    advanceOnAutoplayRef.current = true;
  };

  const autoplayPlugins = useMemo(
    () =>
      autoplay
        ? [
            Autoplay({
              delay,
              playOnInit: true,
              stopOnInteraction: false,
              stopOnMouseEnter: false,
              stopOnFocusIn: false,
            }),
          ]
        : [],
    [autoplay, delay],
  );

  return {
    api,
    setApi,
    canPrev,
    canNext,
    triggerAutoplayAdvance,
    autoplayPlugins,
  };
}

export function CloudImageSlideCard({
  slide,
  tone,
  theme,
  compact = false,
  className,
  imageRatio = 2.1,
}: {
  slide: CloudCarouselSlide;
  tone: ColorRole;
  theme: CarouselRoleTheme;
  compact?: boolean;
  className?: string | undefined;
  imageRatio?: number | undefined;
}) {
  const Icon = slide.icon;

  return (
    <Card
      radius="xl"
      className={cn(
        "border-control bg-card shadow-float flex h-full flex-col gap-3 overflow-hidden border pt-0 pb-0 select-none",
        className,
      )}
    >
      <div className="bg-section relative w-full overflow-hidden">
        <AspectRatio
          ratio={imageRatio}
          role="img"
          aria-label={slide.imageAlt}
          className="pointer-events-none size-full bg-cover bg-center select-none"
          style={{
            backgroundImage: `url("${slide.image}")`,
          }}
        />
        <div className="absolute top-2.5 right-2.5">
          <Badge
            variant="solid"
            color={tone}
            size="xs"
            className="shadow-float"
          >
            {slide.status}
          </Badge>
        </div>
      </div>

      <CardHeader className="gap-1 px-4 pt-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <div
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-lg border",
                theme.iconBoxClass,
              )}
            >
              <Icon aria-hidden="true" className="size-4" />
            </div>
            <div className="flex min-w-0 flex-col gap-0.5">
              <Typography
                as="span"
                variant="fineprint"
                weight="semibold"
                className={cn(
                  "leading-none tracking-wider uppercase",
                  theme.accentTextClass,
                )}
              >
                {slide.category}
              </Typography>
              <CardTitle className="truncate font-mono text-xs sm:text-sm">
                {slide.name}
              </CardTitle>
            </div>
          </div>
          {!compact && (
            <CardAction>
              <Typography
                as="span"
                variant="fineprint"
                family="mono"
                color="muted"
                className="hidden xl:inline"
              >
                {slide.region.split(" · ")[0]}
              </Typography>
            </CardAction>
          )}
        </div>
        {!compact && (
          <CardDescription className="line-clamp-2 pt-1 text-xs leading-relaxed">
            {slide.summary}
          </CardDescription>
        )}
      </CardHeader>

      {!compact && (
        <CardContent className="px-4">
          <Grid
            cols="none"
            gap="sm"
            className="border-line bg-card-inset grid-cols-3 rounded-lg border p-2.5"
          >
            {slide.metrics.map((metric) => (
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
                      ? theme.accentTextClass
                      : "text-card-foreground",
                  )}
                >
                  {metric.value}
                </Typography>
              </div>
            ))}
          </Grid>
        </CardContent>
      )}

      <CardFooter className="mt-auto justify-between gap-2 bg-transparent px-4 py-3">
        <Button
          type="button"
          variant="unstyled"
          size="xs"
          className={cn(
            "cursor-pointer rounded-md border px-2.5 transition-colors",
            theme.secondaryButtonClass,
          )}
        >
          {slide.secondaryAction}
        </Button>
        <Button
          type="button"
          variant="unstyled"
          size="xs"
          className={cn(
            "cursor-pointer gap-1 rounded-md border px-2.5 transition-colors",
            theme.primaryButtonClass,
          )}
        >
          {slide.primaryAction}
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </Button>
      </CardFooter>
    </Card>
  );
}

export function CarouselOverlayArrows({
  arrows,
  theme,
  className,
}: {
  arrows: CarouselArrowsMode;
  theme: CarouselRoleTheme;
  className?: string | undefined;
}) {
  if (arrows !== "outside" && arrows !== "inside") return null;
  return (
    <>
      <CarouselPrevious
        placement={arrows}
        className={cn(
          "shadow-float size-9 border",
          theme.secondaryButtonClass,
          className,
        )}
      />
      <CarouselNext
        placement={arrows}
        className={cn(
          "shadow-float size-9 border",
          theme.secondaryButtonClass,
          className,
        )}
      />
    </>
  );
}

export function CarouselBottomControls({
  arrows,
  dotsVariant,
  autoplay,
  theme,
  className,
}: {
  arrows: CarouselArrowsMode;
  dotsVariant: CarouselDotsMode;
  autoplay: boolean;
  theme: CarouselRoleTheme;
  className?: string | undefined;
}) {
  return (
    <div
      className={cn(
        "mt-4 flex flex-wrap items-center justify-center gap-3 pb-1",
        className,
      )}
    >
      {arrows === "inline" && (
        <CarouselPrevious
          placement="inline"
          size="icon-sm-full"
          className={cn("border", theme.secondaryButtonClass)}
        />
      )}
      <CarouselDots
        variant={dotsVariant}
        renderDot={
          dotsVariant === "fraction"
            ? undefined
            : (_index, active) => (
                <div
                  className={cn(
                    "rounded-full transition-all duration-300",
                    dotsVariant === "bars"
                      ? active
                        ? cn("h-1.5 w-8", theme.barActiveClass)
                        : "bg-control hover:bg-foreground-muted h-1.5 w-4"
                      : active
                        ? cn("h-2 w-5", theme.dotActiveClass)
                        : "bg-control hover:bg-foreground-muted size-2",
                  )}
                />
              )
        }
      />
      {arrows === "inline" && (
        <CarouselNext
          placement="inline"
          size="icon-sm-full"
          className={cn("border", theme.secondaryButtonClass)}
        />
      )}
      {autoplay && (
        <CarouselAutoplayToggle
          size="xs"
          className={cn("border", theme.secondaryButtonClass)}
        />
      )}
    </div>
  );
}
