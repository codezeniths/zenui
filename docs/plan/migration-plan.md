# Migration Plan: port `reference/web` into `zenui`

Goal: take the well-built components from the old package in `reference/web`, clean them, and rebuild them inside `zenui` to the current standards. Order of work: **base components → effects and widgets → stories** (stories come later, on separate instructions).

## How to start (for the human)

Save this file as `docs/plans/migration-plan.md`. Do **not** put it in `.agents/` or any rules folder: it contains the search terms for old-project wording.

Start your agent (agy or Codex) at the repository root and send:

> Read `docs/plans/migration-plan.md`, `docs/COMPONENT-RULEBOOK.md`, `docs/decisions.md` and the `tsconfig*.json` files completely. The decisions in the migration plan are approved; do not re-open them. Begin with Phase M0 only. Write the plan for each phase before doing it, and stop at every gate.

---

## 1. Situation

- `reference/web/` holds the entire old web package. It is **read only**: never edit, move or delete anything in it.
- The new library structure already exists: `src/components/<domain>/<component>/` with domains `core`, `feedback`, `inputs`, `layout`, `navigation`, `others`, `overlay`, plus `_shared/`. Do not create, rename, move or delete domain or component folders.
- `src/theme/` holds the new theme. The old package used almost the same tokens, but some names or values may differ.
- The old components are well built and tested. **Their behaviour is the asset.** Their structure, wording and wiring are not.

## 2. Non-negotiables

1. **No old-theme pollution** anywhere in `src/`: names, comments, JSDoc, test text, class names, CSS keyframes, data attributes, variant names, copy. Details in section 4.
2. **Every Tailwind class and every `var(--…)` must resolve against the zenui theme.** Anything that doesn't is fixed, not tolerated. Details in section 4.
3. **No composite or registry patterns:** no `Component.Effect`, no `Object.assign(Component, {...})`, no maps or registries of effect components, no `effect="…"` or similar prop that selects an effect, no base file importing its effects.
4. **No stories in this work.** Do not port, create or edit stories. No `.stories.*` file may appear under `src/` during this plan. Old stories stay in `reference/web` for the later story phase.
5. **Port by understanding, not by copying.** Read the reference, then write the component to the current standards. No bulk search-and-replace, no mechanical copy-then-patch.
6. **Behaviour is preserved.** Any change to a public prop, variant, default or event is recorded in `docs/migration/api-changes.md`.
7. **Standards win over the reference:** `docs/COMPONENT-RULEBOOK.md`, the `tsconfig` files, the ESLint rules and the version policy in `docs/decisions.md`.
8. Third-party code keeps its attribution (section 8).
9. Do not invent theme tokens. A missing token is a decision for me.

## 3. Working rules

- One component per commit. Small, reviewable diffs.
- One written plan per phase in `docs/plans/`. Keep `docs/plans/PROGRESS.md` up to date so a new session can resume.
- Evidence over claims: show command output for anything called done.
- Do not guess. Inspect the code or the docs. If still unsure, ask one question at a time.
- Stop at every gate and wait for approval.

---

## Phase M0: Preconditions

Check, report, and fix only what is listed here:

1. `reference/web` exists and is excluded from: TypeScript (`tsconfig*.json`), ESLint, Prettier, Vitest, Storybook globs, the tsdown entries, the package `files`, and every scan script in this plan. Add the exclusions if missing.
2. Decide with me whether `reference/` is committed or git-ignored. Recommended: git-ignored, so its old wording never appears in scans or history.
3. `bun run verify` is green on the empty scaffold.
4. `src/components/` matches the approved tree. Record it in `docs/migration/tree.txt`.
5. `src/_shared` exists (or `src/components/_shared`, as in the tree) and is empty.

**Gate M0:** a short report. Nothing else changes.

---

## Phase M1: Inventory and triage (read only)

For **every** component and utility in `reference/web`, produce an entry:

| Field          | Content                                                                                                                                               |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source path    | where it lives in the reference                                                                                                                       |
| Target         | `src/components/<domain>/<component>/`, taken from the existing tree. If the reference component has no folder in the tree, list it under "no target" |
| Files          | component, variants, hooks, utilities, tests, stories, effects, CSS                                                                                   |
| Public API     | props, variants, sizes, events, exports                                                                                                               |
| Dependencies   | third-party packages, other components, `@nexync`-style aliases                                                                                       |
| Dependants     | what uses it                                                                                                                                          |
| Pollution      | findings by type (section 4.1)                                                                                                                        |
| Class audit    | classes and variables not found in the zenui theme (section 4.2)                                                                                      |
| Patterns       | composite, registry, effect-selecting props (section 4.3)                                                                                             |
| Tests          | count, framework, what they assert, any theme-specific assertions                                                                                     |
| Standards gaps | folder layout, `data-slot`, ref and `className` forwarding, `"use client"`, types                                                                     |
| Verdict        | **port** (clean and move), **refactor** (restructure), **rewrite**, or **drop**                                                                       |

Also produce:

- **Effects and widgets inventory.** For each: its parent component, what it visually does, how it attaches, its dependencies, whether it passes the drop-in test (rulebook section 6.1), and its verdict. One effect is named after the old theme: describe what it actually does and propose three behaviour-based names. I choose.
- **Third-party sources.** For each effect or component adapted from an outside library: source, licence, what was changed.
- **Dependency graph and batch order.** Components with no component dependencies first, then upwards. List cycles.
- **Token map.** Every theme token, class and variable the reference uses, mapped to the zenui theme or marked **missing**. Missing tokens go in a decisions list for me.
- **Dependency report.** Packages the reference uses that are absent from `package.json`, with a recommendation.
- **Fundamental problems.** Accessibility, SSR safety, cleanup of listeners and timers, bundle weight, type safety. Severity per finding.

**Gate M1:** deliver under `docs/migration/`: `inventory.md`, `effects-inventory.md`, `token-map.md`, `third-party.md`, `batches.md`, `decisions-needed.md`. I approve verdicts, batch order and token decisions before any porting.

---

## Phase M2: Tooling and the transformation checklist

Build the checks that make cleanup provable. These are scripts and config, not component code.

1. **`scripts/scan-pollution.ts`**: fails on any hit in `src/` (case-insensitive) for the term list in section 4.1.
2. **`scripts/audit-classes.ts`**: extracts every class name from `src/**/*.{ts,tsx}` and checks it against the zenui theme (section 4.2). Fails on unknown utilities and on `var(--…)` names not declared in `src/theme`.
3. **`scripts/check-patterns.ts`**: fails on the composite and registry patterns in section 4.3.
4. **Lint rules** from the rulebook: dependency direction, no stories under `src/` outside `stories/`, no raw colours.
5. **`cn` helper in `_shared`** with `tailwind-merge` configured for the theme's custom tokens, so merging does not drop or keep the wrong classes. Test that, for example, a custom text-colour token and a font-size utility do not override each other.
6. Add all three scripts to `verify`.
7. Write `docs/migration/port-checklist.md`: the steps in section 5, as a checklist used for every component.

**Gate M2:** the checks run, and each one demonstrably fails on a sample bad input (then remove the sample).

---

## Phase M3: Pilot: Button base

Port the **base** `Button` only (no effects) using the full checklist. Include its tests. Do not port any Button effect yet.

**Gate M3:** I review the result, the checklist and the API changes. Fix the checklist before any other component.

---

## Phase M4: Base components, batch by batch

Follow `docs/migration/batches.md`. Within a batch, one component at a time, using the checklist. Each batch ends with a gate:

- typecheck, lint, tests, build all green;
- pollution scan, class audit and pattern check all green;
- `api-changes.md` and `PROGRESS.md` updated;
- list of components skipped, and why.

Suggested starting order (the inventory's graph overrides it): `_shared` utilities → `core` primitives → `feedback` → `inputs` → `layout` → `overlay` → `navigation` → `others`.

A component with an effect-selecting prop or composite wiring is ported **without** it. The effect side is rebuilt in Phase M5.

---

## Phase M5: Effects and widgets

Start only after the base components in a component's batch are done. This is where most of the reference code is reused.

For each effect or widget, in `docs/migration/effects-inventory.md` order:

1. Implement under `<component>/effects/` or `<component>/widgets/`, following rulebook sections 6 and 7 exactly: renders the real base, `data-effect`, tokens only, reduced motion, cleanup, SSR safety, no import of other effects.
2. Take the reference's logic and animation as the source. Rewrite it to the standards. Remove everything specific to the old theme.
3. Keep each effect self-contained in one file. Extract shared helpers only on the third use.
4. Add or update the effect's dependencies only if the inventory approved them.
5. Record third-party attribution (section 8).
6. Port its tests. Add the per-component effect **contract test** that runs over every effect.

No composite wiring, no registry, no barrel that re-couples effects to the base. The base file never imports an effect.

**Gate M5 (per component):** contract test green; checks green; effect count matches the approved inventory.

---

## Phase M6: Final verification

- `bun run verify` from a clean clone, all green.
- Pollution scan, class audit and pattern check pass with zero hits and no ignore-comments added to dodge them.
- No `.stories.*` files under `src/`.
- Every ported component matches `docs/COMPONENT-RULEBOOK.md` (file layout, `data-slot`, forwarding, exports).
- Consumer proof: pack the library and build the throwaway Next.js and Vite apps as in the scaffold verification, importing a base, an effect and the theme.
- Per-export bundle sizes reported; flag any export that pulls in a heavy dependency its base does not need.

**Gate M6:** reports described in section 9.

---

## Phase M7: Hand-off to stories

Freeze the code. Deliver `docs/migration/MIGRATION-REPORT.md`. **Stop.** I will give the story instructions after reviewing it.

---

## 4. Cleanup rules

### 4.1 Pollution

Search, case-insensitively, across code, comments, JSDoc, tests, CSS and docs, for: `nightglass`, `night-glass`, `glass`, `frost`, `midnight`, `luminescent`, `aurora`, the old project and product names, the old import alias scope, and any colour or theme name used as an identifier (for example named after a theme palette). Extend the list from the inventory.

Do not delete blindly. Classify each hit:

- **Wording or identifier** → rename to something neutral that describes the behaviour.
- **A real technique** (a translucent or blurred surface) → keep only if it is an opt-in effect or a token-driven variant. It must not be a base default.
- **A look baked into a base default** (blur, glow, gradient, shadow as the default style) → remove from the base, recreate in Phase M5 as an effect if worth keeping.
- **CSS keyframes, animation names, data attributes, class prefixes** → rename.

### 4.2 Classes and variables

Every Tailwind class in `src/` must resolve against the zenui theme plus `tw-animate-css`, and every `var(--name)` must be declared in `src/theme`.

For each failure choose, in this order:

1. A different existing token or utility that gives the same result.
2. Remove the style if it was decorative theme flavour.
3. Ask me about adding a token. Do not add one yourself.

Arbitrary values are allowed only when they reference declared tokens. No raw colour values. Verify the audit method against the current Tailwind v4 documentation (its compiler API can report which candidates produce CSS).

### 4.3 Patterns to remove

Detect and remove:

- `Object.assign(Component, { … })` and `Component.Name = …`
- exported maps or registries from names to components
- props such as `effect`, `animation` or `variant` whose value selects a different component
- a base or `index.ts` importing from its own `effects/`
- barrels that re-export effects through the base

For each occurrence, in the report: where it was, what used it, and the direct import that replaces it.

---

## 5. Port checklist (applied to every component)

1. Read the reference component, its tests and its consumers. Write down its behaviour and public API.
2. Place it in the existing `src/components/<domain>/<component>/` folder.
3. Create `<component>.tsx`, `<component>.variants.ts` if needed, and `index.ts` exporting the base only.
4. Rewrite to the rulebook: semantic element, `data-slot`, `ref` and `className` forwarding, `asChild` where applicable, token-only styling.
5. Replace old aliases and imports with `_shared` utilities. Cross-component imports go through the other component's `index.ts`, only downwards in the dependency order.
6. Pollution scan, class audit and pattern check pass.
7. Fix type errors under the strict `tsconfig`. No `any`, no unexplained casts.
8. Add `"use client"` only where required. Make it SSR safe.
9. Remove props, variants or code nothing uses only if the inventory approved it. Otherwise keep and log.
10. Port the tests into `__tests__/`: update imports, remove theme-specific assertions, keep behavioural ones. Add missing tests for ref forwarding, `asChild`, each state and keyboard use.
11. Run typecheck, lint, tests and the three scans.
12. Update `api-changes.md` and `PROGRESS.md`. Commit.

---

## 6. Component-level exclusions

- Stories, story helpers and story fixtures from the reference: **not ported**.
- Reference build, release and tooling config: not ported.
- Anything in the inventory with verdict **drop**.

## 7. Dependencies

- Reuse the packages already in `package.json`. Adding one needs an inventory entry and my approval.
- Latest stable versions per the version policy in `docs/decisions.md`.
- Remove nothing from the dependencies while porting. The final M6 report lists unused ones.

## 8. Third-party attribution

Effects adapted from other libraries keep attribution:

- a header comment with source name, URL and licence in the effect file;
- an entry in `THIRD_PARTY_NOTICES.md` with the licence text where the licence requires it;
- if a licence forbids redistribution or copying, mark the effect **blocked** in the inventory and ask me.

## 9. Reports at the end

`docs/migration/MIGRATION-REPORT.md` contains:

- per component: status, API changes, dropped items, tests ported and added;
- per effect and widget: source, status, tests;
- token decisions made and still open;
- dependency changes and unused dependencies;
- all violations found and fixed, by category (pollution, classes, patterns);
- remaining risks and open questions.
