# ZenUI

ZenUI shares React components, theme presets and design tokens across Codezeniths apps.

Use Bun with Node 24. Install with `bun install --frozen-lockfile`, then `bunx playwright install`. Run `bun run dev` for Storybook, `bun run build` for distribution, `bun run exports` to inspect imports and `bun run verify` before release.

Keep each component under its category. Place optional effects, stories and unit tests in their own sibling directories. See [consumer setup](docs/consuming.md) and [decisions](docs/decisions.md).

After verification, use `bun pm version patch` or the appropriate increment. Check the resulting tag with `bun run release:check` and push the commit and matching version tag to trigger the private release.
