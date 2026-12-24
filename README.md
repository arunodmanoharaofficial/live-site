# Arunod Manohara · Portfolio V4.1.1

Next.js App Router static portfolio with a Three.js signature, an illustrated profile, interactive project details and links to the Sri Lankan Sounds playlist. The previous components remain available in src/components. The current page lives in src/app.

## Build and test

Use Node.js 22 or 24. Run `npm ci`, `npm run build` and `npm test`. Run `npm run dev` for development. To check the export locally run `python -m http.server 8080 --directory out` and visit http://localhost:8080. The export uses site-root URLs and needs HTTP.

## Cloudflare Pages

Use the repository root, build command `npm run build` and output directory `out`. Use development/v4.1.1 for preview only. Keep main as the production branch. There is a generated 404 page, so the previous wildcard HTML rewrite has been removed. Next generates robots.txt and sitemap.xml.

The canonical origin defaults to https://www.arunod.us. Set NEXT_PUBLIC_SITE_URL at build time to change the canonical URL, Open Graph image, robots and sitemap together. Verify the social card at /v411/social.jpg after deployment. Cloudflare settings are managed outside this repository.

## Content and performance

- src/app/page.tsx contains the five sections and the public links. The résumé action drafts an email because the repository does not contain a résumé PDF. The portrait includes an availability badge.
- src/app/interactions.js controls scrolling, the project dialogs and an illustrative exploded view of TrackerOS. It is not a manufacturing drawing.
- src/app/logo.js loads Three.js separately, using WebGL 2 or software rendering. Reduced motion and data-saving preferences retain the signature outline.
- public/v411 contains the model, responsive WebP artwork, favicon, portrait, social card and font. Third-party license notices are in licenses.txt.

Test on target phones and check external links before promoting the preview.
