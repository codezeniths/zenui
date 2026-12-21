import { describe, expect, it } from "vitest";

import { cn } from "../cn";

describe("cn", () => {
  it("preserves both font-size tokens and semantic text-color tokens", () => {
    expect(cn("text-h5 text-card-foreground")).toBe(
      "text-h5 text-card-foreground",
    );
    expect(cn("text-subtext text-foreground-muted")).toBe(
      "text-subtext text-foreground-muted",
    );
  });

  it("resolves conflicting tokens within the same group", () => {
    expect(cn("text-foreground text-primary-ink")).toBe("text-primary-ink");
    expect(cn("bg-card bg-primary-subtle")).toBe("bg-primary-subtle");
    expect(cn("border-line border-control")).toBe("border-control");
    expect(cn("text-sm text-label")).toBe("text-label");
  });
});
