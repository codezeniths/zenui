import { Alert, AlertDescription, AlertTitle } from "@codezeniths/zenui/alert";

import { Badge } from "@codezeniths/zenui/badge";
import { HelpfulRating } from "@codezeniths/zenui/rating/helpful-rating";
import { SaveButton } from "@codezeniths/zenui/button/save-button";
import { ScrollProgress } from "@codezeniths/zenui/scroll-progress";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";

import { BRAND_CLI } from "@/brand";
import { CodeCard } from "@/sections/product-helpers";

export function PostgresQuickstartPage() {
  return (
    <article className="space-y-10">
      <ScrollProgress />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <Badge variant="tint" color="info" dot className="font-mono">
            Quickstart · 5 min
          </Badge>
          <Typography as="h1" variant="display">
            Postgres Quickstart
          </Typography>
          <Typography as="p" variant="lead" color="muted">
            Provision orders-db in ap-south-1, fork a branch, and connect safely.
          </Typography>
        </div>
        <SaveButton label="Save guide" savedLabel="Saved" />
      </div>

      <section id="overview" className="space-y-3">
        <Typography as="h2" variant="h3">
          1. Install the CLI &amp; authenticate
        </Typography>
        <Typography as="p" variant="paragraph" color="muted">
          Authenticate against Northwind Labs so commands scope cleanly to{" "}
          <code className="font-mono text-xs">atlas-prod</code>.
        </Typography>
        <CodeCard
          label="terminal"
          code={`npm install -g @${BRAND_CLI}/cli\n${BRAND_CLI} login`}
        />
      </section>

      <section id="setup" className="space-y-3">
        <Typography as="h2" variant="h3">
          2. Create a database branch
        </Typography>
        <CodeCard
          label="terminal"
          code={`${BRAND_CLI} postgres branch create orders-db feat/gst-split --from main`}
        />
        <Alert color="info">
          <AlertTitle>Copy-on-write storage</AlertTitle>
          <AlertDescription>
            Branching takes ~1.8 seconds and shares blocks with main until rows diverge.
          </AlertDescription>
        </Alert>
      </section>

      <section id="examples" className="space-y-3">
        <Typography as="h2" variant="h3">
          3. Run migrations safely
        </Typography>
        <CodeCard
          label="psql"
          code={`psql "$DATABASE_URL" -c "SELECT version();"`}
        />
      </section>

      <section id="next-steps" className="border-line flex justify-center border-t pt-10">
        <HelpfulRating
          question="Was this quickstart helpful?"
          onSubmit={() => toast.success("Thanks for your feedback")}
        />
      </section>
    </article>
  );
}
