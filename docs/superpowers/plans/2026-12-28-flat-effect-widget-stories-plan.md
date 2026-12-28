# Flat Effect & Widget Storybook Structure Plan

**Goal:** Collapse every nested `Effects/<Name>` and `Widgets/<Name>` folder in Storybook (currently containing 3 child entries: `Docs`, `Playground`, `Showcase`) into a **single flat clickable story entry** named `<Name>` with the interactive **Playground** stage at the top and all **Showcase** stages directly below it.

## Root Cause

- `.storybook/preview.ts` sets global `tags: ["autodocs"]`, and all 113 nested files (`84` effects + `29` widgets) under `src/components/**/stories/{effects,widgets}/*.stories.tsx` export **both** `Playground` and `Showcase` plus `tags: ["autodocs"]`.
- Because each file has multiple stories and autodocs enabled, Storybook 11 renders a folder tree (`Effects → Shimmer Button → Docs / Playground / Showcase`).

## Architecture (Storybook 11 Single-Story Hoisting)

For every nested file `src/components/<domain>/<family>/stories/{effects,widgets}/<slug>.stories.tsx`:

1. Keep `title(domain, family, "Effects" | "Widgets", slug)` unchanged so every file has a unique title (`Primitives/Button/Effects/Shimmer Button`) and `storySort` continues grouping by domain → family → kind.
2. Replace `tags: ["autodocs"]` in `meta` with `tags: ["!autodocs"]` so no separate `Docs` child entry is emitted (overriding `.storybook/preview.ts`'s global `autodocs` tag).
3. Merge `Playground` and `Showcase` into **exactly one** exported story:
   - Export identifier: `Overview` (never shadows imported component names like `ShimmerButton` or `CardFlip`).
   - Explicit `name`: Start-Case display name matching the final segment of `title()` (e.g., `"Shimmer Button"`), triggering Storybook 11's native **Single-Story Hoisting** so the sidebar renders a flat leaf node (`Effects → Shimmer Button`) with no sub-folder.
   - `render: (args) => (...)`: renders the interactive `Playground` stage at the top (driven live by Storybook Controls via `meta`'s `args` / `argTypes`) followed directly by all `Showcase` stages inside a single `flex flex-col gap-6` container (unwrapping `Showcase`'s outer `flex flex-col gap-6` div when present to avoid redundant nesting).
   - Preserves `Playground`'s `args`, `argTypes`, and `parameters` (never copies `Showcase`'s `controls: { disable: true }`).
   - Drops `Showcase`'s `tags: ["!test"]` so smoke render checks stay active across all 113 files.
   - Preserves `play` functions verbatim (for the 2 dual-`play` files — `card-flip.stories.tsx` and `expandable-card.stories.tsx` — compose both `Playground.play` and `Showcase.play` sequentially).
4. Leave `base.stories.tsx` and the 24 top-level `stories/{effects,widgets}.stories.tsx` `Gallery` files untouched.

## Scope Audit (Verified)

- Total nested files: **113** (`84` effects + `29` widgets).
- Uniform export shape: **113 / 113** export `{ Playground, Showcase }` and have `tags: ["autodocs"]`.
- `play` functions: **41** files (`39` on `Showcase` only; **2** on both `Playground` and `Showcase`: `card-flip.stories.tsx`, `expandable-card.stories.tsx`).

## Execution Steps

1. Write and run a TypeScript AST codemod (`scratch/flatten-effect-stories.mjs` using repo `typescript`) across all 113 nested story files, handling expression and block-body `render` functions safely and reporting any special cases (`parameters`, `decorators`, `loaders`, dual `play`, etc.).
2. Manually inspect and cleanly compose `play` for `card-flip.stories.tsx` and `expandable-card.stories.tsx` (plus any file flagged by the codemod).
3. Update `agents/components.md` if it mandates separate `Playground`/`Showcase` entries so repo guidance matches the new convention.
4. Format all changed files with `bunx prettier --write`.
5. Run verification gates:
   - `bun run generate:titles --check`
   - `bun run check:tokens`
   - `bun run check:styles`
   - `bunx eslint` on changed story files
   - `bun run typecheck` (both `tsconfig.json` and `tsconfig.dev.json`)
   - `bun run build:storybook` + inspect `storybook-static/index.json` to **prove** zero nested `Docs`, `Playground`, or `Showcase` entries remain under any `Effects/*` or `Widgets/*` leaf!
   - Targeted Chromium Storybook tests on key families including `button`, `typography`, `card` (`card-flip`, `expandable-card`), and `toast` (`morph-toast`).
6. Commit cleanly on `effects` and visually verify the flattened Storybook sidebar with a screenshot from `storybook-static` (via Playwright).
