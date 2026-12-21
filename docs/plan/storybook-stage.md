# Storybook presentation stage

Open **Scenes → Presentation Stage** with `bun run dev`. Base is an adjustable preview. Effects compares treatments. Showcase demonstrates a header action connected to the example. The samples use plain elements so the stage works before any public components are implemented.

## Composition

Across 73 reference stage files the shared pieces were context, a canvas and supporting information. Keep feature-specific state, keyboard hints, sample data, integration flows and replay behavior in their respective demos. Use the story kit as the import boundary and keep stage helpers private to Storybook.

```tsx
import { Matrix, Stage, StageItem } from "../../../../storybook/kit";
import { fixtures } from "../../../../storybook/fixtures";

const demo = fixtures.stage;

<Stage
  title={demo.effects.title}
  category={demo.effects.category}
  subtitle={demo.effects.subtitle}
  description={demo.effects.description}
  specs={demo.effects.specs}
  footer={demo.effects.footer}
  align="stretch"
  surface="flat"
>
  <Matrix>
    {demo.samples.map(({ label, classes }) => (
      <StageItem key={label} label={label}>
        <span className={classes}>{demo.status}</span>
      </StageItem>
    ))}
  </Matrix>
</Stage>;
```

- Use one Stage per comparison or scenario. Pass a concise title and children. Add a category, subtitle, description or actions only when useful. Set headingLevel to match the surrounding document. The stage defaults to h2.
- Use specs for short, unique contextual labels. Keep the props table in Storybook. Reserve footer for a hint or live status. Use an accessible button in actions for reset or replay.
- Frame provides a standalone canvas. StageItem pairs content with a label and optional hint. Matrix accepts one to four responsive columns. Section groups several examples under a heading.
- Use toolbar settings for the palette and mode. The inverse surface uses the primary pair. It never switches themes.

| Canvas option | Values                                   | Stage default |
| ------------- | ---------------------------------------- | ------------- |
| surface       | grid, flat, inset, raised, busy, inverse | grid          |
| align         | center, start, stretch, flow             | center        |
| padding       | none, compact, normal, generous          | generous      |
| height        | fit, small, medium, large                | medium        |
| overflow      | visible, hidden, auto                    | visible       |
| boundaryLabel | Optional dashed layout guide             | absent        |

Height sets a minimum. Use fit for compact showcases and stretch for forms or layout demos. Use visible for popovers and focus rings. Reserve hidden for intentionally clipped effects and auto for oversized content. Apply className to the shell or canvasClassName to the canvas. Keep custom styles token-based. Use fixtures for all sample content.

The helpers live in `src/components/_shared/stage/`. They are only available through the internal story kit. No stage CSS, helper or scene belongs in the published package.

## Canvas vs Docs viewMode

- In **Canvas** (`story`) viewMode, `Stage` renders the complete rounded card shell with its header (`data-slot="stage-header"`), canvas (`data-slot="stage-frame"`), and optional footer/specs (`data-slot="stage-footer"`, `data-slot="stage-specs"`).
- In **Docs** (`docs`) viewMode, `.storybook/docs/theme-sync.tsx` sets `data-zen-view="docs"` on `<html>`. `.storybook/docs.css` collapses the duplicate outer border and header bar inside `.sbdocs-preview` so Storybook's `<Canvas>` wraps the stage surface cleanly with compact padding and a hairline specs footer.
- Autodocs are enabled globally in `.storybook/preview.ts` for all `Base`, `Effects`, and `Widgets` stories. `Showcase` stories and full-screen `Scenes` opt out with `tags: ["!autodocs"]`.
