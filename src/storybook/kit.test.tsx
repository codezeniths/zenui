import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import { Frame, Matrix, Stage, StageItem } from "./kit";

describe("Storybook presentation stage", () => {
  it("keeps optional metadata out of minimal previews and labels the region", () => {
    const html = renderToStaticMarkup(
      <Stage title="Example">
        <button>Action</button>
      </Stage>,
    );
    const id = html.match(/aria-labelledby="([^"]+)"/)?.[1];
    expect(id).toBeTruthy();
    expect(html).toContain('<h2 id="' + String(id) + '"');
    expect(html).toContain('data-slot="stage-header"');
    expect(html).not.toContain('data-slot="stage-footer"');
    expect(html).toContain("overflow-visible");
    expect(html).not.toContain("<footer");
    expect(html).not.toContain("stage-actions");
    expect(html).toContain("aria-hidden");
  });
  it("keeps actions and notes outside the clipped canvas", () => {
    const html = renderToStaticMarkup(
      <Stage
        title="Layouts"
        actions={<button>Reset</button>}
        footer="Hint"
        specs={["Compact"]}
        overflow="hidden"
        surface="flat"
        boundaryLabel="Available width"
        headingLevel={3}
      >
        <Matrix columns={2}>
          <StageItem label="First">Content</StageItem>
        </Matrix>
      </Stage>,
    );
    expect(html).toMatch(
      /<h3.*Reset.*overflow-hidden.*Available width.*Content.*First.*Compact.*Hint/,
    );
    expect(html).toContain('data-slot="stage-footer"');
    expect(html).toContain('data-slot="stage-specs"');
    expect(html).not.toContain("<svg");
  });
  it("isolates repeated patterns and keeps inverse surfaces independent of the toolbar", () => {
    const html = renderToStaticMarkup(
      <>
        <Frame surface="grid">One</Frame>
        <Frame surface="busy">Two</Frame>
        <Frame surface="inverse">Three</Frame>
      </>,
    );
    const ids = Array.from(
      html.matchAll(/<pattern id="([^"]+)"/g),
      (m) => m[1],
    );
    expect(new Set(ids).size).toBe(2);
    expect(html).toContain("text-primary-foreground");
    expect(html).not.toContain("data-theme");
  });
});
