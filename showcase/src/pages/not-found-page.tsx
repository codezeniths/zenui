import { lazy, Suspense } from "react";

import { Button } from "@codezeniths/zenui/button";
import { Link } from "react-router";
import { TextHoverEffect } from "@codezeniths/zenui/typography/text-hover-effect";
import { Typography } from "@codezeniths/zenui/typography";

// Lazy-load WebGL2 fluid ink simulation.
const InkBackground = lazy(() =>
  import("@codezeniths/zenui/background/ink-background").then((m) => ({
    default: m.InkBackground,
  })),
);

export function NotFoundPage() {
  return (
    <div className="bg-background relative flex min-h-[75vh] flex-col items-center justify-center overflow-hidden px-4 py-20 text-center">
      <Suspense fallback={null}>
        <div className="pointer-events-none absolute inset-0 size-full opacity-40">
          <InkBackground text="" />
        </div>
      </Suspense>

      <div className="z-raised relative flex w-full max-w-2xl flex-col items-center gap-6">
        <div className="h-36 w-full sm:h-48">
          <TextHoverEffect text="404" />
        </div>
        <Typography as="p" variant="lead" color="muted">
          That route isn&apos;t running in this region.
        </Typography>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" variant="primary">
            <Link to="/">Back to home</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/app">Open console</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
