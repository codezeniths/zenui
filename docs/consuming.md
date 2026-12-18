# Consumer styles

Install Tailwind v4 and `tw-animate-css` in the app. The animation import in the original stylesheet was a comment. The app owns both imports. The following paths assume app-local node_modules.

## Next.js App Router

Import `./globals.css` from `app/layout.tsx`. In `app/globals.css` use

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "@codezeniths/zenui/theme/web.css";
@source "../node_modules/@codezeniths/zenui/dist";
```

## Vite

Import `./index.css` from `src/main.tsx`. In `src/index.css` use

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "@codezeniths/zenui/theme/web.css";
@source "../node_modules/@codezeniths/zenui/dist";
```

Resolve the source path relative to the stylesheet. For a hoisted install, point it at the workspace root's node_modules. To load remote fonts, place `@import "@codezeniths/zenui/theme/fonts.css";` before all other imports.

Set `data-theme` on the html element to an ID from the theme metadata. Toggle the `dark` class on that same element. Use the same initial values on the server and client.

## Private installation

In the consuming workspace root, use this .npmrc. Supply a GitHub personal access token (classic) with read:packages and package access through the environment. Never put its value in version control.

```ini
@codezeniths:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}
```

From the app directory run `bun add @codezeniths/zenui`. Keep React and React DOM on the same supported version in the workspace. Commit the consumer lockfile and run its production build before rolling updates out to other apps.

## Local development

Run `bun run build` and `bun link` in the library. In the app run `bun link @codezeniths/zenui`. Rebuild the library after changes. Verify the app resolves one React instance. Restore the installed version with `bun unlink @codezeniths/zenui` and `bun install --frozen-lockfile`. Keep local link changes out of commits.
