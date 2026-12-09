# Tech Conf South Tyrol

The landing page of Tech Conf South Tyrol, a possible future tech conference by the community behind Tech Talks South Tyrol. A Next.js site (Pages Router) with React, TypeScript and Tailwind CSS 4, deployed on Vercel. The pages are static, but the Open Graph image route `api/og` runs on Node.js, so the site cannot be a static export. See `readme.md` for the setup.

## Commands

- `npm run dev`: start the dev server on http://localhost:3000 (Turbopack)
- `npm run lint`, `npm run lint:fix`: ESLint, which also checks Prettier formatting and the Tailwind class order
- `npm run typecheck`: TypeScript without emitting
- `npm run build`: production build; `postbuild` then writes the sitemap and `robots.txt` with next-sitemap
- `npm run logo`: regenerate the logo files in `public/images/logo` and the icons in `public/images/icons`

There are no tests. CI runs lint and typecheck, and the pre-commit hook in `.githooks` runs lint.

## Project structure

- `src/pages`: the home page, the 404 page, `_app`, `_document` and `api/og` (the Open Graph image)
- `src/components/pages/home`: the sections of the home page
- `src/components/layout`: `Layout`, `Header`, `Footer` and `Meta` (title and meta tags)
- `src/components/shared`: small shared components such as `Button`, `Pill`, `Logo` and `Brace`
- `src/components/og`: the layout and fonts of the Open Graph images
- `src/data/site.ts`: the site name, texts, contact and community links
- `src/lib/analytics.ts`: custom Plausible events
- `src/styles/globals.css`: Tailwind and the whole theme (`@theme`); there is no `tailwind.config.*`
- `scripts/generate-logo.mjs`: the logo generator behind `npm run logo`

## Conventions

- Import with relative paths; there is no path alias. Use `import type` for imports used only as types.
- Add colors, font sizes and animations to `@theme` in `src/styles/globals.css`. The theme replaces the default colors, breakpoints, fonts and font sizes of Tailwind.
- The Open Graph images are rendered with `next/og`, which supports inline styles and a subset of CSS only. They load the Inter files from `public/fonts`, which are copies from `@fontsource/inter`.
- Both `dev` and `build` use Turbopack, the Next.js default. The site has no Content Security Policy, so Turbopack's inline script is fine. Switch to webpack (`--webpack`) only when a CSP blocks that script or `@next/bundle-analyzer` is needed.
- `next-env.d.ts`, the sitemap files and `public/robots.txt` are generated and ignored by Git.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
