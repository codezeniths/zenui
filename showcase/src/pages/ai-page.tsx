import { ArrowRight, Sparkles } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import { lazy, Suspense, useState } from "react";

import { AuroraText } from "@codezeniths/zenui/typography/aurora-text";
import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { Container } from "@codezeniths/zenui/container";
import { Grid } from "@codezeniths/zenui/grid";
import { Link } from "react-router";
import { LiquidGlassTabs } from "@codezeniths/zenui/tabs/liquid-glass-tabs";
import { SparkSpinner } from "@codezeniths/zenui/spinner/spark-spinner";
import { Textarea } from "@codezeniths/zenui/textarea";
import { Typography } from "@codezeniths/zenui/typography";

import { CodeCard, ServiceClosingCta } from "@/sections/product-helpers";

// Lazy-load heavy WebGL effects (Three.js/R3F + optical glass shader).
const CanvasRevealEffect = lazy(() =>
  import("@codezeniths/zenui/background/canvas-reveal-effect").then((m) => ({
    default: m.CanvasRevealEffect,
  })),
);
const LiquidGlassCard = lazy(() =>
  import("@codezeniths/zenui/card/liquid-glass").then((m) => ({
    default: m.LiquidGlassCard,
  })),
);

const MODELS = [
  { name: "llama-3.3-70b-instruct", ctx: "128k", tps: "92 tok/s", price: "$0.65 / 1M" },
  { name: "qwen-2.5-coder-32b", ctx: "64k", tps: "118 tok/s", price: "$0.32 / 1M" },
  { name: "bge-large-en-v1.5", ctx: "8k", tps: "1,400 emb/s", price: "$0.04 / 1M" },
] as const;

export function AiPage() {
  const [prompt, setPrompt] = useState(
    "Summarize why consumer lag rose on order-events partition 7.",
  );
  const [streaming, setStreaming] = useState(false);
  const [answer, setAnswer] = useState(
    "A batch invoice export briefly exceeded single-partition drain capacity, peaking at 1,840 messages. Rebalance completed and lag is draining back toward baseline.",
  );

  const runPlayground = () => {
    setStreaming(true);
    window.setTimeout(() => {
      setAnswer(
        `Analysis for "${prompt.slice(0, 64)}": orders-db latency remained healthy at 2.4 ms while partition 7 drained steadily.`,
      );
      setStreaming(false);
    }, 800);
  };

  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden py-16 sm:py-24">
        <Suspense fallback={null}>
          <div className="pointer-events-none absolute inset-0 size-full opacity-45">
            <CanvasRevealEffect variant="fuchsia" showGradient />
          </div>
        </Suspense>
        <div
          aria-hidden="true"
          className="from-background via-background/40 pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t to-transparent"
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
              <Badge variant="tint" color="fuchsia" dot className="font-mono">
                Vector &amp; AI · ranker-embed · 142 ms
              </Badge>
              <Typography as="h1" variant="display" className="text-balance">
                Private{" "}
                <AuroraText as="span" variant="display">
                  inference &amp; vectors
                </AuroraText>{" "}
                beside your data
              </Typography>
              <Typography as="p" variant="lead" color="muted">
                Open-weight model endpoints and pgvector indexing over your
                existing private network — no third-party data retention.
              </Typography>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" variant="primary">
                  <Link to="/app/new" className="inline-flex items-center gap-2">
                    Enable AI endpoint
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/postgres">See pgvector</Link>
                </Button>
              </div>
            </div>

            <Suspense
              fallback={
                <Card className="p-6">
                  <Typography as="p" variant="caption" color="muted">
                    Loading inference playground...
                  </Typography>
                </Card>
              }
            >
              <LiquidGlassCard className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 font-mono text-sm font-semibold">
                      <Sparkles className="text-fuchsia-ink size-4" aria-hidden="true" />
                      llama-3.3-70b-instruct
                    </div>
                    {streaming ? (
                      <SparkSpinner size={20} color="fuchsia" />
                    ) : (
                      <Badge variant="tint" color="fuchsia" className="font-mono">
                        ready
                      </Badge>
                    )}
                  </div>
                  <Textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows={3}
                    aria-label="Inference prompt"
                  />
                  <div className="border-line bg-card/80 rounded-lg border p-3 text-xs leading-relaxed">
                    {streaming ? "Streaming response tokens..." : answer}
                  </div>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    disabled={streaming}
                    onClick={runPlayground}
                  >
                    Run prompt
                  </Button>
                </div>
              </LiquidGlassCard>
            </Suspense>
          </div>
        </Container>
      </section>

      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-4xl space-y-6">
            <LiquidGlassTabs
              tone="fuchsia"
              defaultValue="inference"
              items={[
                {
                  id: "inference",
                  title: "Inference",
                  content: (
                    <CodeCard
                      label="OpenAI-compatible API"
                      className="mt-4"
                      code={`const res = await fetch("https://ai.internal/v1/chat/completions", {\n  method: "POST",\n  body: JSON.stringify({ model: "llama-3.3-70b-instruct", messages }),\n});`}
                    />
                  ),
                },
                {
                  id: "vector",
                  title: "Vector Search",
                  content: (
                    <CodeCard
                      label="pgvector similarity query"
                      className="mt-4"
                      code={`SELECT id, title, 1 - (embedding <=> $1) AS score\nFROM docs_chunks\nORDER BY embedding <=> $1\nLIMIT 5;`}
                    />
                  ),
                },
                {
                  id: "models",
                  title: "Models",
                  content: (
                    <Grid cols={3} gap="md" className="mt-4">
                      {MODELS.map((m) => (
                        <Card key={m.name}>
                          <CardHeader>
                            <CardTitle className="font-mono text-sm">{m.name}</CardTitle>
                            <CardDescription className="font-mono text-xs">
                              {m.ctx} ctx · {m.tps}
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <Badge variant="tint" color="fuchsia" className="font-mono">
                              {m.price}
                            </Badge>
                          </CardContent>
                        </Card>
                      ))}
                    </Grid>
                  ),
                },
              ]}
            />
          </div>
        </Container>
      </section>

      <ServiceClosingCta
        title="Run private models alongside orders-db"
        primaryLabel="Launch endpoint"
        primaryTo="/app/new"
      />
    </div>
  );
}
