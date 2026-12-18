# ZenUI styles

Configure Tailwind CSS v4 in your app with its Vite or PostCSS plugin. Import ZenUI once in the app stylesheet loaded by your root layout or Vite entry.

```css
@import "@codezeniths/zenui/styles/globals.css";
```

This entry loads Tailwind, tw-animate-css, shared tokens, base styles and component styles. It registers the installed component directory for utility scanning. Remove duplicate Tailwind and animation imports. For optional Google Fonts, import `@codezeniths/zenui/styles/fonts.css` first.

## Adding component styles

Keep CSS beside the component and register it once in `src/styles/components.css`.

```css
@import "../components/inputs/button/button.css";
```

Use scoped class names such as `.zen-button` and shared tokens such as `var(--primary)`. The entry places these rules in the components layer so utilities can override them. Storybook loads the same entry. Keep story-only styles local to stories.

## ZenUI theme

Import `ThemeProvider` from `@codezeniths/zenui/theme/theme-provider` and wrap your app with it. The provider defaults to Onyx and follows the system color mode. Client components can import `useTheme` from the same path to change the palette or mode.

Import `THEMES` and `THEME_IDS` from `@codezeniths/zenui/theme/themes` to build a palette picker. For manual control, set `data-theme` on the html element to an ID from the theme metadata. Toggle the `dark` class on that same element. Use the same initial values on the server and client.

## Private installation

In the consuming workspace root, use this .npmrc. Supply a GitHub personal access token (classic) with read:packages and package access through the environment. Never put its value in version control.

```ini
@codezeniths:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}
```

From the app directory run `bun add @codezeniths/zenui`. Keep React and React DOM on the same supported version in the workspace. Commit the consumer lockfile and run its production build before rolling updates out to other apps.

## Local development

Run `bun run build` and `bun link` in the library. In the app run `bun link @codezeniths/zenui`. Rebuild the library after changes. Verify the app resolves one React instance. Restore the installed version with `bun unlink @codezeniths/zenui` and `bun install --frozen-lockfile`. Keep local link changes out of commits.
