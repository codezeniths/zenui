# Decisions

- Keep all source directories, including shared utilities and fixtures. Empty placeholders let Git preserve the layout without creating public entry points.
- Every component has sibling effects, stories and unit tests. The base must work without effects. Only stories may import story helpers.
- Replace the inherited workspace TypeScript base with explicit strict options so a standalone checkout has no parent configuration dependency.
- The library config excludes stories and tests. The development config restores them and adds Node and Vite types for tooling. This keeps ambient tooling globals out of library code. Exclusions only affect entry discovery, so import boundaries also need lint enforcement.
- Leave isolatedDeclarations unset pending a successful compiler and declaration build. The faster declaration path requires additional annotations.
- Group related updates weekly to review peer compatibility together. Keep the lockfile under version control.
