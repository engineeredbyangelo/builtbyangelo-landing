# BuiltByAngelo landing page

A single static marketing page for Agent Harness Setup, built with Next.js (App Router), TypeScript, Tailwind CSS v4, shadcn/ui and Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start
```

## Where things live

- `content/landing.ts`: all page copy, typed. Text in `backticks` renders as inline code.
- `lib/links.ts`: booking, social, project and source URLs (the only place they're defined).
- `components/sections/*`: the ten sections, in page order in `app/page.tsx`. Sections are server components; only the diff, setup tabs, checklist, estimator, agent loop, FAQ, bar chart, timeline line and mobile nav are client components.
- `components/ui/*`: shadcn/ui components (new-york v4).
- `app/opengraph-image.png`, `app/twitter-image.png`: social preview (static files, so they work in the static export).

## Deploying to GitHub Pages

`.github/workflows/deploy-pages.yml` builds a static export and deploys it on every push to `main`.

One-time setup: in the repository on GitHub, go to **Settings → Pages** and set **Source** to **GitHub Actions**. Then re-run the workflow from the **Actions** tab (or push to `main`).

The workflow sets `GITHUB_PAGES=true`, which switches `next.config.ts` to `output: "export"` with the repo path as `basePath`, and sets `NEXT_PUBLIC_SITE_URL` from the Pages URL. To test the export locally:

```bash
GITHUB_PAGES=true PAGES_BASE_PATH=/builtbyangelo-landing npm run build   # writes ./out
```

With a custom domain, Pages reports an empty base path and the site is served from the root automatically.

## Before deploying elsewhere

- Set `NEXT_PUBLIC_SITE_URL` to the page's full public URL (for example `https://builtbyangelo.com`). It sets the canonical URL and makes the Open Graph image URL absolute. Without it the build warns and uses localhost.
- Have a lawyer review the guarantee wording before it goes into a contract.

## Notes

- Design concept, "the diff": the page reads like one long reviewed change. A graphite slate ground with warm paper-white type, one safety-vermilion accent and lime for additions. Each section opens with a git hunk header (`@@ -02 +02 @@ #offer`), and a measuring ruler runs down the left edge on desktop (`components/section-shell.tsx`).
- Type: Anybody (expanded width) for headlines, Newsreader for body text, Martian Mono for code and labels, all via `next/font`.
- Textures and motion live in `app/globals.css`: paper grain, ruler, engineering grid, hatching, crop marks and a CSS-only load sequence (headline words rise from a mask, diff lines type in, the insertion mark draws under "today.").
- `assets/builds/`: screenshots of the real products (Yoken's demo run, the ContextOps demo workspace, the AuditReady and SpecMirror product pages), pre-optimized as WebP and imported statically so they work under the Pages base path. The ContextOps shots keep the demo's "sample workspace" banner visible.
- `assets/angelo-applewhite.webp`: Angelo's headshot for the About section.
- Scroll reveals only hide content once JavaScript has run (`.js` class on `<html>`), so the page is fully readable without JS. Reduced-motion users see everything in its final state.
- The self-check keeps its state in memory only. The page has no forms, cookies, analytics or storage.
