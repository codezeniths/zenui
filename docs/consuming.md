# ZenUI styles

Configure Tailwind CSS v4 in your app with its Vite or PostCSS plugin. Import ZenUI once in the app stylesheet loaded by your root layout or Vite entry.

```css
@import "@codezeniths/zenui/styles/globals.css";
```

This entry loads Tailwind, tw-animate-css, shared tokens, base styles and component styles. It registers the installed component directory for utility scanning. Remove duplicate Tailwind and animation imports. For optional Google Fonts, import `@codezeniths/zenui/styles/fonts.css` first.

## Component imports

Import each family from its own package subpath. For example, Card uses `import { Card, type CardProps } from "@codezeniths/zenui/card"`. Optional effects and widgets use flat per-file subpaths without the domain or tier segment, such as `@codezeniths/zenui/card/border-beam` and `@codezeniths/zenui/card/card-flip`. See the [component guide](../agents/components.md) and [component reference](./components.md).

## Adding component styles

Keep CSS beside the component and register it once in `src/styles/components.css`.

```css
@import "../components/primitives/button/button.css";
```

Use scoped class names such as `.zen-button` and shared tokens such as `var(--primary)`. The entry places these rules in the components layer so utilities can override them. Storybook loads the same entry. Keep story-only styles local to stories.

## ZenUI theme

Import `ThemeProvider` from `@codezeniths/zenui/theme` and wrap your app with it. The provider defaults to Onyx and follows the system color mode. Client components can import `useTheme` from the same path to change the palette or mode.

Import `THEMES` and `THEME_IDS` from `@codezeniths/zenui/theme/themes` to build a palette picker. For manual control, set `data-theme` on the html element to an ID from the theme metadata. Toggle the `dark` class on that same element. Use the same initial values on the server and client.

## Next.js App Router

Add `"@codezeniths/zenui"` to `transpilePackages` in `next.config.ts`:

```ts
const nextConfig = {
  transpilePackages: ["@codezeniths/zenui"],
};
```

Keep the root layout on the server. In `app/globals.css` use the CSS import above with Tailwind's PostCSS plugin. In `app/layout.tsx` render the initialization script before the body.

```tsx
import "./globals.css";
import { ThemeScript } from "@codezeniths/zenui/theme/script";
import { ThemeProvider } from "@codezeniths/zenui/theme";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
```

The optional script applies localStorage preferences before paint. Pass matching defaults, storage keys and `enableSystem` to both components. For a nonce-based CSP pass the request nonce to the script. Only the root element needs the hydration exception because the script changes its attributes. Omit both the script and the exception for custom storage. The provider renders deterministic defaults during hydration before reading preferences. Put callbacks, storage adapters and calls to `useTheme()` in client modules.

## Vite

Configure `@tailwindcss/vite` and load the shared stylesheet once in your entry module.

```tsx
import "@codezeniths/zenui/styles/globals.css";
import { ThemeProvider } from "@codezeniths/zenui/theme";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <App />
  </ThemeProvider>,
);
```

Vite can warn about discarding client directives in its final browser bundle. The library verifies the directives before distribution. Keep them in the ESM package for React Server Components.

## Bun workspaces

Clone `zenui` into `packages/zenui`, list `"packages/*"` and `"apps/*"` in the root `workspaces`, and declare `"@codezeniths/zenui": "workspace:*"` in each app. Run `bun install` at the workspace root. Because ZenUI exports TypeScript source directly with no build step, edits in `packages/zenui/src` apply immediately to both Next.js and Vite apps. Keep the React peer versions aligned.

## Authoring components

Keep pure markup, metadata and utilities server-compatible. Place `"use client";` at the start of the module that owns hooks, context or browser interactions. Keep browser access out of module initialization and server rendering. Pass serializable props through server-to-client boundaries. Keep optional effects in separate entries. Avoid importing app-specific framework modules into ZenUI.

Run `bun run build` and `bun run test:consumers` after installing Chromium with `bun run playwright install chromium`. The integration tests install temporary apps, so they need registry access.

## Private installation

In the consuming workspace root, use this .npmrc. Supply a GitHub personal access token (classic) with read:packages and package access through the environment. Never put its value in version control.

```ini
@codezeniths:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}
```

From the app directory run `bun add @codezeniths/zenui`. Keep React and React DOM on the same supported version in the workspace. Commit the consumer lockfile and run its production build before rolling updates out to other apps.

## Local development

Run `bun run build` and `bun link` in the library. In the app run `bun link @codezeniths/zenui`. Rebuild the library after changes. Verify the app resolves one React instance. Restore the installed version with `bun unlink @codezeniths/zenui` and `bun install --frozen-lockfile`. Keep local link changes out of commits.
