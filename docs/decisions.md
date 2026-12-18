# Decisions

- Keep all source directories, including shared utilities and fixtures. Empty placeholders let Git preserve the layout without creating public entry points.
- Every component has sibling effects, stories and unit tests. The base must work without effects. Only stories may import story helpers.
- Replace the inherited workspace TypeScript base with explicit strict options so a standalone checkout has no parent configuration dependency.
- The library config excludes stories and tests. The development config restores them and adds Node and Vite types for tooling. This keeps ambient tooling globals out of library code. Exclusions only affect entry discovery, so import boundaries also need lint enforcement.
- Leave isolatedDeclarations unset pending a successful compiler and declaration build. The faster declaration path requires additional annotations.
- Group related updates weekly to review peer compatibility together. Keep the lockfile under version control.

## Local theme

- Copied the full source tree, including the provider, CSS declarations and generated native tokens. Relative imports already resolve. The original default and both persistent storage keys remain intact to preserve stored preferences.
- Updated CSS usage comments in colors.css and web.css to use local package subpaths and removed the old heading and vendor comparison. Replaced obsolete generator path and command comments in tokens/native/generated.ts. No executable edits.
- Omitted dist, node_modules, package.json, README.md, tsconfig.json, tsdown.config.ts, test/theme.test.ts and scripts/build-native-tokens.mjs. Native tokens are a snapshot. Future CSS changes need a separate regeneration decision.
- Static web styles and their declarations ship unchanged under dist. Only the web and optional font entry points are public CSS imports.

## Build and release

- Replace the manual entry list with component and effect globs and explicit theme entry points. Internal helpers stay private. ESM per-file output preserves the intended client boundaries. The fixture must still verify the emitted directives.
- Replace the manual externals list with manifest dependencies and peers to avoid bundling a second React copy. A separate copy step keeps CSS out of the bundler.
- Keep happy-dom for unit tests. Use a browser project for stories. Drop the blanket 15-second timeout and the top-level test glob because tests live beside components. Empty projects allow the initial scaffold to run without placeholder tests.
- Use the local ID array for the toolbar and a separate class switch for mode. The app supplies Tailwind and the animation stylesheet.
- Node 24 is provisional pending registry engine checks. Compiler, docgen and lint compatibility are unverified. No compiler alias has been selected.
- Use a restricted scoped registry and manual version tags. Check the tag and working tree before and after verification. Keep publish credentials in the release step.
- Flattened the web directories under styles and context to simplify the browser source layout. Updated relative imports and export targets while retaining the public CSS paths.
