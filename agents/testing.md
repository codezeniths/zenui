# Verification

Use **tests** for base rendering, native prop and ref forwarding, keyboard interaction, supported states and asChild. Parameterize one contract test over every effect. Check rendering, prop forwarding, data-slot, data-effect, disabled, loading, reduced motion, composition, accessibility and resource cleanup. Test every widget flow separately.

Use deterministic Storybook fixtures. Review all 17 themes in both modes, responsive layouts, hover, pressed, selection, focus and error states. Check actual content and layered backgrounds. Record contrast findings including any outstanding shared palette issues.

- Run bun run generate:titles after approved folder additions. Commit the generated types.
- Run bun run check:styles and bun run check:tokens before review. Inspect dynamic composition and product wording manually.
- Run bun run format and bun run verify. Install Chromium with bun run playwright install chromium before browser checks.
- Run bun run check:contrast for a strict shared palette audit. Run bun run test:consumers after building for the packaged Vite and workspace Next.js tests. Check public entries in the packed output.
- Empty component skeletons have no unit or story coverage. Report skipped checks explicitly.
