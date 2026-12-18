# Working rules

- Use Bun. Run `bun run verify` before release. Run `bun run format` for formatting.
- Verify stable registry versions with `npm view <package> version`. Pin development tools, use caret runtime ranges and commit the lockfile. Resolve conflicts using documented guidance.
- Keep components under category folders with separate `effects`, `stories` and `__tests__` directories.
- Base files cannot import effects. Only stories can import stories. Keep theme code independent of components, effects and stories.
- Preserve CSS values, IDs and both modes. Keep public entry points explicit.
- Read [Component authoring](agents/components.md) before changing components, imports, or package exports.
