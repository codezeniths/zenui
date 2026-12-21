# Semantic colors

Read src/styles/colors.css for the current palette. Only palette and font families vary across themes. Never choose a named theme, default Tailwind palette, raw color, arbitrary opacity replacement or dark-mode color override. Use complete utility strings.

Use primary and secondary for hierarchy. Use success, warning, info and destructive for meaning. Reserve rose, orange, amber, gold, olive, emerald, teal, cyan, indigo, violet and fuchsia for categorical distinctions. Provide non-color cues.

| Background for role c | Content                               | Intent                              |
| --------------------- | ------------------------------------- | ----------------------------------- |
| bg-c                  | text-c-foreground                     | Solid                               |
| hover:bg-c-emphasis   | text-c-foreground                     | Active solid                        |
| bg-c-subtle           | text-c-ink                            | Soft canvas or alert                |
| bg-c-muted            | text-c-ink                            | Nested well, verify actual contrast |
| bg-c-subtle           | text-c-ink-muted or text-c-ink-subtle | Supporting copy                     |

Use the same family throughout. For example, use bg-destructive text-destructive-foreground hover:bg-destructive-emphasis or bg-success-subtle text-success-ink. Never use text-white as a shortcut or use a solid fill as body text. On neutral surfaces use foreground-emphasis for key text, foreground for regular text, foreground-muted for supporting text and foreground-subtle for quieter details. Reserve foreground-faint for decorative or disabled content.

Check computed color pairs on all modes and themes. Target 4.5:1 for normal text, 3:1 for large text and essential UI boundaries. Report failures with role, theme, mode and state. Escalate shared token problems instead of patching components.
