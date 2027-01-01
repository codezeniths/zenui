import { ArrowRight, FileImage, Folder, HardDrive } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import {
  CardBody,
  CardContainer,
  CardItem,
} from "@codezeniths/zenui/card/perspective-card";
import {
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@codezeniths/zenui/carousel";

import { AspectRatio } from "@codezeniths/zenui/aspect-ratio";
import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { Container } from "@codezeniths/zenui/container";
import { CoverflowCarousel } from "@codezeniths/zenui/carousel/coverflow-carousel";
import { DotField } from "@codezeniths/zenui/background/dot-field";
import { Link } from "react-router";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";
import { UploadInput } from "@codezeniths/zenui/upload-input";

import { ServiceClosingCta } from "@/sections/product-helpers";

const ASSETS = [
  { name: "hero-banner.avif", size: "148 KB", cache: "HIT · 98%" },
  { name: "invoice-2026-12.pdf", size: "312 KB", cache: "Signed URL" },
  { name: "catalog-grid.webp", size: "84 KB", cache: "HIT · 99%" },
  { name: "release-notes.json", size: "24 KB", cache: "Edge gzip" },
] as const;

export function StoragePage() {
  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden py-16 sm:py-24">
        <DotField
          variant="amber"
          className="pointer-events-none absolute inset-0 size-full opacity-55"
        >
          {null}
        </DotField>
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
              <Badge variant="tint" color="amber" dot className="font-mono">
                Object Storage · media · 1.42 TB
              </Badge>
              <Typography as="h1" variant="display" className="text-balance">
                Zero-egress object storage at the edge
              </Typography>
              <Typography as="p" variant="lead" color="muted">
                S3-compatible buckets paired with signed uploads, edge caching,
                and instant AVIF/WebP transforms.
              </Typography>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" variant="primary">
                  <Link to="/app/new" className="inline-flex items-center gap-2">
                    Create bucket
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/docs">S3 compatibility</Link>
                </Button>
              </div>
            </div>

            <CardContainer containerClassName="py-2">
              <CardBody className="border-line bg-card shadow-float h-auto w-full rounded-2xl border p-5">
                <CardItem translateZ="30" className="flex w-full items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-sm font-semibold">
                    <Folder className="text-amber-ink size-4" aria-hidden="true" />
                    media / prod-assets
                  </div>
                  <Badge variant="tint" color="amber" className="font-mono">
                    97.1% HIT
                  </Badge>
                </CardItem>
                <CardItem translateZ="45" className="mt-4 w-full space-y-2">
                  {ASSETS.map((a) => (
                    <div
                      key={a.name}
                      className="border-line bg-card-inset flex items-center justify-between rounded-lg border px-3 py-2 text-xs"
                    >
                      <span className="inline-flex items-center gap-2 font-mono">
                        <FileImage className="text-amber-ink size-3.5" aria-hidden="true" />
                        {a.name}
                      </span>
                      <span className="text-foreground-muted font-mono">
                        {a.size}
                      </span>
                    </div>
                  ))}
                </CardItem>
              </CardBody>
            </CardContainer>
          </div>
        </Container>
      </section>

      {/* Upload flow */}
      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-2xl space-y-6 text-center">
            <div className="space-y-2">
              <Typography as="h2" variant="h2">
                Direct presigned uploads
              </Typography>
              <Typography as="p" variant="paragraph" color="muted">
                Stream objects directly into ap-south-1 without buffering through
                your application servers.
              </Typography>
            </div>
            <Card className="p-6 text-left">
              <CardContent className="p-0">
                <UploadInput
                  onFilesChange={(files) => {
                    if (files.length) {
                      toast.success(`Queued ${files.length} file(s) for media bucket`);
                    }
                  }}
                />
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* Asset previews with CoverflowCarousel */}
      <section className="overflow-x-clip py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-6xl space-y-8">
            <Typography as="h2" variant="h2" align="center">
              Cached asset previews
            </Typography>
            <div className="relative overflow-hidden sm:overflow-visible sm:px-12">
              <CoverflowCarousel>
                <CarouselContent className="-ml-4">
                  {ASSETS.map((a) => (
                    <CarouselItem key={a.name} className="pl-4 md:basis-1/2 lg:basis-1/3">
                      <Card>
                        <CardHeader className="pb-3">
                          <AspectRatio ratio={16 / 9}>
                            <div className="bg-amber-subtle text-amber-ink border-amber-muted flex size-full items-center justify-center rounded-lg border">
                              <HardDrive className="size-8" aria-hidden="true" />
                            </div>
                          </AspectRatio>
                          <CardTitle className="pt-2 font-mono text-sm">
                            {a.name}
                          </CardTitle>
                          <CardDescription className="font-mono text-xs">
                            {a.size} · {a.cache}
                          </CardDescription>
                        </CardHeader>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:inline-flex" />
                <CarouselNext className="hidden sm:inline-flex" />
              </CoverflowCarousel>
            </div>
          </div>
        </Container>
      </section>

      <ServiceClosingCta
        title="Serve global media with zero egress fees"
        primaryLabel="Open storage bucket"
        primaryTo="/app/new"
      />
    </div>
  );
}
