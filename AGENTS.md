# Working rules

- Use Bun. Run `bun run verify` before release. Run `bun run format` for formatting.
- Verify stable registry versions with `npm view <package> version`. Pin development tools, use caret runtime ranges and commit the lockfile. Resolve conflicts using documented guidance.
- Keep components under category folders with separate `effects`, `stories` and `__tests__` directories.
- Base files cannot import effects. Only stories can import stories. Keep theme code independent of components, effects and stories.
- Preserve CSS values, IDs and both modes. Keep public entry points explicit.
- Read [Component authoring](agents/components.md) before changing components, imports, or package exports.
- The existing component tree is protected. Require explicit owner approval before adding, deleting, moving or renaming a family or domain. Record approved additions in docs/decisions.md.
- Read [styling](agents/styling.md), [colors](agents/colors.md), [surfaces](agents/surfaces.md) and [typography](agents/typography.md) before styling any component, story, widget or effect. Only palette and fonts vary by theme.
- Follow [effects](agents/effects.md), [accessibility](agents/accessibility.md) and [testing](agents/testing.md). Base modules never import widgets. Use .agents/skills/zenui-component, zenui-styling, zenui-effects or zenui-audit for the corresponding task.
