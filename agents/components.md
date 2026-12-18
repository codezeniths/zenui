# Writing ZenUI components

Read this before adding components or changing public imports. The examples use a hypothetical Card and Typography.

## Layout

Keep one folder per component family in `src/components/<category>/<slug>/`. Choose a globally unique, lowercase kebab-case slug. Categories organize the source. Moving a component between categories should preserve its public import. Reserve `theme`, `hooks`, `utils`, `styles` and `package.json`. Keep private shared code in `_shared`.

```text
src/components/layout/card/
  index.ts
  card.tsx
  card.css
  effects/glow.tsx
  stories/card.stories.tsx
  __tests__/card.test.tsx
```

Create CSS and effects only when needed. Keep simple props with the component. Extract a local types file when several modules share them.

## Imports and exports

Use the family entry point for another component. Use the source alias for shared modules and relative paths for siblings. Avoid importing your own index from inside an implementation.

```tsx
// src/components/layout/card/card.tsx
import { Typography, type TypographyProps } from "@/components/core/typography";

export interface CardProps {
  title: TypographyProps["text"];
}

export function Card({ title }: CardProps) {
  return (
    <article className="zen-card">
      <Typography text={title} />
    </article>
  );
}
```

```ts
// src/components/layout/card/index.ts
export { Card, type CardProps } from "./card.js";
```

Use named exports for the family, including compound parts and public types. Keep helpers private. Avoid wildcard exports, category barrels, global barrels, cross-component private paths and imports from the published package inside library source. Keep dependencies acyclic.

Consumers use the following imports.

```ts
import { Card, type CardProps } from "@codezeniths/zenui/card";
import { Glow } from "@codezeniths/zenui/card/effects/glow";
```

Direct `.ts` and `.tsx` files under `effects/` are independent public entries. Use a leading underscore for private effect helpers. Keep the base component independent of effects. Stories and tests belong in their own sibling directories.

## React and styles

- Keep static markup server-compatible. Add `"use client";` to modules owning React state, context, event handling or browser interactions. Keep the first render deterministic and read browser preferences safely after hydration.
- Keep React and React DOM external. Keep app-specific dependencies in consumers. Use `@/theme/theme-provider` for internal client hooks and `@/theme/themes` for pure metadata.
- Use shared semantic tokens. Only palettes and fonts vary by theme. Keep selectors scoped, for example `.zen-card`. Register component CSS once in `src/styles/components.css` with `@import "../components/layout/card/card.css";`. The shared entry supplies the components layer.
- Cover keyboard behavior, focus, accessible names, relevant states and both modes in tests and Storybook.

## Before submitting

1. Run `bun run build`. tsdown preserves ESM modules, emits declarations and source maps, and generates exports in package.json. Review and commit the generated manifest changes. Keep the public CSS entries. Leave application chunking and minification to consumers.
2. Run `bun run test:exports` to check isolated component composition, declarations, effects, private paths and duplicate slugs. The fixture is temporary.
3. Run `bun run format` and `bun run verify`. Run `bun run test:consumers` after a build when changing packaging or client boundaries. Install Chromium with `bun run playwright install chromium` first.
