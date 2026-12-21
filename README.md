# ZenUI

ZenUI is a standalone React component library and Storybook workspace designed to be dropped directly into `packages/zenui` of Bun monorepos and shared across Next.js and Vite apps.

## Standalone development

Use Bun (`1.4.3+`) with Node `24+`:

```sh
bun install --frozen-lockfile
bunx playwright install chromium
bun run dev        # Start Storybook on http://localhost:6006
bun run verify     # Run all checks, typecheck, lint, unit + Storybook tests
```

Keep each component under its domain folder (`primitives`, `panels`, `fields`, `controls`, `navigation`, `overlay`, `feedback`, `layout`). Place optional effects, stories, and unit tests in their own sibling directories. See [component authoring](agents/components.md), [consumer setup](docs/consuming.md), and [decisions](docs/decisions.md).

## Using ZenUI in a Bun monorepo (`packages/zenui`)

`zenui` exports TypeScript source and CSS directly through `package.json` `exports` with no build step, and resolves internal modules via `package.json` `imports` (`#/*`), so consuming apps need no `tsconfig` path aliases.

### 1. Clone into `packages/zenui` and link the workspace

```sh
git clone https://github.com/codezeniths/zenui.git packages/zenui
```

Ensure your monorepo root `package.json` includes `packages/*` (and `apps/*`):

```json
{
  "private": true,
  "workspaces": ["apps/*", "packages/*"]
}
```

In each consuming Next.js or Vite app's `package.json`, add the workspace dependency:

```json
{
  "dependencies": {
    "@codezeniths/zenui": "workspace:*"
  }
}
```

Then install from the monorepo root:

```sh
bun install
```

### 2. Configure Next.js apps

Add `@codezeniths/zenui` to `transpilePackages` in `next.config.ts` (or `next.config.mjs`):

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@codezeniths/zenui"],
};

export default nextConfig;
```

Import ZenUI's stylesheet once in your root CSS (e.g. `app/globals.css`). It already includes `@import "tailwindcss"`, `tw-animate-css`, theme tokens, component CSS, and `@source "../components"` for Tailwind utility scanning:

```css
@import "@codezeniths/zenui/styles/globals.css";
```

Wrap your root layout with `ThemeScript` and `ThemeProvider` (see [consumer setup](docs/consuming.md)), and import components from their public subpaths:

```tsx
import { Button } from "@codezeniths/zenui/button";
```

### 3. Configure Vite apps

Enable `@tailwindcss/vite` in `vite.config.ts`, import `@codezeniths/zenui/styles/globals.css` once in your entry module, and wrap your app with `ThemeProvider`:

```tsx
import "@codezeniths/zenui/styles/globals.css";
import { ThemeProvider } from "@codezeniths/zenui/theme";
import { Button } from "@codezeniths/zenui/button";
```

### 4. Pulling later updates

Pull upstream updates inside `packages/zenui`, then run `bun install` at the monorepo root if dependencies changed:

```sh
git -C packages/zenui pull
bun install
```
