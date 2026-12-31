# Decisions

- Keep all source directories, including shared utilities and fixtures. Empty placeholders let Git preserve the layout without creating public entry points.
- Every component has sibling effects, stories and unit tests. The base must work without effects. Only stories may import story helpers.
- Replace the inherited workspace TypeScript base with explicit strict options so a standalone checkout has no parent configuration dependency.
- The library config excludes stories and tests. The development config restores them and adds Node and Vite types for tooling. This keeps ambient tooling globals out of library code. Exclusions only affect entry discovery, so import boundaries also need lint enforcement.
- Leave isolatedDeclarations unset pending a successful compiler and declaration build. The faster declaration path requires additional annotations.
- Group related updates weekly to review peer compatibility together. Keep the lockfile under version control.

## ZenUI theme

Only colors and font families vary by theme. Components choose their own radius and letter spacing.

- Keep presets in themes.ts and React bindings in theme-provider.tsx. Keep the client directive on the provider so server components can read metadata.
- Preserve the default palette, storage keys. Load shared styles through styles/globals.css.

## Build and release

- Replace the manual entry list with component and effect globs and explicit theme entry points. Internal helpers stay private. ESM per-file output preserves the intended client boundaries. The fixture must still verify the emitted directives.
- Replace the manual externals list with manifest dependencies and peers to avoid bundling a second React copy. A separate copy step keeps CSS out of the bundler.
- Keep happy-dom for unit tests. Use a browser project for stories. Drop the blanket 15-second timeout and the top-level test glob because tests live beside components. Empty projects allow the initial scaffold to run without placeholder tests.
- Use the local ID array for the toolbar and a separate class switch for mode. Storybook and apps load globals.css once. It imports Tailwind, tw-animate-css and the component styles registered in components.css.
- Node 24 is provisional pending registry engine checks. Compiler, docgen and lint compatibility are unverified. No compiler alias has been selected.
- Use a restricted scoped registry and manual version tags. Check the tag and working tree before and after verification. Keep publish credentials in the release step.

## Component boundaries

Keep the eight existing domains (`primitives`, `panels`, `fields`, `controls`, `navigation`, `overlay`, `feedback`, `layout`) and their families. Obtain explicit approval and log additions here. Keep React and React DOM as peers. Declare necessary runtime dependencies with caret ranges. Each new effect dependency requires approval. Publish effects and widgets independently under both domain-qualified paths and short aliases. Keep the shared story kit outside runtime code.

## Phase 0.5 migration decisions (2026-12-18)

- Execute in strict 5-phase order: Phase 1 builds all remaining Base components + variants + unit/`vitest-axe` tests in topological wave order (no new stories/effects/widgets until Phase 2/3; `core/typography` and `inputs/label` retain their completed Phase 1 + base stories).
- Standardize on `destructive` everywhere (drop `danger` aliases). Rename `feedback/toast` `nightglass` tier to `glass`, decouple base-to-effect imports (`others/background`, `navigation/nav`), replace `alert` raw `<details>` with `core/collapsible`, and keep base `carousel`/`skeleton`/`stepper` lightweight without motion/effect prop coupling.
- For Phase 3: rename `typography` `AuroraText` to `IridescentText` (keeping behavior under a theme-neutral name), and relocate `reference/web` `core/button/actions/*` widgets into `src/components/core/button/widgets/` (preserving the protected 7-domain tree while exposing both `@codezeniths/zenui/button/widgets/*` and `@codezeniths/zenui/core/button/widgets/*` entry points per `tsdown.config.ts`).

## Domain-scoped shared utilities (2026-12-20)

- Added internal `src/components/_shared/inputs/` (originally `inputs/_shared/`, excluded from public package exports via `tsdown.config.ts`, Storybook title catalog via `scripts/generate-titles.mjs`, and story-presence checks via `scripts/check-styles.mjs`) to host `FloatingLabelShell` and `floating-label.css` as the single floating-label engine shared by `FloatingField`, `FloatingLabelInput`, and `FloatingLabelTextarea`.

## Component tree restructure (2026-12-21)

- Reorganized `src/components/` from the 7 legacy domains (`core`, `feedback`, `inputs`, `layout`, `navigation`, `others`, `overlay`) into 8 semantic domains:
  - `primitives`: small building blocks other components use (`avatar`, `badge`, `button`, `icon`, `separator`, `typography`)
  - `panels`: bounded areas that hold or present content (`accordion`, `card`, `carousel`, `collapsible`, `stack-panel`, `table`)
  - `fields`: entering a value, plus the parts that wrap and label it (`field`, `form`, `input`, `input-group`, `label`, `location-input`, `otp-input`, `phone-input`, `search-input`, `signature-pad`, `textarea`, `upload-input`)
  - `controls`: picking from options or a range (`calendar`, `checkbox`, `datetime-picker`, `radio`, `rating`, `select`, `slider`, `switch`, `theme-toggler`, `toggle`)
  - `navigation`: menus and moving around (`breadcrumb`, `command-menu`, `context-menu`, `dock`, `dropdown-menu`, `marking-menu`, `menubar`, `nav`, `navigation-menu`, `pagination`, `stepper`, `tabs`)
  - `overlay`: layers that float above the page (`alert-dialog`, `dialog`, `drawer`, `hovercard`, `popover`, `sheet`, `tooltip`)
  - `feedback`: status, progress and messages (`alert`, `circular-progress`, `loader`, `navigation-progress-bar`, `progress`, `progress-loader`, `scroll-progress`, `skeleton`, `spinner`, `toast`)
  - `layout`: arranging the page (`aspect-ratio`, `background`, `container`, `grid`, `resizable`, `scrollable`)
- Relocated `inputs/_shared` to `_shared/inputs` alongside `_shared/stage`, and removed `core/`, `inputs/`, and `others/`.

## Source package & drop-in monorepo setup (2026-12-21)

- Switched `@codezeniths/zenui` to export TypeScript and CSS source files directly (`./src/...`) with no `tsdown` build step, so `zenui` can be cloned into `packages/zenui` of any Bun monorepo and transpiled directly by Vite and Next.js (`transpilePackages`).
- Replaced `tsconfig`-only `@/*` aliases and deep relative `.storybook/*` paths with `package.json` `"imports"` (`"#/*": "./src/*"`, `"#.storybook/*": "./.storybook/*"`), requiring zero `tsconfig` path configuration in consuming apps.
- Added `react` and `react-dom` to `devDependencies` alongside `peerDependencies` so standalone repo tooling works out of the box while monorepo apps share one React instance.

## LiquidGlass relocation to Card effects (2026-12-29)

- Moved `liquid-glass` from `src/components/layout/background/effects/` to `src/components/panels/card/effects/liquid-glass.tsx` (with owner approval) and replaced the SVG displacement approach with a real-time WebGL SDF bevel-refraction shader featuring Snell's-law normals, chromatic dispersion, Fresnel rims, spring-damped pointer specular & 3D tilt, and click liquid ripples.
- Removed `layout/background/effects/liquid-glass.tsx` and its story/export entries; exposed `panels/card/effects/liquid-glass` (and short alias `card/effects/liquid-glass`) via `bun run generate:exports`.

## Loader effects consolidation & redesign (2026-12-29)

- Consolidated `deploy-loader`, `migration-loader`, and `destructive-loader` under `src/components/feedback/loader/effects/` into a single `WorkflowLoader` (`workflow-loader.tsx`) with owner approval. Each of the 17 canonical `ColorRole` values plus `neutral` ships its own distinct ring/orbital animation motif (`primary` triple gyro, `secondary` brackets, `success` launch beacon, `warning` radar sweep, `info` sonar pulse, `destructive` alert guard, plus 11 bespoke categorical motifs and monochrome `neutral`), alongside `color` override and `inline`/`overlay` modes.
- Added `GyroLoader` (`gyro-loader.tsx`), a pure 1:1 replica of the 4-ring radially-masked conic gyro donut from `reference/web/src/components/feedback/loader/loader.tsx` supporting all 17 color roles plus `neutral`.
- Renamed `IsometricLoader` to `TileShiftLoader` (`tile-shift-loader.tsx` + `loader.css`), keeping only the 5 active flat sliding tiles (`border-radius: 3px`, zero 3D extrusions, zero center dots, zero ghost slot matrix) with tactile `matte | frosted | glow` finishes, subtle color-role aura, and micro-luminance breathing.
- Kept loader effect stories in the standard multi-section `<Stage>` layout (single-stage control bar remains exclusive to `layout/background/effects`).
- Regenerated titles and package exports (`bun run generate:titles`, `bun run generate:exports`) to expose `workflow-loader`, `gyro-loader`, and `tile-shift-loader` under both domain-qualified and short aliases.

## ProgressLoader rework & categorization (2026-12-30)

- Strictly separated `src/components/feedback/progress-loader/` by actual ZenUI contracts while keeping all files inside the existing protected `feedback/progress-loader/` family:
  - **Base** (`index.ts`): `ProgressBar` (`linear` and `blocks`), `progressBarVariants`, shared types, and `renderValue` slot (zero effect/widget imports).
  - **Shared internals** (`_shared/`): consolidated the three duplicate tint maps into `_shared/tint-colors.ts`, moved `_shared/blur-count.tsx`, `_shared/step-row.tsx` (now honoring `detail ?? description` and `appearance`), and `_shared/use-step-progress.ts`.
  - **Effects** (`effects/`): kept `blur-progress-count.tsx` (showcasing standalone + combined with both `linear` and `blocks` `ProgressBar` variants via `renderValue`). Removed standalone `blur-progress-bar.tsx`.
  - **Widgets** (`widgets/`): moved `multi-step-loader.tsx` out of the base barrel (absorbing `ascending-step-loader.tsx` as `mode="ascending"` and renaming `focus` to `drawer`), moved `liquid-wave-progress-loader.tsx` from `effects/` to `widgets/` (using pure-vector SVG/CSS optical rim optics with zero WebGL context limits so all 17+ roles render richly without context-loss white washout), and kept `circular-progress-loader.tsx`. Removed standalone `overlay-progress-loader.tsx` and inlined lightweight container/fullscreen overlay framing with `Escape` dismissal directly into `MultiStepLoader`.
- Made `MultiStepLoader` orthogonal across 4 layout modes (`list | drawer | stack | ascending`), 4 built-in indicators (`linear | blocks | circular | liquid-wave`) plus `renderIndicator`, numeric counter treatment (`static | blur`), and framing (`false | "container" | "fullscreen"`), showcased in a single `BackgroundEffectStage` workbench.
- Fixed `mode="ascending"` with a strict two-zone non-overlapping layout (top bounded compact history deck capped at 3 shrunken completed steps + dedicated opaque bottom active step card slot inside `min-h-72`) driven by GPU `transform` + `opacity` transitions with a critically-damped spring.
- Removed size ladder showcases from `loader` and `progress-loader` effect/widget stories.
- Regenerated titles and package exports (`bun run generate:titles`, `bun run generate:exports`).

## Spinner effects consolidation (2026-12-30)

- Consolidated `destructive-spinner`, `success-spinner`, and `warning-spinner` under `src/components/feedback/spinner/effects/` into a single `PulseArcSpinner` (`pulse-arc-spinner.tsx`, `data-effect="pulse-arc"`).
- Each of the 17 canonical color roles plus `neutral` ships a distinct subtle preset across outer ring style (`solid | dashed | dotted`), core geometry (`circle | diamond | ring`), orbiting beacon dot, cadence, and overlay icon, supporting both `inline` and `overlay` modes.
- Removed optical size ladder showcases from all `spinner` effect and widget stories.
- Regenerated titles and package exports (`bun run generate:titles`, `bun run generate:exports`).

## Dock widgets rework & CollapsibleDock extraction (2026-12-30)

- Approved standalone `CollapsibleDock` widget (`src/components/navigation/dock/widgets/collapsible-dock.tsx`) extracted out of `FloatingDock` so base `Dock` stays server-safe and zero-motion while `FloatingDock` focuses purely on pointer magnification.
- Added `speed` presets (`fast | balanced | slow`, default `balanced`) to both `FloatingDock` and `CollapsibleDock`; `fast` preserves the original `{ mass: 0.1, stiffness: 150, damping: 12 }` spring curve verbatim.
- Rebuilt `floating-dock.stories.tsx` and added `collapsible-dock.stories.tsx` as single-stage `BackgroundEffectStage` workbenches with orientation, alignment/expand-side, tooltip-side, and speed controls.
- Regenerated titles and package exports (`bun run generate:titles`, `bun run generate:exports`).

## Flat per-file package exports (2026-12-31)

- Switched effect and widget public entry points from dual domain-/tier-qualified paths (`./<domain>/<slug>/{effects,widgets}/<name>` and `./<slug>/{effects,widgets}/<name>`) to single flat per-file subpaths (`./<slug>/<name>`, e.g., `@codezeniths/zenui/button/shimmer-button`, `@codezeniths/zenui/button/hold-button`).
- Base barrels (`@codezeniths/zenui/<slug>`) remain strictly pure (zero effect/widget re-exports) to preserve React Server Component boundaries, zero heavy-dependency leakage (`motion`, `three`, `@react-three/fiber`), and optimal dev/HMR/test startup.
- Updated `scripts/generate-exports.mjs` to reject duplicate filenames across `effects/` and `widgets/` within the same component, plus `scripts/test-exports.mjs`, `agents/components.md`, `docs/consuming.md`, and `docs/components.md`.
