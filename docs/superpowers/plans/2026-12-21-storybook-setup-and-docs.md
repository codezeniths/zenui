# Storybook 11 Setup, Sidebar UX & Themed Docs Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade ZenUI's Storybook 11 setup (`.storybook/` + docs-aware `<Stage>`) to restore `reference/web`'s calm sidebar folder UX, load theme fonts, theme autodocs dynamically across all 17 palettes and both modes, eliminate double-chrome when `<Stage>` renders inside Storybook Docs, and add CSF4/manager/Vitest optimizations—ready now for all 69 completed base stories and automatically extensible for Effects, Widgets, and Showcase phases.

**Architecture:** All Storybook infrastructure lives under `.storybook/` (zero runtime package impact) plus a tiny, plain-HTML `viewMode`-aware refinement in `src/components/_shared/stage/stage.tsx` (strictly preserving `kit.test.tsx` and library boundaries). Theme-synced Docs use Storybook 11's `DocsContainer` wrapped in a `MutationObserver` over both `class` (`.dark`) and `data-theme`, paired with semantic-token CSS overrides scoped to `.sbdocs` so all 17 ZenUI palettes × 2 modes style autodocs identically without hardcoded colors. Sidebar folder fixes live in `.storybook/manager-head.html` because Storybook 11's `iconSwap` hover rule and `flattenRows()` spacing are hardcoded in the manager bundle rather than exposed in config.

**Tech Stack:** Storybook `11.0.7` (`@storybook/react-vite`, `@storybook/addon-docs`, `@storybook/addon-a11y`, `@storybook/addon-themes`, `@storybook/addon-vitest`), React 19, TypeScript 6, Tailwind CSS v4, Vitest (`unit` + `storybook` Playwright Chromium), Bun `1.4.3`.

**Reference Comparison:** `reference/web/.storybook/` (`@nexync/design-web`, Storybook `10.6.3`) vs `.storybook/` (`@codezeniths/zenui`, Storybook `11.0.7`).

---

## Findings Summary (Why `reference/web` Felt Better)

### 1. Sidebar folders changing to an arrow on hover & tighter spacing

Verified directly against both compiled manager bundles (`reference/web/storybook-static/sb-manager/runtime.js` vs `storybook-static/sb-manager/sb-manager-chunks/runtime-BURLRi62.js`):

| Behavior                         | Storybook 10.6.3 (`reference/web`)                                                                                                       | Storybook 11.0.7 (`zenui`)                                                                                                                                                                                                                                                                            | Configurable in JS API?                                                                                                                                                                                                                                                                                                                                        |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Folder icon on hover             | `GroupNode` / `ComponentNode` rendered `<CollapseIcon2 />` and `<TypeIcon2 />` **side-by-side** (`gap: 6px`). Hover never swapped icons. | Rewrote sidebar with `react-aria` + `TreeNode.tsx` + `iconSwap(["&:hover", "&[data-focus-visible]"])`. Branch rows render `<span class="hover-only"><CollapseIcon /></span>` + `<span class="static-only"><TypeIconWithSymbol /></span>`. On hover, CSS hides `.static-only` and shows `.hover-only`. | **No** public option in `SidebarOptions`. **Yes** overridable via `.storybook/manager-head.html` CSS.                                                                                                                                                                                                                                                          |
| Vertical spacing between folders | `RootNode` had `marginTop: 16; marginBottom: 4`; rows had `paddingTop: 5; paddingBottom: 4; minHeight: 28`.                              | `treeGeometry.ts` `flattenRows()` hardcodes row height `28px` and adds a `14px` gap (`$startsSection`) **only** when `level === 1 && ids.length > 0 && !prevLevel1` (i.e., after an expanded root—not between collapsed roots).                                                                       | **No** public option. **Warning:** Do **not** override row `min-height` or vertical `margin`/`padding` via CSS because `findFirstRowBelow()` and sticky headers rely on the exact hardcoded `28px` / `14px` math in `flattenRows()`. Safe CSS tweaks are horizontal padding/gap, font weight, border-radius, subtle separators/indentation, and icon behavior. |

**Recommendation for #1:** Add `.storybook/manager-head.html` to disable the jarring `iconSwap` hover replacement (restore Storybook 10's calm side-by-side chevron + folder/component icon, or keep the static icon permanently with the chevron subtly pinned beside it on branch rows) and improve horizontal rhythm, root heading typography, and active-state clarity **without** changing `28px` row height or `14px` section gap math.

### 2. Autodocs, Theme-Synced Containers & What to Build Now vs Later

Verified in `zenui`:

- **0 of 69** `base.stories.tsx` files currently have `tags: ["autodocs"]`.
- `.storybook/preview.ts` does **not** register `addonDocs()` or `addonA11y()` in `definePreview({ addons: [...] })` (needed in Storybook 11 CSF4 for typed `parameters.docs` and `parameters.a11y`).
- `reference/web/.storybook/themed-docs-container.tsx` only toggled Storybook's generic `themes.dark` / `themes.light` on `.dark` mutation—it ignored ZenUI's 17 `data-theme` palettes and didn't style `.sbdocs` chrome with ZenUI CSS variables.
- **Double-chrome problem:** All 69 `base.stories.tsx` stories currently wrap their canvas in `<Stage ...>` (which renders a `rounded-2xl border` shell with its own header + footer). Inside Storybook's autodocs `<Canvas>`, this creates a bordered card inside a bordered card with duplicate titles and noisy "Show code" output.

#### Timing Decision: Do Now vs Do Later

| Item                                                                                                                           | Timing                 | Why                                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------ | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sidebar UX (`.storybook/manager-head.html` + `.storybook/manager.ts`)                                                          | **NOW**                | Pure `.storybook/` polish; improves daily navigation across all 69 components immediately.                                                                                                        |
| Theme Google Fonts (`.storybook/preview-head.html`)                                                                            | **NOW**                | Currently `src/styles/fonts.css` is **not** loaded by Storybook or `globals.css`, so all 17 theme font pairings fall back to system fonts.                                                        |
| CSF4 Preview upgrades (`addonDocs()`, `addonA11y()`, labeled `THEMES` toolbar, `useLayoutEffect` theme sync, `docs.container`) | **NOW**                | Small, clean `.storybook/` change; unlocks typed docs/a11y config for all future stories.                                                                                                         |
| Theme-synced `ThemedDocsContainer` + `.storybook/docs.css` (all 17 palettes × 2 modes)                                         | **NOW**                | Infrastructure-only; styles every autodocs page automatically with zero edits to the 69 story files.                                                                                              |
| Docs-aware `<Stage>` (strips outer chrome inside Docs viewMode, keeps full presentation shell in Canvas viewMode)              | **NOW**                | Single edit in `src/components/_shared/stage/stage.tsx` fixes double-chrome for all 69 base stories AND all future effect/widget/showcase stories at once.                                        |
| Enable `tags: ["autodocs"]` globally (or scoped per `Base` kind) + clean `DocsPage` template                                   | **NOW (lightweight)**  | Gives every component an immediately useful **Docs** page with Title, Description, Primary interactive story (`Playground`), Args/Props table (`ArgTypes`), and compact inline `Stories` preview. |
| Narrative component MDX pages, `Effect` comparison tables, `Widget` keyboard/state guides, `Showcase` cross-links              | **LATER (Phases 4–5)** | Wait until Effects, Widgets, and Showcase stories exist so docs aren't written twice or filled with placeholder sections. Use a **slot-ready `DocsPage`** now so future layers slot in naturally. |
| Full `src/storybook/scenes/` & `src/storybook/fixtures/` cloud-platform world                                                  | **LATER (Phase 5)**    | Already tracked in `docs/plan/storybook-showcase-theme.md`.                                                                                                                                       |

#### What Each Component's Docs Page Should Include (Staged by Phase)

1. **Now (Phase 2 complete — Base stories ready):**
   - Component Title & JSDoc description (from `<component>.tsx` / `meta.parameters.docs.description.component`)
   - Subtle metadata bar: import path (`@codezeniths/zenui/<slug>`), `data-slot`, domain badge
   - Primary interactive `<Canvas of={Playground} />` (rendered cleanly without `<Stage>`'s outer duplicate shell)
   - Interactive `<Controls />` / Props table (`<ArgTypes />` sorted `requiredFirst`, showing types/defaults/descriptions)
   - Remaining Base stories (`Variants`, `Sizes`, `States`, `Composition`) rendered inside sleek flat docs containers with collapsed source by default and TOC sidebar enabled (`docs.toc: true`)
   - Per-kind `autodocs` rule: decide whether `autodocs` lives **only on `Base`** (69 clean Docs pages, zero sidebar bloat) or on all kinds (see Open Decision #1 below).
2. **Phase 4 (Effects & Widgets added):**
   - Add an `Effects` section / autodocs page (per-effect visual matrix, effect-only props, `Contract` test reference, motion/reduced-motion note)
   - Add a `Widgets` section / autodocs page (interaction model, keyboard shortcuts, state transitions, why it's not drop-in)
3. **Phase 5 (Showcase & Scenes added):**
   - Optional overview MDX (`Introduction`, `Theming & Tokens`, `Accessibility`, `Authoring Stages`) once `"../src/**/*.mdx"` is added to `.storybook/main.ts`
   - Compact `Showcase` scenario card link at the bottom of each component's Docs page

### 3. Additional Optimizations & Betterments Found

1. **Missing fonts in Storybook:** `src/styles/globals.css` intentionally omits `fonts.css` (so Next.js apps can use `next/font`). Adding `.storybook/preview-head.html` with `<link rel="preconnect">` + the Google Fonts stylesheet (matching `reference/web/.storybook/preview-head.html` and `src/styles/fonts.css`) makes every theme's `sans`/`serif`/`mono` stack actually render.
2. **Toolbar UX:** Replace `items: [...THEME_IDS]` in `.storybook/preview.ts` with `THEMES.map((t) => ({ value: t.id, title: t.label, right: t.fonts.sans }))` so switching palettes displays readable names and font pairings (e.g., `Washi Sumi` · `Inter`).
3. **Render-time DOM mutation:** `.storybook/preview.ts` currently mutates `document.documentElement.dataset.theme` directly inside the decorator function body. Move it into a small `useLayoutEffect` wrapper component (`ThemeSync`) so React StrictMode/re-renders stay clean with no flash of wrong palette.
4. **CSF4 typed addons:** Register `addonDocs()` and `addonA11y()` in `definePreview({ addons: [addonDocs(), addonA11y(), addonThemes()] })` so `parameters.docs` and `parameters.a11y` are strongly typed and autocompleted.
5. **Mode default determinism:** Keep `defaultTheme: "light"` (unlike `reference/web`'s OS `prefers-color-scheme`) so CI Playwright screenshots and `test:storybook` stay deterministic regardless of runner OS preference. Document how developers can switch to dark via toolbar.
6. **Manager UI defaults (`.storybook/manager.ts`):** Configure `addons.setConfig({ sidebar: { showRoots: true, collapsedRoots: ["feedback", "inputs", "layout", "navigation", "others", "overlay", "scenes"] } })` (or leave `core` expanded by default) so navigating 69 components doesn't start as a massive wall of expanded links. Also apply a crisp neutral brand title (`ZenUI` — check naming policy below!).
7. **`tsconfig.dev.json` gap:** `"include"` currently has `".storybook/**/*.ts"`, which silently skips `.storybook/**/*.tsx`. Update it to `[".storybook/**/*.ts", ".storybook/**/*.tsx"]` so `ThemedDocsContainer` and custom docs blocks are typechecked in `bun run typecheck`.
8. **MDX & `docs.defaultName`:** Add `"../src/**/*.mdx"` to `.storybook/main.ts` `stories` glob only when/if adding top-level docs pages (safe to add now or defer). Set `docs: { defaultName: "Docs" }` explicitly (matches Storybook 11 default).
9. **Storybook `a11y` policy:** Set `parameters: { a11y: { test: "todo" } }` explicitly in `.storybook/preview.ts` while stabilizing contrast/widget docs, with a clear path to promote to `"error"` before release.
10. **Clean "Show code" snippets:** Because every `base.stories.tsx` renders `<Stage>...</Stage>`, configure `parameters.docs.source.excludeDecorators: true` globally and add a lightweight optional helper/convention for `source.transform` later so developers copying from Docs don't copy `<Stage>` chrome.
11. **`backgrounds` panel conflict:** Disable Storybook's built-in `backgrounds` toolbar tool (`parameters: { backgrounds: { disable: true } }`, matching `reference/web`) so it doesn't fight ZenUI's semantic `--background` surface + light/dark mode switch.
12. **Clean `preview.css` layout rules:** Import `globals.css` + `.storybook/docs.css` via a dedicated `.storybook/preview.css` (mirroring `reference/web/.storybook/preview.css`) with minimal `#storybook-root` sizing so `layout: "fullscreen"` and `layout: "centered"` both behave consistently.

---

## Global Constraints

- Do **not** modify `reference/web/`.
- Do **not** modify `package.json` dependencies unless strictly needed (everything required is already installed: `storybook@11.0.7`, `@storybook/addon-docs@11.0.7`, `@storybook/addon-a11y@11.0.7`, `@storybook/addon-themes@11.0.7`, `@storybook/react-vite@11.0.7`).
- Keep `src/components/_shared/stage/` plain HTML + semantic Tailwind tokens + relative imports only—no library components, no project aliases, no hardcoded colors, no theme switches (`agents/components.md` §9.7).
- Zero raw colors (`#hex`, `rgb()`, `oklch()`) in `.storybook/docs.css` or `src/components/_shared/stage/`—reference ZenUI CSS variables (`var(--background)`, `var(--card)`, `var(--section)`, `var(--line)`, `var(--foreground)`, `var(--foreground-muted)`, `var(--foreground-emphasis)`, `var(--primary)`, `var(--primary-subtle)`, `var(--primary-ink)`, `var(--font-sans)`, `var(--font-mono)`, `var(--radius-*)`, `var(--shadow-float)`).
- Never mutate Storybook 11 sidebar row vertical height (`28px`) or `$startsSection` gap (`14px`) via CSS—`flattenRows()` in `treeGeometry.ts` hardcodes both values.
- Keep `defaultTheme: "light"` for deterministic `test:storybook` and screenshot runs.
- Do **not** break `src/storybook/kit.test.tsx`, `bun run check:styles`, `bun run check:tokens`, `bun run typecheck`, `bun run lint`, `bun run format:check`, `bun run build:storybook`, or `bun run test:storybook`.

## Review Focus

1. **Sidebar sticky header / virtualized scroll misalignment:** Hovering, expanding, collapsing, and scrolling through all 7 expanded domains in Storybook 11 must keep every row and sticky domain header aligned with zero overlap or jumping (no vertical row-height CSS overrides).
2. **Dark/light + 17-palette reactivity in Docs:** Switching `data-theme` (e.g., `onyx` → `washi-sumi` → `mint-circuit`) AND toggling `.dark` while viewing an autodocs page must immediately update `.sbdocs-wrapper`, `.sbdocs-content`, code blocks, ArgTypes tables, borders, and font families—without requiring a page reload.
3. **Nested `<Stage>` double-chrome in Docs vs Canvas:** In `story` (Canvas) viewMode, `<Stage>` renders its full rounded-2xl header + canvas + specs footer identically to before. In `docs` viewMode, `<Stage>` drops the redundant outer border/header box so Storybook's `<Canvas>` wraps the clean stage content directly without nested borders or duplicated titles.
4. **Vitest Storybook project compatibility:** Adding `addonDocs()`, `addonA11y()`, `ThemedDocsContainer`, `tags: ["autodocs"]`, and `preview-head.html` must keep `bun run test:storybook` passing cleanly (no JSX parse errors, no `MutationObserver` crashes in teardown, no `docs` entries failing story assertions).
5. **No banned tokens / TypeScript strictness:** `.storybook/**/*.tsx` is typechecked by `tsc -p tsconfig.dev.json`, passes `eslint .` (`sort-imports`, `jsx-a11y`, `react-hooks`, `no-restricted-imports`), and passes `prettier --check .`.

---

## File Structure

| Action | File                                        | Responsibility                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------ | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Create | `.storybook/manager.ts`                     | Storybook 11 manager config: sidebar defaults (`showRoots`, `collapsedRoots`), brand title, calm layout defaults.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Create | `.storybook/manager-head.html`              | Minimal manager CSS disabling Storybook 11 `iconSwap` hover arrow replacement on branch rows (side-by-side chevron + icon like v10) + safe horizontal/typographic polish (zero row-height changes).                                                                                                                                                                                                                                                                                                                                                                                           |
| Create | `.storybook/preview-head.html`              | `preconnect` + Google Fonts `<link>` matching `src/styles/fonts.css` so all 17 theme font stacks render inside Storybook preview & docs.                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Create | `.storybook/preview.css`                    | Imports `@/styles/globals.css` and `./docs.css`; sets `#storybook-root` sizing for canvas & docs.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Create | `.storybook/docs.css`                       | Semantic-token CSS overrides scoped to `.sbdocs` (wrapper, content, headings, tables/ArgTypes, code/Source blocks, Canvas preview, TOC) plus `[data-zen-view="docs"]` seamless `<Stage>` styling.                                                                                                                                                                                                                                                                                                                                                                                             |
| Create | `.storybook/docs/themed-docs-container.tsx` | React 19 `ThemedDocsContainer` observing both `class` (`.dark`) and `data-theme` on `<html>`, passing a live Storybook `create()` theme synchronized with computed ZenUI tokens (colors + fonts) and base `themes.dark`/`themes.light` for syntax highlighting.                                                                                                                                                                                                                                                                                                                               |
| Create | `.storybook/docs/docs-page.tsx`             | Optional clean, slot-ready `DocsPage` component composing Storybook doc blocks (`Title`, `Subtitle`, `Description`, `Primary`, `Controls`, `Stories`) with crisp spacing & future-ready comments/hooks for Effects/Widgets/Showcase.                                                                                                                                                                                                                                                                                                                                                          |
| Modify | `.storybook/main.ts`                        | Add `docs: { defaultName: "Docs" }` (and decide on `../src/**/*.mdx` glob).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Modify | `.storybook/preview.ts`                     | Register `addonDocs()`, `addonA11y()`, `addonThemes()`; import `./preview.css`; switch palette toolbar items to `THEMES.map(...)` labels + font hints; move `data-theme` sync to `useLayoutEffect` (in a helper imported from `.storybook/docs/theme-sync.tsx` so `preview.ts` stays `.ts`); add `docs: { container: ThemedDocsContainer, page: DocsPage, toc: true, source: { excludeDecorators: true } }`; disable `backgrounds` addon; set `a11y: { test: "todo" }`; set `data-zen-view` attribute for `context.viewMode`; enable `tags: ["autodocs"]` (or per-kind per Open Decision #1). |
| Modify | `.storybook/docs/theme-sync.tsx`            | Tiny `"use client"` decorator helper using `useLayoutEffect` to sync `document.documentElement.dataset.theme` and `document.documentElement.dataset.zenView` (`"story"` / `"docs"`).                                                                                                                                                                                                                                                                                                                                                                                                          |
| Modify | `tsconfig.dev.json`                         | Add `".storybook/**/*.tsx"` to `include`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Modify | `src/components/_shared/stage/stage.tsx`    | Keep `Stage` plain HTML + tokens; add clean `data-slot="stage-header"`, `data-slot="stage-footer"` hooks so `[data-zen-view="docs"]` CSS in `.storybook/docs.css` gracefully collapses duplicate outer chrome inside Storybook Docs **without** altering `Stage` DOM/markup in Canvas mode or breaking `kit.test.tsx`.                                                                                                                                                                                                                                                                        |
| Modify | `src/storybook/kit.test.tsx`                | Assert `data-slot="stage-header"` / `data-slot="stage-footer"` hooks exist (and optional footer still omitted when empty).                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Modify | `docs/plan/storybook-stage.md`              | Document how `<Stage>` behaves in Canvas view vs Docs view and the `viewMode` styling contract.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

---

## Tasks

### Task 1: TypeScript Config & Fonts Head

**Files:**

- Modify: `tsconfig.dev.json`
- Create: `.storybook/preview-head.html`

**Interfaces:**

- Produces: `.storybook/**/*.tsx` included in `bun run typecheck`; all 17 theme Google Font families loaded in preview/docs iframe.

- [ ] **Step 1: Update `tsconfig.dev.json`**

Add `".storybook/**/*.tsx"` alongside `".storybook/**/*.ts"` in `include`.

- [ ] **Step 2: Create `.storybook/preview-head.html`**

Copy the `<link rel="preconnect">` and Google Fonts stylesheet `<link>` matching `src/styles/fonts.css` (and `reference/web/.storybook/preview-head.html`), covering all 17 theme font stacks (`Geist`, `Geist Mono`, `Montserrat`, `Fira Code`, `Inter`, `JetBrains Mono`, `Instrument Serif`, `Playfair Display`, `Andika`, `Fraunces`, `IBM Plex Mono`, `Plus Jakarta Sans`, `Lora`, `Atkinson Hyperlegible`, `Gowun Batang`, `Merriweather`, `DM Sans`, `DM Serif Text`, `DM Mono`). Note: `Georgia` is a system font and needs no request.

- [ ] **Step 3: Verify typecheck**

Run: `bun run typecheck`
Expected: PASS (exit 0).

---

### Task 2: Storybook 11 Sidebar UX Fix & Manager Config

**Files:**

- Create: `.storybook/manager.ts`
- Create: `.storybook/manager-head.html`

**Interfaces:**

- Consumes: Storybook 11 manager DOM hooks (`.sidebar-item`, `.sidebar-subheading`, `.static-only`, `.hover-only`, `[slot="chevron"]`, `[data-nodetype]`).
- Produces: Calm side-by-side chevron + folder/component icon (no hover icon swap), clean initial sidebar expansion state, and safe horizontal/typographic polish without altering `28px`/`14px` virtualization math.

- [ ] **Step 1: Create `.storybook/manager.ts`**

Call `addons.setConfig({ sidebar: { showRoots: true, collapsedRoots: ["feedback", "inputs", "layout", "navigation", "others", "overlay", "scenes"] } })` (using `addons` from `storybook/manager-api`). Note: verify whether Storybook 11 lowercases root IDs (`"feedback"`, etc.) against the actual `index.json` emitted by `build:storybook` so `collapsedRoots` matches exactly. Keep `brandTitle` neutral or `"Component Library"` / owner's chosen brand.

- [ ] **Step 2: Create `.storybook/manager-head.html`**

Add a `<style>` block targeting only manager sidebar icon swap and horizontal polish:

- On branch `.sidebar-item` rows (and hover/focus-visible states): keep `.static-only` **always** `display: flex` and keep `.hover-only` **always** `display: flex` (ordered chevron first, icon second, `gap: 5px` inside `[slot="chevron"]`), with subtle muted opacity (`0.55`) on `.hover-only` resting and `1` on hover/expanded.
  - _Alternative (even cleaner, closer to minimal v10):_ keep `.static-only` always visible and hide `.hover-only` on resting/hover while keeping row click to expand/collapse—let the user pick the preferred variant during review (side-by-side chevron + icon is recommended because expandability stays obvious without flicker).
- Polish `.sidebar-subheading` letter-spacing (`0.08em`), font-size (`10.5px`), and horizontal padding alignment.
- Add crisp horizontal gap inside `.sidebar-item [slot="chevron"] + span` so labels sit evenly beside the icon.
- **Explicit guardrail comment in CSS:** Do **not** change `min-height`, `height`, `margin-top`, `margin-bottom`, `padding-top`, or `padding-bottom` on `.sidebar-item` / `.sidebar-subheading` because `flattenRows()` hardcodes `28px` / `14px`.

- [ ] **Step 3: Visually verify sidebar in `bun run dev`**

Check:

1. Hovering over `Core`, `Button`, `Base` folders never swaps the folder icon into an arrow.
2. Expanding/collapsing roots and scrolling down through all 69 components keeps sticky headers and rows aligned cleanly with zero overlap.
3. Active story highlight, focus ring, and context menu (`...` button on hover) still work properly.

---

### Task 3: Stage Docs Hooks & Seamless Docs CSS

**Files:**

- Modify: `src/components/_shared/stage/stage.tsx`
- Modify: `src/storybook/kit.test.tsx`
- Create: `.storybook/docs.css`
- Create: `.storybook/preview.css`

**Interfaces:**

- Produces:
  - `data-slot="stage-header"` on Stage's top heading bar wrapper
  - `data-slot="stage-footer"` on Stage's `<footer>` element
  - `data-slot="stage-specs"` on Stage's specs `<ul>`
  - `.storybook/docs.css` styling `.sbdocs*` surfaces and collapsing duplicate `<Stage>` outer chrome inside `[data-zen-view="docs"]`

- [ ] **Step 1: Add failing test assertion in `src/storybook/kit.test.tsx`**

Assert that rendered minimal `<Stage>` includes `data-slot="stage-header"` and omits `data-slot="stage-footer"`, and that `<Stage specs={["Compact"]} footer="Hint">` includes both `data-slot="stage-footer"` and `data-slot="stage-specs"`.

- [ ] **Step 2: Run unit test to confirm failure**

Run: `bun run test -- src/storybook/kit.test.tsx`
Expected: FAIL (missing new `data-slot` attributes).

- [ ] **Step 3: Add `data-slot` hooks in `src/components/_shared/stage/stage.tsx`**

Add only the three `data-slot` attributes (`stage-header`, `stage-footer`, `stage-specs`). Zero visual or structural changes in Canvas mode; zero library imports; zero theme switches.

- [ ] **Step 4: Run unit tests**

Run: `bun run test -- src/storybook/kit.test.tsx`
Expected: PASS.

- [ ] **Step 5: Create `.storybook/docs.css`**

Scope every rule cleanly using ZenUI semantic CSS custom properties (`var(--background)`, `var(--section)`, `var(--card)`, `var(--card-inset)`, `var(--line)`, `var(--control)`, `var(--foreground)`, `var(--foreground-emphasis)`, `var(--foreground-muted)`, `var(--foreground-subtle)`, `var(--primary)`, `var(--primary-subtle)`, `var(--primary-ink)`, `var(--font-sans)`, `var(--font-mono)`, `var(--radius-lg)`, `var(--radius-xl)`, `var(--shadow-float)`):

- `.sbdocs.sbdocs-wrapper`: `background: var(--background); color: var(--foreground); font-family: var(--font-sans);`
- `.sbdocs.sbdocs-content`: generous readable max-width (`min(1120px, 100%)`), balanced padding.
- Headings (`.sbdocs-title`, `.sbdocs-h2`, `.sbdocs-h3`): `color: var(--foreground-emphasis); font-family: var(--font-sans);`, crisp border-bottom on `h2`.
- Prose / descriptions (`.sbdocs-p`, `.sbdocs-li`): `color: var(--foreground-muted);`, inline code styled with `bg: var(--section); border: 1px solid var(--line); color: var(--foreground); font-family: var(--font-mono);`.
- `<Canvas>` / `.sbdocs-preview`: `background: var(--card); border: 1px solid var(--line); border-radius: var(--radius-xl); box-shadow: none;`, matching toolbar bar (`background: var(--section); border-top: 1px solid var(--line);`).
- `<ArgTypes>` / `.docblock-argstable`: `background: var(--card); border-color: var(--line);`, header row `var(--section)`, type/default badges using `var(--section)` / `var(--foreground-muted)` + `var(--font-mono)`.
- `<Source>` / `.docblock-source`: `background: var(--card-inset); border: 1px solid var(--line); border-radius: var(--radius-lg); font-family: var(--font-mono);`.
- Table of Contents (`.toc-wrapper`): `background: var(--background);`, active link indicator `var(--primary)`.
- **Seamless `<Stage>` inside Docs (`[data-zen-view="docs"]`):**
  - `[data-zen-view="docs"] [data-slot="stage"]`: remove outer border and rounded-2xl shell (`border: 0; border-radius: 0; background: transparent;`).
  - `[data-zen-view="docs"] [data-slot="stage-header"]`: hide redundant outer header bar (or compress to a subtle single-line caption bar with `category` badge + `subtitle` when multiple Stage stories appear under a single component Docs heading).
  - `[data-zen-view="docs"] [data-slot="stage-frame"]`: keep inner surface (`ambient` / `grid` / `flat` / `inset`) cleanly filling the `<Canvas>` frame with balanced compact padding (`1.5rem 2rem` instead of `lg:p-12`).
  - `[data-zen-view="docs"] [data-slot="stage-footer"]`: sleek compact bottom hairline (`background: transparent; border-top: 1px solid var(--line); padding: 0.625rem 1rem;`) so specs pills remain visible without bulky double-footer chrome.

- [ ] **Step 6: Create `.storybook/preview.css`**

Import `../src/styles/globals.css` and `./docs.css`, plus minimal `#storybook-root` width/padding reset (preserving `layout: "fullscreen"` and `layout: "centered"`).

---

### Task 4: Theme-Synced DocsContainer, ThemeSync Decorator & Slot-Ready DocsPage

**Files:**

- Create: `.storybook/docs/theme-sync.tsx`
- Create: `.storybook/docs/themed-docs-container.tsx`
- Create: `.storybook/docs/docs-page.tsx`

**Interfaces:**

- Consumes: `DocsContainer`, `Title`, `Subtitle`, `Description`, `Primary`, `Controls`, `Stories` from `@storybook/addon-docs/blocks`; `create`, `themes` from `storybook/theming`; `ThemeId` / `isThemeId` / `DEFAULT_THEME` from `@/theme/themes`.
- Produces:
  - `ThemeSync({ palette, viewMode, children })`
  - `ThemedDocsContainer(props)`
  - `ZenDocsPage()` (slot-ready autodocs template)

- [ ] **Step 1: Create `.storybook/docs/theme-sync.tsx`**

Use `useLayoutEffect` to synchronize:

- `document.documentElement.dataset.theme = isThemeId(palette) ? palette : DEFAULT_THEME`
- `document.documentElement.dataset.zenView = viewMode` (`"docs"` or `"story"`)
  Return `<>{children}</>`. This avoids render-time side effects and prevents first-paint flashes when switching palettes or view modes.

- [ ] **Step 2: Create `.storybook/docs/themed-docs-container.tsx`**

Observe `document.documentElement` with `MutationObserver` watching `attributeFilter: ["class", "data-theme"]`. On mount and mutation:

- Read `isDark = document.documentElement.classList.contains("dark")`.
- Read computed values via `getComputedStyle(document.documentElement)` for `--background`, `--card`, `--section`, `--foreground`, `--foreground-muted`, `--line`, `--primary`, `--font-sans`, `--font-mono`.
- Build a Storybook theme with `create({ base: isDark ? "dark" : "light", appBg, appContentBg, appPreviewBg, barBg, barTextColor, barSelectedColor, textColor, textMutedColor, textInverseColor, colorPrimary, colorSecondary, appBorderColor, inputBg, inputBorder, inputTextColor, fontBase, fontCode })`, falling back gracefully to `isDark ? themes.dark : themes.light` when running outside a styled document (e.g., SSR/unit edge).
- Pass `theme={sbTheme}` to `<DocsContainer {...props} theme={sbTheme} />`.
- Note: Re-keying a minor CSS var isn't needed—`docs.css` uses live CSS variables directly, while passing computed values into `create()` ensures Storybook's internal Emotion components (CodeMirror/syntax tokens, Controls inputs, Anchor links, Docs tooltips) match the active palette AND mode!

- [ ] **Step 3: Create `.storybook/docs/docs-page.tsx`**

Compose a clean, scannable autodocs layout:

- Header zone: `<Title />`, `<Subtitle />`, `<Description />`
- Primary interactive preview: `<Primary />` (clean `<Canvas>` + single toolbar)
- API Controls table: `<Controls sort="requiredFirst" />`
- Additional examples section: `<Stories includePrimary={false} title="Examples" />`
- Leave concise comments marking where Phase 4 (`Effects & Widgets` notes) and Phase 5 (`Showcase` scenario links) will plug in—zero empty headers or placeholder boxes today.

---

### Task 5: Wire Up `.storybook/preview.ts`, `.storybook/main.ts` & Stage Docs

**Files:**

- Modify: `.storybook/preview.ts`
- Modify: `.storybook/main.ts`
- Modify: `docs/plan/storybook-stage.md`

**Interfaces:**

- Consumes: `ThemeSync`, `ThemedDocsContainer`, `ZenDocsPage` from Task 4; `THEMES`, `DEFAULT_THEME` from `@/theme/themes`; `addonDocs`, `addonA11y`, `addonThemes`, `withThemeByClassName`.
- Produces: Complete CSF4 preview config with typed docs/a11y/themes addons, labeled palette toolbar, deterministic light mode default, autodocs enabled, and clean `viewMode`-aware `<Stage>` behavior.

- [ ] **Step 1: Update `.storybook/main.ts`**

Add `docs: { defaultName: "Docs" }` (and add `"../src/**/*.mdx"` only if top-level MDX overview docs are approved). Keep existing `experimental_indexers` untouched so title generation stays 100% enforced by CI.

- [ ] **Step 2: Update `.storybook/preview.ts`**

- Replace `import "@/styles/globals.css"` with `import "./preview.css"`.
- Register `addons: [addonDocs(), addonA11y(), addonThemes()]`.
- Keep existing `options.storySort` intact.
- Upgrade `globalTypes.palette.toolbar.items` to:
  ```ts
  items: THEMES.map((t) => ({
    value: t.id,
    title: t.label,
    right: t.fonts.sans,
  }));
  ```
- Keep `withThemeByClassName({ themes: { light: "", dark: "dark" }, defaultTheme: "light" })` for deterministic tests/screenshots.
- Wrap `<Story />` in `<ThemeSync palette={context.globals.palette} viewMode={context.viewMode}>` (imported via `createElement` so `preview.ts` remains pure `.ts`, matching `.storybook/vitest.setup.ts`).
- Add `parameters`:
  - `backgrounds: { disable: true }`
  - `a11y: { test: "todo" }`
  - `controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } }`
  - `docs: { container: ThemedDocsContainer, page: ZenDocsPage, toc: true, source: { excludeDecorators: true } }`
- Add `tags: ["autodocs"]` per the confirmed Open Decision #1 (global vs `Base`-only).

- [ ] **Step 3: Update `docs/plan/storybook-stage.md`**

Add a short "Canvas vs Docs viewMode" section documenting the `data-slot="stage-header"` / `stage-footer` / `stage-specs` hooks and explaining that `<Stage>` renders the full card shell in Canvas mode and collapses duplicate outer chrome inside `[data-zen-view="docs"]`.

---

### Task 6: Full Verification Gate

- [ ] **Step 1: Run formatting & static checks**

Run: `bun run format; bun run generate:titles -- --check; bun run check:tokens; bun run check:styles; bun run typecheck; bun run lint; bun run format:check`
Expected: All PASS (exit 0).

- [ ] **Step 2: Run unit tests, Storybook build & Playwright Storybook tests**

Run: `bun run test; bun run build:storybook; bun run test:storybook`
Expected: All PASS (exit 0). Verify `storybook-static/index.json` has expected `Docs` entries (69 for `Base`-only, no unintended duplicates).

- [ ] **Step 3: Manual visual audit across themes & modes**

Open `bun run dev` and inspect at least `Core/Button/Base`, `Core/Typography/Base`, `Inputs/Label/Base`, and `Scenes/Presentation Stage`:

1. Sidebar folders show calm icons without swapping to an arrow on hover; scroll/sticky headers align cleanly.
2. Palette toolbar displays human labels (`Washi Sumi`, `Mint Circuit`, etc.) with font names on the right, and Google Fonts load properly.
3. Switching 3+ palettes (`onyx`, `washi-sumi`, `tokyo-midnight`) in BOTH light & dark modes updates Canvas **and** Docs surfaces, ArgTypes tables, code blocks, and TOC immediately.
4. `<Stage>` shows full chrome in Canvas view and clean borderless integration inside Docs `<Canvas>`.
5. `bun run dev` console has zero hydration/React/MutationObserver warnings.

---

## Open Decisions Needed Before Execution

1. **`tags: ["autodocs"]` scope:**
   - **(Recommended) `Base`-only** (or opt-in on `Base` + later `Effects`/`Widgets` via per-kind default): creates **69** clean Docs pages (`Core/Button/Base/Docs`, etc.) and keeps the sidebar uncluttered as Effects, Widgets, and Showcase arrive (avoids 69 × 4 = 276 Docs entries).
   - **Global `tags: ["autodocs"]` in `.storybook/preview.ts`**: zero per-file edits right now (all 69 existing files are `base.stories.tsx`!), and later add `tags: ["!autodocs"]` to `effects.stories.tsx` / `widgets.stories.tsx` / `showcase.stories.tsx` (or `scenes`). **Actually, global now + `!autodocs` on `scenes` gives instant Docs across all 69 components with just 1 line!**
2. **Sidebar branch icon style:**
   - **(Recommended) Side-by-side chevron + icon** (Storybook 10 style: chevron always left of the folder/component icon, muted at rest, crisp on hover — no icon swapping).
   - **Static icon only** (hide hover chevron entirely; expandability indicated by folder/component icon + click).
3. **Manager brand title:** Should `.storybook/manager.ts` display a neutral label (e.g. `"Component Library"`) or a product name? (Check against `scripts/check-styles.mjs` banned words.)
4. **Initial sidebar collapsed roots:** Expand only `core` on first load (keeping `feedback`, `inputs`, `layout`, `navigation`, `others`, `overlay`, `scenes` collapsed), or keep all expanded?
5. **Mode default:** Keep `defaultTheme: "light"` for deterministic screenshots/CI (recommended), or follow OS `prefers-color-scheme` like `reference/web`?
