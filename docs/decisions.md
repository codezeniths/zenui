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
