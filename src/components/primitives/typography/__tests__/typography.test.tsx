import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { createRef } from "react";

import {
  Blockquote,
  Caption,
  Code,
  createTypography,
  DEFAULT_TAG_MAP,
  Display,
  Fineprint,
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  Kbd,
  Label,
  Lead,
  P,
  Paragraph,
  Subtext,
  Text,
  Typography,
  typographyVariants,
} from "../index";

describe("Typography base component", () => {
  it("renders a default paragraph with data-slot and semantic classes", () => {
    render(<Typography>Baseline paragraph text</Typography>);
    const el = screen.getByText("Baseline paragraph text");
    expect(el.tagName).toBe("P");
    expect(el).toHaveAttribute("data-slot", "typography");
    expect(el).toHaveClass("text-p", "font-sans", "text-foreground");
  });

  it("supports semantic tag overriding via as while keeping data-slot", () => {
    render(
      <Typography variant="display" as="h2">
        Section hero
      </Typography>,
    );
    const el = screen.getByRole("heading", { level: 2, name: "Section hero" });
    expect(el).toHaveAttribute("data-slot", "typography");
    expect(el).toHaveClass("text-display", "text-foreground-emphasis");
  });

  it("resolves default semantic tags for every variant in DEFAULT_TAG_MAP", () => {
    for (const [variant, expectedTag] of Object.entries(DEFAULT_TAG_MAP)) {
      const { unmount } = render(
        <Typography variant={variant as keyof typeof DEFAULT_TAG_MAP}>
          Sample {variant}
        </Typography>,
      );
      const el = screen.getByText(`Sample ${variant}`);
      expect(el.tagName.toLowerCase()).toBe(expectedTag);
      unmount();
    }
  });

  it("forwards ref, native props, and merges className cleanly", () => {
    const ref = createRef<HTMLParagraphElement>();
    render(
      <Typography
        ref={ref}
        id="intro-copy"
        data-testid="typed"
        className="text-primary-ink"
      >
        Forwarded copy
      </Typography>,
    );
    const el = screen.getByTestId("typed");
    expect(ref.current).toBe(el);
    expect(el).toHaveAttribute("id", "intro-copy");
    expect(el).toHaveClass("text-primary-ink", "text-p");
    expect(el).not.toHaveClass("text-foreground");
  });

  it("supports asChild composition without wrapper elements and forwards child ref", () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Typography asChild variant="subtext" color="primary-ink">
        <a ref={ref} href="/overview">
          Overview link
        </a>
      </Typography>,
    );
    const link = screen.getByRole("link", { name: "Overview link" });
    expect(link.tagName).toBe("A");
    expect(ref.current).toBe(link);
    expect(link).toHaveAttribute("href", "/overview");
    expect(link).toHaveAttribute("data-slot", "typography");
    expect(link).toHaveClass("text-subtext", "text-primary-ink");
  });

  it("supports neutral, ink, ink-muted, ink-subtle, and foreground color tokens", () => {
    const { rerender } = render(
      <Typography color="muted">Neutral muted</Typography>,
    );
    expect(screen.getByText("Neutral muted")).toHaveClass(
      "text-foreground-muted",
    );

    rerender(<Typography color="success-ink">Success ink</Typography>);
    expect(screen.getByText("Success ink")).toHaveClass("text-success-ink");

    rerender(
      <Typography color="success-ink-muted">Success ink muted</Typography>,
    );
    expect(screen.getByText("Success ink muted")).toHaveClass(
      "text-success-ink-muted",
    );

    rerender(
      <Typography color="success-ink-subtle">Success ink subtle</Typography>,
    );
    expect(screen.getByText("Success ink subtle")).toHaveClass(
      "text-success-ink-subtle",
    );

    rerender(
      <Typography color="primary-foreground">Primary foreground</Typography>,
    );
    expect(screen.getByText("Primary foreground")).toHaveClass(
      "text-primary-foreground",
    );
  });

  it("applies font family, weight, alignment, truncation, transform, italic, and underline", () => {
    render(
      <Typography
        family="mono"
        weight="semibold"
        align="center"
        truncate="clamp-2"
        transform="uppercase"
        italic
        underline="always"
      >
        Formatted line
      </Typography>,
    );
    expect(screen.getByText("Formatted line")).toHaveClass(
      "font-mono",
      "font-semibold",
      "text-center",
      "line-clamp-2",
      "uppercase",
      "italic",
      "underline",
    );
  });

  it("renders all semantic element helpers and custom createTypography helpers", () => {
    const CustomNote = createTypography("caption", "figcaption");
    render(
      <div>
        <Display>Hero</Display>
        <H1>Title 1</H1>
        <H2>Title 2</H2>
        <H3>Title 3</H3>
        <H4>Title 4</H4>
        <H5>Title 5</H5>
        <H6>Title 6</H6>
        <Lead>Lead summary</Lead>
        <Paragraph>Paragraph copy</Paragraph>
        <P>Alias copy</P>
        <Text>Inline text</Text>
        <Subtext>Supporting text</Subtext>
        <Caption>Figure caption</Caption>
        <Fineprint>Legal note</Fineprint>
        <Code>bun test</Code>
        <Kbd>Ctrl+K</Kbd>
        <Blockquote cite="https://example.com">Quoted line</Blockquote>
        <Label htmlFor="email-field">Email</Label>
        <input id="email-field" type="text" />
        <CustomNote>Custom figcaption</CustomNote>
      </div>,
    );

    expect(screen.getByText("Hero").tagName).toBe("H1");
    expect(screen.getByText("Title 1").tagName).toBe("H1");
    expect(screen.getByText("Title 2").tagName).toBe("H2");
    expect(screen.getByText("Title 3").tagName).toBe("H3");
    expect(screen.getByText("Title 4").tagName).toBe("H4");
    expect(screen.getByText("Title 5").tagName).toBe("H5");
    expect(screen.getByText("Title 6").tagName).toBe("H6");
    expect(screen.getByText("Lead summary").tagName).toBe("P");
    expect(screen.getByText("Paragraph copy").tagName).toBe("P");
    expect(screen.getByText("Alias copy").tagName).toBe("P");
    expect(screen.getByText("Inline text").tagName).toBe("SPAN");
    expect(screen.getByText("Supporting text").tagName).toBe("SPAN");
    expect(screen.getByText("Figure caption").tagName).toBe("SPAN");
    expect(screen.getByText("Legal note").tagName).toBe("SMALL");
    expect(screen.getByText("bun test").tagName).toBe("CODE");
    expect(screen.getByText("Ctrl+K").tagName).toBe("KBD");
    expect(screen.getByText("Quoted line").tagName).toBe("BLOCKQUOTE");
    expect(screen.getByText("Quoted line")).toHaveAttribute(
      "cite",
      "https://example.com",
    );
    expect(screen.getByText("Email").tagName).toBe("LABEL");
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByText("Custom figcaption").tagName).toBe("FIGCAPTION");
  });

  it("exposes typographyVariants helper and passes axe accessibility audit", async () => {
    expect(typographyVariants({ variant: "code" })).toContain("font-mono");
    const { container } = render(
      <article>
        <H1>Document Title</H1>
        <Lead>Summary sentence for readers.</Lead>
        <Paragraph>
          Run <Code>bun run verify</Code> or press <Kbd>Enter</Kbd>.
        </Paragraph>
      </article>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
