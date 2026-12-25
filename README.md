# Arunod Manohara · Portfolio

[Visit the portfolio](https://www.arunod.us) · [GitHub](https://github.com/arunodmanoharaofficial) · [Email](mailto:contact@arunod.us)

A single-page Next.js portfolio built with React, TypeScript, CSS Modules and Framer Motion. The seven sections share a floating navigation dock.

- Home and About introduce Arunod through a portrait and an interactive ID card.
- Stack shows two scrolling rows of tools. Projects includes a simulated TrackerOS bus route with pause and resume controls.
- Playlist pairs a vinyl animation with Spotify. Social and Contact feature orbiting links and an animated envelope.

## Local development

Use Node.js 22.13+ or 24 and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Checks and deployment

Run `npm run check` before publishing. It runs ESLint, generates Next.js route types, checks TypeScript and builds the static site. You can also run each step separately with `npm run lint`, `npm run typecheck` and `npm run build`.

Publish the generated `out/` directory. The build downloads fonts through `next/font` and serves them locally. Next.js regenerates `next-env.d.ts` and TypeScript recreates its incremental cache.

## Editing the site

| Path | Purpose |
| --- | --- |
| `src/app/page.tsx` | Section order and shared effects |
| `src/app/layout.tsx` | Fonts, metadata and structured data |
| `src/components/sections/` | Content, interactions and section styles |
| `src/components/layout/` | Navigation dock and signature footer |
| `src/components/ui/` | Cursor, scroll progress and background effects |
| `public/` | Portrait, icons, manifest, sitemap and hosting headers |

The earlier globe experiment is preserved on [archive/globe-5344928](https://github.com/arunodmanoharaofficial/live-site/tree/archive/globe-5344928).
