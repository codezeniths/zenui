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
